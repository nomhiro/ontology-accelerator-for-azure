"""使用済みの版番号と、正本の中身の照合。

版は公開した時点で固定される(不変条件7)。番号の重なりを Blob への書き込みの
後で見つけると、PostgreSQL は拒否しても Blob の中身は入れ替わっている。
"""

from __future__ import annotations

import ast
import hashlib
from pathlib import Path
from typing import Any

import pytest
from fastapi import HTTPException, Response
from sqlalchemy.ext.asyncio import AsyncSession

from ontology_api.repositories.namespaces import NamespaceRepository
from ontology_api.repositories.versions import VersionRepository
from ontology_api.routers.versions import PublishRequest, publish_version
from ontology_api.services.projection import ProjectionService, VersionNumberTakenError
from ontology_core.auth import Principal
from ontology_core.blob import (
    BlobAlreadyExistsError,
    BlobStoreError,
    ContentMismatchError,
    OntologyBlobStore,
)
from ontology_core.config import Settings
from ontology_core.models import OntologyVersionStatus
from ontology_core.sparql.client import SparqlStore

pytestmark = pytest.mark.integration

_NS = "retail-core"


class FakeStore(SparqlStore):
    """名前付きグラフの出し入れだけを覚える代役。"""

    def __init__(self) -> None:
        self.graphs: dict[str, str] = {}
        self.default_graph_lost = False

    async def query(self, sparql: str, *, dataset: str) -> dict[str, Any]:
        return {"results": {"bindings": []}}

    async def construct(self, sparql: str, *, dataset: str) -> str:
        return ""

    async def update(self, sparql: str, *, dataset: str) -> None:
        return None

    async def put_graph(self, graph_iri: str, turtle: str, *, dataset: str) -> None:
        self.graphs[graph_iri] = turtle

    async def put_default_graph(self, turtle: str, *, dataset: str) -> None:
        return None

    async def delete_graph(self, graph_iri: str, *, dataset: str) -> None:
        self.graphs.pop(graph_iri, None)

    async def list_graphs(self, dataset: str) -> list[str]:
        return sorted(self.graphs)

    async def has_default_graph_content(self, dataset: str) -> bool:
        return not self.default_graph_lost

    async def list_datasets(self) -> list[str]:
        return [_NS]

    async def create_dataset(self, dataset: str) -> None:
        return None

    async def delete_dataset(self, dataset: str) -> None:
        return None


def _ttl(name: str) -> str:
    return f'@prefix ex: <https://e.example/#> .\nex:{name} a ex:Class ; ex:label "あ" .\n'


async def _replace(blob_store: OntologyBlobStore, turtle: str) -> None:
    """公開済みの 1.0.0 の中身を、外から入れ替える。"""
    etag = await blob_store.version_etag(_NS, "1.0.0")
    await blob_store.replace_orphan_version(_NS, "1.0.0", turtle, etag=etag)


@pytest.fixture
async def service(session: AsyncSession, blob_store: OntologyBlobStore) -> ProjectionService:
    await NamespaceRepository(session).create(
        name=_NS,
        display_name="小売",
        description="",
        base_iri="https://e.example/retail#",
        created_by="t",
    )
    await session.commit()
    return ProjectionService(
        session=session, blob=blob_store, store=FakeStore(), graph_iri_base="urn:ontology:graph"
    )


async def test_a_used_number_is_refused_and_the_blob_is_unchanged(
    service: ProjectionService, blob_store: OntologyBlobStore
) -> None:
    first = await service.publish(namespace=_NS, turtle=_ttl("A"), actor="t", version="1.0.0")
    with pytest.raises(VersionNumberTakenError, match=r"1\.1\.0"):
        await service.publish(namespace=_NS, turtle=_ttl("B"), actor="t", version="1.0.0")
    assert await blob_store.get_version(first.blob_path) == _ttl("A")


async def test_the_same_content_with_the_same_number_is_still_a_resend(
    service: ProjectionService,
) -> None:
    first = await service.publish(namespace=_NS, turtle=_ttl("A"), actor="t", version="1.0.0")
    again = await service.publish(namespace=_NS, turtle=_ttl("A"), actor="t", version="1.0.0")
    assert again.version == first.version


async def test_auto_numbering_skips_used_numbers(
    service: ProjectionService, blob_store: OntologyBlobStore
) -> None:
    """最後に登録した版が最大の番号とは限らない(1.1.0 の後の 1.0.1)。"""
    for name, number in (("A", "1.0.0"), ("B", "1.1.0"), ("C", "1.0.1")):
        await service.publish(namespace=_NS, turtle=_ttl(name), actor="t", version=number)
    auto = await service.publish(namespace=_NS, turtle=_ttl("D"), actor="t")
    assert auto.version == "1.2.0"
    assert await blob_store.get_version(f"versions/{_NS}/1.1.0.ttl") == _ttl("B")


async def test_retry_after_a_failed_insert_succeeds(
    service: ProjectionService, blob_store: OntologyBlobStore
) -> None:
    """前回 Blob だけ書けて止まった番号は、行が無いので書き直せる。"""
    await blob_store.put_version(_NS, "1.0.0", _ttl("Leftover"))
    published = await service.publish(namespace=_NS, turtle=_ttl("A"), actor="t", version="1.0.0")
    assert await blob_store.get_version(published.blob_path) == _ttl("A")


async def test_a_number_taken_after_the_check_is_not_overwritten(
    service: ProjectionService, blob_store: OntologyBlobStore, monkeypatch: pytest.MonkeyPatch
) -> None:
    """番号を確かめた後で行ロックが失われ、他の publish が先に登録した場合。

    確かめた時点の一覧(空)を使わせて再現する。書き直す直前に引き直すので止まる。
    """
    first = await service.publish(namespace=_NS, turtle=_ttl("A"), actor="t", version="1.0.0")

    async def stale(self: VersionRepository, namespace: str) -> list[Any]:
        return []

    monkeypatch.setattr(VersionRepository, "list_for", stale)
    with pytest.raises(VersionNumberTakenError):
        await service.publish(namespace=_NS, turtle=_ttl("B"), actor="t", version="1.0.0")
    assert await blob_store.get_version(first.blob_path) == _ttl("A")


async def test_an_orphan_changed_since_it_was_seen_is_not_replaced(
    blob_store: OntologyBlobStore,
) -> None:
    path = await blob_store.put_version(_NS, "1.0.0", _ttl("A"))
    seen = await blob_store.version_etag(_NS, "1.0.0")
    await blob_store.replace_orphan_version(_NS, "1.0.0", _ttl("B"), etag=seen)
    with pytest.raises(BlobStoreError):
        await blob_store.replace_orphan_version(_NS, "1.0.0", _ttl("C"), etag=seen)
    assert await blob_store.get_version(path) == _ttl("B")


async def test_the_blob_store_does_not_overwrite(blob_store: OntologyBlobStore) -> None:
    path = await blob_store.put_version(_NS, "1.0.0", _ttl("A"))
    with pytest.raises(BlobAlreadyExistsError):
        await blob_store.put_version(_NS, "1.0.0", _ttl("B"))
    assert await blob_store.get_version(path) == _ttl("A")


async def test_content_is_checked_when_read(blob_store: OntologyBlobStore) -> None:
    path = await blob_store.put_version(_NS, "1.0.0", _ttl("A"))
    right = hashlib.sha256(_ttl("A").encode()).hexdigest()
    assert await blob_store.get_version(path, content_hash=right) == _ttl("A")
    with pytest.raises(ContentMismatchError):
        await blob_store.get_version(path, content_hash="0" * 64)


async def test_replaced_content_is_not_approved_or_projected(
    service: ProjectionService, session: AsyncSession, blob_store: OntologyBlobStore
) -> None:
    """Blob の中身が入れ替わっていたら、承認も射影もせず、報告に出す。"""
    await service.publish(namespace=_NS, turtle=_ttl("A"), actor="author", version="1.0.0")
    await _replace(blob_store, _ttl("Replaced"))
    await service.submit(namespace=_NS, version="1.0.0", actor="author")
    current = await VersionRepository(session).get(_NS, "1.0.0")
    assert current is not None and current.projected_at is None

    with pytest.raises(ContentMismatchError):
        await service.approve(namespace=_NS, version="1.0.0", actor="reviewer")
    current = await VersionRepository(session).get(_NS, "1.0.0")
    assert current is not None and current.status is OntologyVersionStatus.IN_REVIEW

    report = await service.reconcile()
    assert report.content_mismatches == [f"{_NS}@1.0.0"]
    assert report.versions_projected == []


async def test_replaced_content_is_reported_when_a_lost_graph_is_repaired(
    service: ProjectionService, blob_store: OntologyBlobStore
) -> None:
    """射影済みの版のグラフが失われ、作り直そうとしたときにも報告に出す。"""
    published = await service.publish(namespace=_NS, turtle=_ttl("A"), actor="a", version="1.0.0")
    await service.submit(namespace=_NS, version="1.0.0", actor="a")
    await service._store.delete_graph(published.graph_iri, dataset=_NS)
    await _replace(blob_store, _ttl("Replaced"))
    report = await service.reconcile()
    assert report.content_mismatches == [f"{_NS}@1.0.0"]
    assert report.graphs_repaired == []


async def test_replaced_content_is_reported_when_only_the_default_graph_is_lost(
    service: ProjectionService, blob_store: OntologyBlobStore
) -> None:
    """エージェントが読むのは既定グラフなので、ここでも理由が見えるようにする。"""
    await service.publish(namespace=_NS, turtle=_ttl("A"), actor="a", version="1.0.0")
    await service.submit(namespace=_NS, version="1.0.0", actor="a")
    await service.approve(namespace=_NS, version="1.0.0", actor="reviewer")
    await _replace(blob_store, _ttl("Replaced"))
    store = service._store
    assert isinstance(store, FakeStore)
    store.default_graph_lost = True
    report = await service.reconcile()
    assert report.content_mismatches == [f"{_NS}@1.0.0"]
    assert report.graphs_repaired == []


async def test_the_api_answers_409(
    service: ProjectionService, session: AsyncSession, blob_store: OntologyBlobStore
) -> None:
    await service.publish(namespace=_NS, turtle=_ttl("A"), actor="t", version="1.0.0")
    with pytest.raises(HTTPException) as caught:
        await publish_version(
            _NS,
            PublishRequest(turtle=_ttl("B"), version="1.0.0"),
            Principal(subject="t", platform_roles=("platform-admin",)),
            session,
            blob_store,
            FakeStore(),
            Settings(),
            Response(),
        )
    assert caught.value.status_code == 409


def test_every_read_of_a_version_passes_the_recorded_hash() -> None:
    """照合を忘れた読み取りを増やさない。"""
    source = Path(__file__).parents[1] / "src"
    missing: list[str] = []
    for path in source.rglob("*.py"):
        for node in ast.walk(ast.parse(path.read_text(encoding="utf-8"))):
            if (
                isinstance(node, ast.Call)
                and isinstance(node.func, ast.Attribute)
                and node.func.attr == "get_version"
                and "content_hash" not in {k.arg for k in node.keywords}
            ):
                missing.append(f"{path.name}:{node.lineno}")
    assert missing == []
