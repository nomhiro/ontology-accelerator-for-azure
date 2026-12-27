"""手元(rdflib)で SPARQL を評価するときの制限。

正本の TTL に対する評価(想定質問、SHACL の SPARQL 制約)は、ストアではなく
API のプロセスの中で走る。ストアの側で `SERVICE` を無効にした設定は
(`containers/fuseki/config.ttl`)ここには効かない。

rdflib は、既定で次の 2 つを外へ取りに行く。

- `SERVICE <url> { ... }`
- `FROM <url>` / `FROM NAMED <url>`

**評価器の側で止める。** 入口で文字列を調べる検査(`sparql/guards.py`)は、
`\\uXXXX` で書いた語を見つけられない。rdflib は構文解析の前にそれを元の文字へ
戻すので、文字列の検査だけでは足りない。

**設定は、このモジュールを読み込んだ時点で、プロセス全体に効く。** rdflib の
差し込み口がモジュール変数だからである。評価するモジュールは必ずここを import
する(`packages/core/tests/test_local_evaluation.py` が検査する)。
"""

from __future__ import annotations

from collections.abc import Iterator
from typing import Any, NoReturn

import rdflib.plugins.sparql as _engine
from pyparsing import ParseResults
from rdflib.plugins.sparql.parser import parseQuery
from rdflib.plugins.sparql.parserutils import CompValue
from rdflib.plugins.sparql.sparql import Query
from rdflib.term import Identifier

from ontology_core.sparql.guards import QueryRejectedError

__all__ = ["external_clauses", "source_graphs"]

_SERVICE_NODE = "ServiceGraphPattern"
_DATASET_NODE = "DatasetClause"


def _deny_service(ctx: Any, part: Any) -> NoReturn:
    """`SERVICE` を評価しない。ほかの式は rdflib に任せる。"""
    if getattr(part, "name", "") == _SERVICE_NODE:
        raise QueryRejectedError("SERVICE は評価しません")
    # rdflib の約束: `NotImplementedError` は「この式は扱わない」を表す。
    raise NotImplementedError


# `FROM` は、手元の名前付きグラフだけを読む。**手元に無いグラフは、エラーではなく
# 空として扱われる。** 0 行を答えとして使う側は、先に `source_graphs` で確かめる。
_engine.SPARQL_LOAD_GRAPHS = False
_engine.CUSTOM_EVALS["ontology-core-deny-service"] = _deny_service


def _nodes(value: Any) -> Iterator[CompValue]:
    """構文木の節をすべて返す。副問い合わせや `EXISTS` の中も通る。"""
    pending = [value]
    while pending:
        current = pending.pop()
        if isinstance(current, CompValue):
            yield current
            pending.extend(current.values())
        elif isinstance(current, list | tuple | set | ParseResults):
            pending.extend(current)


def external_clauses(query: str) -> tuple[str, ...]:
    """外を読みうる句(`FROM` / `SERVICE`)の名前を返す。無ければ空。

    **文字列ではなく構文木を見る。** 接頭辞は解決しないので、`sh:prefixes` で
    別に渡される接頭辞を使った問い合わせも調べられる。

    Raises:
        QueryRejectedError: 構文を解析できないとき。**「句が無い」とは言わない。**
    """
    try:
        parsed = parseQuery(query)
    except Exception as exc:  # pyparsing と rdflib で例外の型が一定しない
        raise QueryRejectedError(f"SPARQL を解析できません: {exc}") from exc
    names = {node.name for node in _nodes(parsed)}
    found = []
    if _DATASET_NODE in names:
        found.append("FROM")
    if _SERVICE_NODE in names:
        found.append("SERVICE")
    return tuple(found)


def source_graphs(query: Query) -> frozenset[Identifier]:
    """`FROM` / `FROM NAMED` が指すグラフを返す。無ければ空。

    接頭辞を解決した後の名前を返す(`prepareQuery` の結果を受け取るため)。
    """
    clauses = query.algebra.datasetClause or ()
    return frozenset(
        iri for clause in clauses for iri in (clause.default, clause.named) if iri is not None
    )
