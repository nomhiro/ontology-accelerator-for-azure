"""手元の評価(想定質問・SHACL)が、外へ通信しないことを確かめる。

評価の対象は利用者が登録した TTL と質問である。SPARQL には外のグラフや
エンドポイントを読む書き方があり、rdflib の既定ではそれを取りに行く。
"""

from __future__ import annotations

import ast
import socket
from pathlib import Path
from typing import Any, NoReturn

import pytest

from ontology_core.competency import (
    CompetencyQuestion,
    Expectation,
    QuestionFileError,
    evaluate_questions_on_turtle,
    parse_questions,
)
from ontology_core.shacl import ShaclValidationError, validate_turtle_with_shacl

# `.invalid` は必ず名前解決に失敗する予約名(RFC 2606)。差し替えが漏れても
# 実在の相手には届かない。
_URL = "http://blocked.invalid/x"

_PREFIXES = """
@prefix sh:  <http://www.w3.org/ns/shacl#> .
@prefix ex:  <https://e.example/#> .
@prefix xsd: <http://www.w3.org/2001/XMLSchema#> .
"""
_DATA = _PREFIXES + "ex:a a ex:C ; ex:p 1 .\n"


@pytest.fixture
def attempts(monkeypatch: pytest.MonkeyPatch) -> list[str]:
    """通信の試みを記録し、実際には出さない。名前解決も通信に数える。"""
    seen: list[str] = []

    def refuse(name: str) -> Any:
        def inner(*args: Any, **_: Any) -> NoReturn:
            seen.append(name)
            raise OSError(f"テスト中の通信: {name}")

        return inner

    monkeypatch.setattr(socket, "getaddrinfo", refuse("getaddrinfo"))
    monkeypatch.setattr(socket, "create_connection", refuse("create_connection"))
    monkeypatch.setattr(socket.socket, "connect", refuse("connect"))
    return seen


def _sparql_constraint(select: str) -> str:
    return _DATA + (
        "ex:S a sh:NodeShape ; sh:targetClass ex:C ;\n"
        f'  sh:sparql [ a sh:SPARQLConstraint ; sh:select """{select}""" ] .\n'
    )


def _component(kind: str, query: str) -> str:
    """独自の制約コンポーネント。`advanced=False` でも評価される。"""
    validator = "sh:SPARQLAskValidator" if kind == "ask" else "sh:SPARQLSelectValidator"
    link = "sh:validator" if kind == "ask" else "sh:nodeValidator"
    return _DATA + (
        "ex:K a sh:ConstraintComponent ; sh:parameter [ sh:path ex:flag ] ;\n"
        f'  {link} [ a {validator} ; sh:{kind} """{query}""" ] .\n'
        "ex:S a sh:NodeShape ; sh:targetClass ex:C ; ex:flag true .\n"
    )


def _target(select: str) -> str:
    return _DATA + (
        "ex:S a sh:NodeShape ;\n"
        f'  sh:target [ a sh:SPARQLTarget ; sh:select """{select}""" ] ;\n'
        "  sh:property [ sh:path ex:missing ; sh:minCount 1 ] .\n"
    )


# Turtle の中では `\` を重ねる。SPARQL には `SERVIC\u0045` として届く。
_ESCAPED = "SERVIC\\\\u0045"

_SHAPES = {
    "sparql-service": _sparql_constraint(f"SELECT $this {{ SERVICE <{_URL}> {{ $this ?p ?o }} }}"),
    "sparql-service-escaped": _sparql_constraint(
        f"SELECT $this {{ {_ESCAPED} <{_URL}> {{ $this ?p ?o }} }}"
    ),
    "sparql-service-nested": _sparql_constraint(
        f"SELECT $this {{ $this ?p ?o FILTER EXISTS {{ {_ESCAPED} <{_URL}> {{ ?a ?b ?c }} }} }}"
    ),
    "sparql-from": _sparql_constraint(f"SELECT $this FROM <{_URL}> {{ $this ?p ?o }}"),
    "sparql-from-named": _sparql_constraint(
        f"SELECT $this FROM NAMED <{_URL}> {{ GRAPH ?g {{ $this ?p ?o }} }}"
    ),
    "component-ask-service": _component("ask", f"ASK {{ {_ESCAPED} <{_URL}> {{ ?s ?p ?o }} }}"),
    "component-ask-from": _component("ask", f"ASK FROM <{_URL}> {{ ?s ?p ?o }}"),
    "component-select-from": _component("select", f"SELECT $this FROM <{_URL}> {{ $this ?p ?o }}"),
    "target-service": _target(f"SELECT ?this {{ SERVICE <{_URL}> {{ ?this ?p ?o }} }}"),
    "target-from": _target(f"SELECT ?this FROM <{_URL}> {{ ?this ?p ?o }}"),
}


@pytest.mark.parametrize("name", sorted(_SHAPES))
def test_shapes_never_reach_the_network_and_are_not_reported_as_conforming(
    name: str, attempts: list[str]
) -> None:
    """通信しない。**かつ「適合」とも言わない。**

    通信だけを止めると、評価しなかった制約が「違反ゼロ」に見える。
    """
    report = validate_turtle_with_shacl(_SHAPES[name])
    assert attempts == []
    assert report.conforms is False
    assert report.shapes_conform is False
    assert "使えない書き方" in " ".join(report.messages())


@pytest.mark.parametrize(
    "shape",
    [
        "ex:S a sh:NodeShape ; sh:targetClass ex:C ; sh:rule [ a sh:TripleRule ; "
        "sh:subject sh:this ; sh:predicate ex:q ; sh:object ex:b ] .",
        "ex:S a sh:NodeShape ; sh:targetClass ex:C ; sh:expression [ sh:path ex:p ] .",
        'ex:f a sh:SPARQLFunction ; sh:returnType xsd:boolean ; sh:ask "ASK { ?s ?p ?o }" .',
        "ex:S a sh:NodeShape ; sh:targetClass ex:C ; "
        'sh:js [ a sh:JSConstraint ; sh:jsFunctionName "f" ] .',
        "ex:S a sh:NodeShape ; sh:targetClass ex:C ; "
        "sh:entailment <http://www.w3.org/ns/entailment/RDFS> .",
    ],
    ids=["rule", "expression", "function", "js", "entailment"],
)
def test_advanced_features_are_refused_instead_of_ignored(shape: str) -> None:
    report = validate_turtle_with_shacl(_DATA + shape)
    assert report.conforms is False
    assert "使えない書き方" in " ".join(report.messages())


@pytest.mark.parametrize("text", [_URL, "file:///blocked.invalid/x"])
def test_a_location_is_not_read_as_a_document(text: str, attempts: list[str]) -> None:
    """pyshacl は `http:` や `file:` で始まる文字列を、場所と解釈して読みに行く。"""
    with pytest.raises(ShaclValidationError, match="解析できません"):
        validate_turtle_with_shacl(text)
    assert attempts == []


def test_an_unreadable_constraint_query_is_refused() -> None:
    """調べられなかった問い合わせを、問題なしに数えない。"""
    report = validate_turtle_with_shacl(_sparql_constraint("SELECT $this { これは SPARQL ではない"))
    assert report.conforms is False


def test_ordinary_sparql_constraints_still_work() -> None:
    """`sh:prefixes` で接頭辞を渡す普通の制約は、これまでどおり評価される。"""
    declared = (
        'ex:o sh:declare [ sh:prefix "ex" ; sh:namespace "https://e.example/#"^^xsd:anyURI ] .\n'
        "ex:S a sh:NodeShape ; sh:targetClass ex:C ;\n"
        "  sh:sparql [ a sh:SPARQLConstraint ; sh:prefixes ex:o ;\n"
        '    sh:select "SELECT $this { $this ex:p ?v FILTER(?v > %d) }" ] .\n'
    )
    assert validate_turtle_with_shacl(_DATA + declared % 5).conforms is True
    broken = validate_turtle_with_shacl(_DATA + declared % 0)
    assert broken.shapes_conform is True
    assert broken.data_conform is False


def test_example_queries_outside_shapes_are_left_alone() -> None:
    """形状から参照されない `sh:select`(文書としての問い合わせ例)は対象外。"""
    example = f'ex:q sh:select "SELECT * FROM <{_URL}> {{ ?s ?p ?o }}" .'
    assert validate_turtle_with_shacl(_DATA + example).conforms is True


@pytest.mark.parametrize("keyword", ["SERVICE", "SERVIC\\u0045"])
def test_questions_with_service_are_refused_at_the_entrance(keyword: str) -> None:
    body = (
        "questions:\n  - id: q1\n    question: 外を読むか\n    expect: non_empty\n"
        f"    sparql: 'SELECT * {{ {keyword} <{_URL}> {{ ?s ?p ?o }} }}'\n"
    )
    with pytest.raises(QuestionFileError, match="SERVICE"):
        parse_questions(body)


@pytest.mark.parametrize(
    "query",
    [
        f"SELECT * {{ SERVICE <{_URL}> {{ ?s ?p ?o }} }}",
        f"SELECT * {{ SERVIC\\u0045 <{_URL}> {{ ?s ?p ?o }} }}",
        f"SELECT * {{ SERVICE SILENT <{_URL}> {{ ?s ?p ?o }} }}",
        f"SELECT * FROM <{_URL}> {{ ?s ?p ?o }}",
        f"SELECT * FROM NAMED <{_URL}> {{ GRAPH ?g {{ ?s ?p ?o }} }}",
    ],
)
def test_stored_questions_never_reach_the_network(query: str, attempts: list[str]) -> None:
    """入口の検査より前に登録された質問でも、評価の時点で止まる。"""
    question = CompetencyQuestion("q1", "外を読むか", Expectation.NON_EMPTY, query)
    report = evaluate_questions_on_turtle(_DATA, [question])
    assert attempts == []
    assert report.conforms is False


@pytest.mark.parametrize(
    ("expect", "query"),
    [
        (Expectation.EMPTY, f"SELECT * FROM <{_URL}> {{ ?s ?p ?o }}"),
        (Expectation.EMPTY, f"SELECT * FROM NAMED <{_URL}> {{ GRAPH ?g {{ ?s ?p ?o }} }}"),
        (Expectation.EMPTY, f"PREFIX x: <{_URL}> SELECT * FROM x: {{ ?s ?p ?o }}"),
        (Expectation.ASK_TRUE, f"ASK FROM <{_URL}> {{ FILTER NOT EXISTS {{ ?s ?p ?o }} }}"),
    ],
)
def test_a_graph_that_is_not_held_is_not_the_same_as_no_rows(
    expect: Expectation, query: str
) -> None:
    """読めないグラフの「0 行」を、`expect: empty` の合格にしない。"""
    question = CompetencyQuestion("q1", "外", expect, query)
    report = evaluate_questions_on_turtle(_DATA, [question])
    assert report.conforms is False
    assert _URL in report.results[0].detail


def test_from_still_reads_a_graph_held_locally(attempts: list[str]) -> None:
    """手元の名前付きグラフを `FROM` で読む質問は、これまでどおり動く。"""
    iri = "urn:ontology:graph/x/1.0.0"
    question = CompetencyQuestion(
        "q1", "手元", Expectation.NON_EMPTY, f"SELECT * FROM <{iri}> {{ ?s ?p ?o }}"
    )
    assert evaluate_questions_on_turtle(_DATA, [question], graph_iri=iri).conforms is True
    assert attempts == []


def test_only_guarded_modules_use_the_local_engine() -> None:
    """rdflib / pyshacl で問い合わせを評価するモジュールは、必ず制限を読み込む。

    新しいモジュールが `Graph().query(...)` を直接使うと、制限が掛かって
    いるかが import の順番次第になる。
    """
    root = Path(__file__).parents[2]
    offenders: list[str] = []
    for path in root.glob("*/src/**/*.py"):
        if path.name == "local_sparql.py":
            continue
        tree = ast.parse(path.read_text(encoding="utf-8"))
        modules = {n.module or "" for n in ast.walk(tree) if isinstance(n, ast.ImportFrom)}
        modules |= {a.name for n in ast.walk(tree) if isinstance(n, ast.Import) for a in n.names}
        # `await store.query(...)` はストアへの問い合わせなので数えない。
        awaited = {id(n.value) for n in ast.walk(tree) if isinstance(n, ast.Await)}
        sync_query = any(
            isinstance(n, ast.Call)
            and isinstance(n.func, ast.Attribute)
            and n.func.attr in {"query", "update"}
            and id(n) not in awaited
            for n in ast.walk(tree)
        )
        uses_engine = "pyshacl" in modules or (
            sync_query and any(m.split(".")[0] == "rdflib" for m in modules)
        )
        if uses_engine and "ontology_core.local_sparql" not in modules:
            offenders.append(str(path.relative_to(root)))
    assert offenders == []
