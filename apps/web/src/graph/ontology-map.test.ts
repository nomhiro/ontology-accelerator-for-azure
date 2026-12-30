/**
 * オントロジーの地図(ADR-0044 決定5・補記2)。
 *
 * 固定するのは、見る人を誤らせないための性質である。
 *
 * 1. **選んだ版だけを引く**(既定のグラフは承認済みの版を返す)
 * 2. **描いていない物を言う**(切った数、線にできない関係、取得の上限)
 * 3. **差分に載った用語は、切るときも残す**
 */

import { describe, expect, it } from "vitest";

import type { SparqlResults, SparqlTerm } from "./model";
import { MAP_ROW_LIMIT, focusOf, mapNotices, readCount, toOntologyMap, versionCountQuery, versionQuery } from "./ontology-map";

const PREFIX: Record<string, string> = {
  rdf: "http://www.w3.org/1999/02/22-rdf-syntax-ns#",
  rdfs: "http://www.w3.org/2000/01/rdf-schema#",
  owl: "http://www.w3.org/2002/07/owl#",
  skos: "http://www.w3.org/2004/02/skos/core#",
  sh: "http://www.w3.org/ns/shacl#",
  xsd: "http://www.w3.org/2001/XMLSchema#",
  ex: "https://e.example/#",
};

/** `ex:A` は IRI、`_:b` は空白ノード、`"名前"@ja` はリテラル。 */
function term(text: string): SparqlTerm {
  const literal = /^"(.*)"(?:@(.+))?$/u.exec(text);
  if (literal) {
    return { type: "literal", value: literal[1]!, ...(literal[2] ? { "xml:lang": literal[2] } : {}) };
  }
  const [prefix, name] = text.split(":") as [string, string];
  return prefix === "_" ? { type: "bnode", value: name } : { type: "uri", value: PREFIX[prefix]! + name };
}

function results(...lines: [string, string, string][]): SparqlResults {
  return {
    head: { vars: ["s", "p", "o"] },
    results: { bindings: lines.map(([s, p, o]) => ({ s: term(s), p: term(p), o: term(o) })) },
  };
}

const ex = (name: string) => PREFIX["ex"]! + name;

const SHOP: [string, string, string][] = [
  ["ex:", "rdf:type", "owl:Ontology"],
  ["ex:Order", "rdf:type", "owl:Class"],
  ["ex:Order", "rdfs:label", '"Order"@en'],
  ["ex:Order", "rdfs:label", '"注文"@ja'],
  ["ex:Product", "rdf:type", "owl:Class"],
  ["ex:includes", "rdf:type", "owl:ObjectProperty"],
  ["ex:includes", "rdfs:label", '"対象商品"@ja'],
  ["ex:includes", "rdfs:domain", "ex:Order"],
  ["ex:includes", "rdfs:range", "ex:Product"],
  ["ex:sku", "rdf:type", "owl:DatatypeProperty"],
  ["ex:sku", "rdfs:domain", "ex:Product"],
];

describe("versionQuery", () => {
  it("選んだ版の名前付きグラフだけを引く", () => {
    // **指定しないと承認済みの版が返る**(実測)。レビュー中の版を見ている
    // つもりで、別の版の図を見ることになる。
    expect(versionQuery("urn:ontology:graph/shop/1.1.0")).toContain("GRAPH <urn:ontology:graph/shop/1.1.0>");
  });

  it("クエリを壊せる文字を入れさせない", () => {
    expect(() => versionQuery("urn:x> { ?a ?b ?c } #")).toThrow();
  });
});

describe("toOntologyMap", () => {
  it("クラスを場所に、関係を線に、属性を持ち主に書く", () => {
    const map = toOntologyMap(results(...SHOP));
    expect(map.nodes.map((n) => n.label)).toEqual(["注文", "Product"]);
    expect(map.edges).toEqual([expect.objectContaining({ source: ex("Order"), target: ex("Product"), label: "対象商品", termId: ex("includes") })]);
    expect(map.nodes[1]!.attributes.map((a) => a.label)).toEqual(["sku"]);
    // オントロジー自体の宣言は用語ではない。
    expect(map.terms.map((t) => t.id)).not.toContain(ex(""));
    expect(mapNotices(map)).toEqual([]);
  });

  it("束縛の順番が違っても、同じ地図になる", () => {
    expect(toOntologyMap(results(...[...SHOP].reverse()))).toEqual(toOntologyMap(results(...SHOP)));
  });

  it("両端が決まらない関係を数えて言う。一覧からは消さない", () => {
    const map = toOntologyMap(results(...SHOP, ["ex:free", "rdf:type", "owl:ObjectProperty"], ["ex:union", "rdf:type", "owl:ObjectProperty"], ["ex:union", "rdfs:domain", "_:u"], ["ex:union", "rdfs:range", "ex:Order"]));
    expect(map.unplacedRelations).toBe(2);
    expect(map.terms.map((t) => t.id)).toContain(ex("free"));
    expect(mapNotices(map).join()).toContain("2 件");
  });

  it("この版で定義していない相手は、外部の用語として置く", () => {
    const map = toOntologyMap(results(["ex:A", "rdf:type", "owl:Class"], ["ex:A", "rdfs:subClassOf", "ex:Elsewhere"]));
    expect(map.nodes.find((n) => n.id === ex("Elsewhere"))?.kind).toBe("external");
    expect(map.terms.map((t) => t.id)).toEqual([ex("A")]);
  });

  it("検査の形状と空白ノードを場所にしない", () => {
    const map = toOntologyMap(results(...SHOP, ["ex:OrderShape", "rdf:type", "sh:NodeShape"], ["ex:OrderShape", "sh:targetClass", "ex:Order"], ["ex:OrderShape", "sh:property", "_:p"], ["_:p", "sh:path", "ex:includes"]));
    expect(map.nodes).toHaveLength(2);
    expect(map.edges).toHaveLength(1);
  });

  it("変数が足りない束縛を推測で埋めない", () => {
    const broken = results(["ex:A", "rdf:type", "owl:Class"]);
    broken.results.bindings.push({ s: term("ex:B"), p: term("rdf:type") });
    expect(toOntologyMap(broken).nodes).toHaveLength(1);
  });

  it("廃止を読む", () => {
    const map = toOntologyMap(results(["ex:A", "rdf:type", "owl:Class"], ["ex:A", "owl:deprecated", '"true"']));
    expect(map.nodes[0]!.deprecated).toBe(true);
  });

  it("空の結果で落ちない", () => {
    expect(toOntologyMap(results()).nodes).toEqual([]);
  });
});

describe("上限", () => {
  const many = results(
    ...Array.from({ length: 30 }, (_, i): [string, string, string] => [`ex:C${i}`, "rdf:type", "owl:Class"]),
    ...Array.from({ length: 29 }, (_, i): [string, string, string] => [`ex:C${i + 1}`, "rdfs:subClassOf", "ex:C0"]),
  );

  it("切ったら「何件のうち何件」と言う。片方の端が消えた線を残さない", () => {
    const map = toOntologyMap(many, { maxNodes: 10 });
    expect(map.nodes).toHaveLength(10);
    expect(mapNotices(map).join()).toContain("30 件のうち 10 件");
    const ids = new Set(map.nodes.map((n) => n.id));
    // **存在しない場所を参照する線は cytoscape を落とす。**
    for (const e of map.edges) {
      expect(ids.has(e.source) && ids.has(e.target)).toBe(true);
    }
    expect(map.edges.length).toBeGreaterThan(0);
  });

  it("差分に載った用語は、切るときも残す", () => {
    const changed = ex("C29");
    expect(toOntologyMap(many, { maxNodes: 3 }).nodes.map((n) => n.id)).not.toContain(changed);
    expect(toOntologyMap(many, { maxNodes: 3, keep: new Set([changed]) }).nodes.map((n) => n.id)).toContain(changed);
  });

  it("取得の上限に達したら、全体ではないと言う", () => {
    const full = results(...Array.from({ length: MAP_ROW_LIMIT }, (): [string, string, string] => ["ex:A", "rdf:type", "owl:Class"]));
    expect(mapNotices(toOntologyMap(full)).join()).toContain("全体ではありません");
  });
});

describe("描いていない物を黙って捨てない", () => {
  it("RDFS だけで書いた関係と属性を読む", () => {
    const map = toOntologyMap(
      results(
        ["ex:A", "rdf:type", "rdfs:Class"],
        ["ex:p", "rdf:type", "rdf:Property"],
        ["ex:p", "rdfs:domain", "ex:A"],
        ["ex:p", "rdfs:range", "ex:A"],
        ["ex:q", "rdf:type", "rdf:Property"],
        ["ex:q", "rdfs:domain", "ex:A"],
        ["ex:q", "rdfs:range", "xsd:string"],
      ),
    );
    expect(map.edges.map((e) => e.termId)).toEqual([ex("p")]);
    expect(map.nodes[0]!.attributes).toEqual([{ id: ex("q"), label: "q", range: "string" }]);
  });

  it("属性は、持ち主と値の型を持つ。選ぶと持ち主へ寄る", () => {
    const map = toOntologyMap(results(...SHOP, ["ex:sku", "rdfs:range", "xsd:string"]));
    const sku = map.terms.find((t) => t.id === ex("sku"))!;
    expect(sku.domains).toEqual([{ id: ex("Product"), label: "Product" }]);
    expect(sku.ranges.map((r) => r.label)).toEqual(["string"]);
    expect(focusOf(map, ex("sku"))).toEqual([ex("Product")]);
    expect(focusOf(map, ex("includes"))).toEqual([ex("includes")]);
    expect(focusOf(map, null)).toEqual([]);
  });

  it("持ち主が名前の無い定義の属性を数え、内部の名前を画面に出さない", () => {
    const map = toOntologyMap(results(...SHOP, ["ex:name", "rdf:type", "owl:DatatypeProperty"], ["ex:name", "rdfs:domain", "_:b7"]));
    expect(map.unplacedAttributes).toBe(1);
    expect(map.terms.find((t) => t.id === ex("name"))!.domains).toEqual([{ id: null, label: "名前の無い定義" }]);
    expect(mapNotices(map).join()).toContain("属性が 1 件");
  });

  it("制約と、この版に無い相手への対応づけを数えて言う", () => {
    const map = toOntologyMap(
      results(...SHOP, ["ex:Order", "rdfs:subClassOf", "_:r"], ["ex:Order", "skos:exactMatch", "ex:Elsewhere"], ["ex:Order", "rdfs:seeAlso", "ex:Page"]),
    );
    // 参考の URL まで数えると、ほとんどの用語に断りが付いて意味を失う。
    expect(map.undrawn).toBe(2);
    expect(map.nodes.find((n) => n.id === ex("Order"))!.undrawn).toBe(2);
    expect(mapNotices(map).join()).toContain("2 件");
  });

  it("残った関係が指している消えた用語を、外部の用語と取り違えない", () => {
    const lines = SHOP.filter(([s]) => s !== "ex:Product");
    const map = toOntologyMap(results(...lines), { removed: new Set([ex("Product")]) });
    expect(map.nodes.find((n) => n.id === ex("Product"))!.kind).toBe("removed");
    expect(mapNotices(map).join()).toContain("消えた用語 1 件");
  });

  it("API の側の上限で切られても、全体として見せない", () => {
    const map = toOntologyMap(results(...SHOP), { totalRows: 3000 });
    expect(mapNotices(map).join()).toContain(`${SHOP.length} 件だけ`);
    expect(mapNotices(toOntologyMap(results(...SHOP), { totalRows: SHOP.length }))).toEqual([]);
  });

  it("数えられなかったことを 0 件と混ぜない", () => {
    const n = (value: string) => ({ head: { vars: ["n"] }, results: { bindings: [{ n: { type: "literal", value } }] } }) as SparqlResults;
    expect(readCount(n("12"))).toBe(12);
    expect(readCount(n("?"))).toBeUndefined();
    expect(readCount(results())).toBeUndefined();
    expect(versionCountQuery("urn:g")).toContain("GRAPH <urn:g>");
  });
});
