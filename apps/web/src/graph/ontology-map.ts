/**
 * SPARQL の結果から、オントロジーの地図を作る(ADR-0044 決定5・補記2)。
 *
 * # トリプルをそのまま点と線にしない
 *
 * `rdf:type owl:Class` や `rdfs:label "商品"` まで点と線にすると、図の
 * ほとんどが語彙の内部の仕組みで埋まり、**レビュアが見たい「何と何が
 * どうつながるか」が読めない**。
 *
 * - **場所**: クラス・概念・語彙(概念体系)・個体
 * - **道**: `rdfs:domain` から `rdfs:range` へのオブジェクトプロパティ、
 *   `rdfs:subClassOf`、`skos:broader`、`skos:inScheme`
 * - **場所に書く物**: 名前・説明・データ型プロパティ
 *
 * # 描いていない物を黙って捨てない
 *
 * 両端が決まらない関係(domain か range が無い、空白ノードである)は線に
 * できない。**数えて返し、画面で言う。** 上限で切ったとき、取得の件数の
 * 上限に達したときも同じである。
 */

import { type SparqlResults, type SparqlTerm, shortLabel } from "./model";

const XSD = "http://www.w3.org/2001/XMLSchema#";
const RDF = "http://www.w3.org/1999/02/22-rdf-syntax-ns#";
const RDFS = "http://www.w3.org/2000/01/rdf-schema#";
const OWL = "http://www.w3.org/2002/07/owl#";
const SKOS = "http://www.w3.org/2004/02/skos/core#";
const DCTERMS = "http://purl.org/dc/terms/";

/** 用語の種類。 */
export type TermKind =
  | "class"
  | "concept"
  | "scheme"
  | "individual"
  | "relation"
  | "attribute"
  /** この版では定義されていないが、関係の相手として現れるもの。 */
  | "external"
  /** 前の版にはあったが、この版から消えた。残った関係が参照しているもの。 */
  | "removed";

export const KIND_LABELS: Record<TermKind, string> = {
  class: "クラス",
  concept: "概念",
  scheme: "語彙",
  individual: "個体",
  relation: "関係",
  attribute: "属性",
  external: "外部の用語",
  removed: "この版で消えた用語",
};

/** 差分での扱い。消えた用語はこの版の用語ではないので、種類(`removed`)で表す。 */
export type TermChange = "added" | "modified" | "deprecated";

/** 関係や属性の、端に書かれている物。 */
export interface TermRef {
  /** 名前の無い定義(和集合など)なら `null`。 */
  readonly id: string | null;
  readonly label: string;
}

export interface Term {
  readonly id: string;
  readonly kind: TermKind;
  readonly label: string;
  readonly comment: string | null;
  readonly deprecated: boolean;
  /** データ型プロパティ(クラスだけが持つ)。 */
  readonly attributes: readonly { readonly id: string; readonly label: string; readonly range: string }[];
  /** どのクラスの物か、行き先か値の型は何か(関係と属性だけが持つ)。 */
  readonly domains: readonly TermRef[];
  readonly ranges: readonly TermRef[];
  /** この用語についての記述のうち、線にも文字にもしていない物の数。 */
  readonly undrawn: number;
}

export interface MapEdge {
  readonly id: string;
  readonly source: string;
  readonly target: string;
  readonly label: string;
  /** この線そのものが用語(オブジェクトプロパティ)なら、その IRI。 */
  readonly termId: string | null;
}

export interface OntologyMap {
  /** この版の用語すべて(地図に置かない物も含む)。IRI の順。 */
  readonly terms: readonly Term[];
  readonly nodes: readonly Term[];
  readonly edges: readonly MapEdge[];
  /** 上限で切る前の場所の数。`nodes` と違えば切っている。 */
  readonly totalNodes: number;
  /** 両端が決まらず、線にできなかった関係の数。 */
  readonly unplacedRelations: number;
  /** 持ち主のクラスが決まらず、どこにも書けなかった属性の数。 */
  readonly unplacedAttributes: number;
  /** 線にも文字にもしていない記述(制約、この版に無い相手への対応づけなど)の数。 */
  readonly undrawn: number;
  /** 受け取った記録の数。 */
  readonly rows: number;
  /** 取得の件数の上限に達した(この先に続きがあるかもしれない)。 */
  readonly rowLimitReached: boolean;
}

/** 地図に置く場所の上限。これを超えたら切って、切ったと言う。 */
export const MAP_MAX_NODES = 200;
/** 1 回に取るトリプルの上限。 */
export const MAP_ROW_LIMIT = 5000;

/**
 * 選んだ版の中身を取るクエリ。
 *
 * **版の名前付きグラフを必ず指定する。** 指定しないと既定のグラフ、つまり
 * **承認済みの版**が返る(実測)。レビュー中の版を開いているのに古い版の図を
 * 見せると、見ていない物を承認させることになる。
 */
export function versionQuery(graphIri: string): string {
  return `SELECT ?s ?p ?o WHERE { GRAPH <${safeIri(graphIri)}> { ?s ?p ?o } } LIMIT ${MAP_ROW_LIMIT}`;
}

/**
 * その版の記録の総数を数えるクエリ。
 *
 * API の側にも行数の上限があり(`SPARQL_MAX_RESULTS`)、運用者が下げられる。
 * こちらの上限だけを見ていると、**途中で切れた地図を全体として見せる**。
 */
export function versionCountQuery(graphIri: string): string {
  return `SELECT (COUNT(*) AS ?n) WHERE { GRAPH <${safeIri(graphIri)}> { ?s ?p ?o } }`;
}

/** 数えた結果を読む。読めなければ `undefined`(**0 件と混ぜない**)。 */
export function readCount(results: SparqlResults): number | undefined {
  const value = Number.parseInt(results.results.bindings[0]?.["n"]?.value ?? "", 10);
  return Number.isNaN(value) ? undefined : value;
}

function safeIri(graphIri: string): string {
  if (/[\s<>"{}|\\^`]/u.test(graphIri)) {
    throw new Error(`グラフ IRI に使えない文字があります: ${graphIri}`);
  }
  return graphIri;
}

const KIND_BY_TYPE = new Map<string, TermKind>([
  [`${OWL}Class`, "class"],
  [`${RDFS}Class`, "class"],
  [`${OWL}ObjectProperty`, "relation"],
  [`${OWL}DatatypeProperty`, "attribute"],
  [`${SKOS}ConceptScheme`, "scheme"],
  [`${SKOS}Concept`, "concept"],
  [`${OWL}NamedIndividual`, "individual"],
]);

/** 用語ではなく、語彙の説明や検査のための物。地図にも一覧にも出さない。 */
const NOT_TERMS = new Set([
  `${OWL}Ontology`,
  `${OWL}AnnotationProperty`,
  `${OWL}Restriction`,
  "http://www.w3.org/ns/shacl#NodeShape",
  "http://www.w3.org/ns/shacl#PropertyShape",
]);

/**
 * 場所どうしを結ぶ、語彙の側の述語。
 *
 * 名前は**矢印の先が何か**を言う(「注文 → 注文者 → 顧客」と同じ読み方)。
 * 「の下位」のように書くと、矢印と逆に読める。
 */
const STRUCTURE = new Map<string, string>([
  [`${RDFS}subClassOf`, "上位"],
  [`${SKOS}broader`, "上位"],
  [`${SKOS}inScheme`, "語彙"],
  [`${DCTERMS}isReplacedBy`, "後継"],
]);

/** 用語の定義そのものを述べる語彙。ここの述語を描かなかったら、数えて言う。 */
const DEFINING = [OWL, SKOS];

interface Draft {
  types: Set<string>;
  labels: SparqlTerm[];
  comments: SparqlTerm[];
  domains: SparqlTerm[];
  ranges: SparqlTerm[];
  deprecated: boolean;
}

/** 日本語、言語の指定なし、その他の順に選ぶ。同じ順位なら文字の順。 */
function pick(terms: readonly SparqlTerm[]): string | null {
  const rank = (t: SparqlTerm) =>
    t["xml:lang"]?.toLowerCase().startsWith("ja") ? 0 : t["xml:lang"] === undefined ? 1 : 2;
  const sorted = [...terms].sort((a, b) => rank(a) - rank(b) || (a.value < b.value ? -1 : 1));
  return sorted[0]?.value ?? null;
}

const byId = (a: { readonly id: string }, b: { readonly id: string }) =>
  a.id < b.id ? -1 : a.id > b.id ? 1 : 0;

/**
 * 地図を作る。**同じ中身なら、束縛の順番が違っても同じ地図になる。**
 *
 * `keep` は上限で切るときも必ず残す用語(差分に載った物)。レビューで見る
 * べき物が、件数の都合で消えてはならない。
 */
export function toOntologyMap(
  results: SparqlResults,
  options: {
    readonly maxNodes?: number;
    readonly keep?: ReadonlySet<string>;
    /** 前の版から消えた用語。残った関係が参照していたら、そう言う。 */
    readonly removed?: ReadonlySet<string>;
    /** その版の記録の総数。分かっていれば、途中で切れたことを確かに言える。 */
    readonly totalRows?: number | undefined;
  } = {},
): OntologyMap {
  const maxNodes = options.maxNodes ?? MAP_MAX_NODES;
  const rows = results.results.bindings.length;
  const keep = options.keep ?? new Set<string>();
  const drafts = new Map<string, Draft>();
  const links: { s: string; p: string; o: string }[] = [];
  const undrawn = new Map<string, number>();
  const skip = (s: string, p: string) => {
    if (STRUCTURE.has(p) || DEFINING.some((vocabulary) => p.startsWith(vocabulary))) {
      undrawn.set(s, (undrawn.get(s) ?? 0) + 1);
    }
  };

  for (const binding of results.results.bindings) {
    const s = binding["s"];
    const p = binding["p"];
    const o = binding["o"];
    // **推測で埋めない。** 揃っていない束縛と、名前の無い主語は飛ばす。
    if (!s || !p || !o || s.type !== "uri") {
      continue;
    }
    let draft = drafts.get(s.value);
    if (!draft) {
      draft = { types: new Set(), labels: [], comments: [], domains: [], ranges: [], deprecated: false };
      drafts.set(s.value, draft);
    }
    switch (p.value) {
      case `${RDF}type`:
        draft.types.add(o.value);
        break;
      case `${RDFS}label`:
      case `${SKOS}prefLabel`:
        draft.labels.push(o);
        break;
      case `${RDFS}comment`:
      case `${SKOS}definition`:
        draft.comments.push(o);
        break;
      case `${RDFS}domain`:
        draft.domains.push(o);
        break;
      case `${RDFS}range`:
        draft.ranges.push(o);
        break;
      case `${OWL}deprecated`:
        draft.deprecated = o.value === "true" || o.value === "1";
        break;
      default:
        if (o.type === "uri") {
          links.push({ s: s.value, p: p.value, o: o.value });
        } else if (o.type === "bnode") {
          skip(s.value, p.value);
        }
    }
  }

  const kinds = new Map<string, TermKind>();
  for (const [id, draft] of drafts) {
    const kind = kindOf(draft, drafts);
    if (kind !== null) {
      kinds.set(id, kind);
    }
  }

  const labelOf = (id: string) => pick(drafts.get(id)?.labels ?? []) ?? shortLabel(id);

  const refs = (ends: readonly SparqlTerm[]): TermRef[] =>
    ends
      .map((t) => (t.type === "uri" ? { id: t.value, label: labelOf(t.value) } : { id: null, label: "名前の無い定義" }))
      .sort((a, b) => ((a.id ?? "") < (b.id ?? "") ? -1 : 1));

  // 属性は、持ち主のクラスに書く。
  let unplacedAttributes = 0;
  const attributes = new Map<string, { id: string; label: string; range: string }[]>();
  for (const [id, kind] of kinds) {
    if (kind !== "attribute") {
      continue;
    }
    const draft = drafts.get(id)!;
    const owners = draft.domains.filter((d) => d.type === "uri");
    if (owners.length === 0) {
      unplacedAttributes += 1;
    }
    for (const domain of owners) {
      const list = attributes.get(domain.value) ?? [];
      list.push({ id, label: labelOf(id), range: refs(draft.ranges).map((r) => r.label).join("・") });
      attributes.set(domain.value, list);
    }
  }

  const drafted = [...kinds].map(([id, kind]) => {
    const draft = drafts.get(id)!;
    return {
      id,
      kind,
      label: labelOf(id),
      comment: pick(draft.comments),
      deprecated: draft.deprecated,
      attributes: (attributes.get(id) ?? []).sort(byId),
      domains: kind === "relation" || kind === "attribute" ? refs(draft.domains) : [],
      ranges: kind === "relation" || kind === "attribute" ? refs(draft.ranges) : [],
      undrawn: 0,
    };
  });

  const nodes = new Map<string, Term>(drafted.filter((t) => t.kind !== "relation" && t.kind !== "attribute").map((t) => [t.id, t]));
  const edges: MapEdge[] = [];
  let unplacedRelations = 0;
  /** この版で定義していない相手も、関係の端なら場所として置く。 */
  const ensure = (id: string) => {
    if (!nodes.has(id)) {
      const kind = options.removed?.has(id) ? "removed" : "external";
      nodes.set(id, { id, kind, label: labelOf(id), comment: null, deprecated: false, attributes: [], domains: [], ranges: [], undrawn: 0 });
    }
  };

  for (const term of drafted) {
    if (term.kind !== "relation") {
      continue;
    }
    const draft = drafts.get(term.id)!;
    // 空白ノード(和集合など)は場所として描けない。
    const from = draft.domains.filter((d) => d.type === "uri");
    const to = draft.ranges.filter((r) => r.type === "uri");
    if (from.length === 0 || to.length === 0) {
      unplacedRelations += 1;
      continue;
    }
    for (const d of from) {
      for (const r of to) {
        ensure(d.value);
        ensure(r.value);
        edges.push({
          id: `${term.id}|${d.value}|${r.value}`,
          source: d.value,
          target: r.value,
          label: term.label,
          termId: term.id,
        });
      }
    }
  }

  for (const { s, p, o } of links) {
    if (!nodes.has(s)) {
      skip(s, p);
      continue;
    }
    const structure = STRUCTURE.get(p);
    if (structure !== undefined) {
      ensure(o);
    } else if (!nodes.has(o)) {
      skip(s, p);
      continue;
    }
    edges.push({ id: `${s}|${p}|${o}`, source: s, target: o, label: structure ?? labelOf(p), termId: kinds.has(p) ? p : null });
  }

  // 個体は、そのクラスと結ぶ。
  for (const [id, kind] of kinds) {
    if (kind !== "individual") {
      continue;
    }
    for (const type of drafts.get(id)!.types) {
      if (nodes.has(type)) {
        edges.push({ id: `${id}|${RDF}type|${type}`, source: id, target: type, label: "クラス", termId: null });
      }
    }
  }

  // 語彙の説明や検査の形状に付いた分は、用語の話ではないので数えない。
  const terms: Term[] = drafted.map((t) => ({ ...t, undrawn: undrawn.get(t.id) ?? 0 }));
  for (const t of terms) {
    if (nodes.has(t.id)) {
      nodes.set(t.id, t);
    }
  }

  const { kept, keptEdges } = cut([...nodes.values()].sort(byId), edges.sort(byId), maxNodes, keep);
  return {
    terms: terms.sort(byId),
    nodes: kept,
    edges: keptEdges,
    totalNodes: nodes.size,
    unplacedRelations,
    unplacedAttributes,
    undrawn: terms.reduce((sum, t) => sum + t.undrawn, 0),
    rows,
    rowLimitReached: options.totalRows === undefined ? rows >= MAP_ROW_LIMIT : rows < options.totalRows,
  };
}

function kindOf({ types, ranges }: Draft, drafts: ReadonlyMap<string, Draft>): TermKind | null {
  for (const [type, kind] of KIND_BY_TYPE) {
    if (types.has(type)) {
      return kind;
    }
  }
  for (const type of types) {
    if (NOT_TERMS.has(type)) {
      return null;
    }
  }
  // OWL を使わない語彙(RDFS だけで書いた物)。値の型を見て、関係か属性かを決める。
  if (types.has(`${RDF}Property`)) {
    const literal = ranges.some((r) => r.value.startsWith(XSD) || r.value === `${RDFS}Literal`);
    return literal ? "attribute" : "relation";
  }
  // この版のクラスを型に持つ物は、その実例である。
  for (const type of types) {
    const definition = drafts.get(type);
    if (definition && (definition.types.has(`${OWL}Class`) || definition.types.has(`${RDFS}Class`))) {
      return "individual";
    }
  }
  return null;
}

/**
 * 上限で切る。**残すのは、差分に載った物、線の多い物の順。**
 *
 * 両端が残った線だけを残す。片方の端が無い線を渡すと cytoscape が落ちる。
 */
function cut(
  nodes: readonly Term[],
  edges: readonly MapEdge[],
  maxNodes: number,
  keep: ReadonlySet<string>,
): { kept: readonly Term[]; keptEdges: readonly MapEdge[] } {
  if (nodes.length <= maxNodes) {
    return { kept: nodes, keptEdges: edges };
  }
  const weight = new Map<string, number>();
  for (const edge of edges) {
    const changed = edge.termId !== null && keep.has(edge.termId) ? 1000 : 1;
    weight.set(edge.source, (weight.get(edge.source) ?? 0) + changed);
    weight.set(edge.target, (weight.get(edge.target) ?? 0) + changed);
  }
  const score = (t: Term) => (keep.has(t.id) ? 1_000_000 : 0) + (weight.get(t.id) ?? 0);
  const ids = new Set(
    [...nodes].sort((a, b) => score(b) - score(a) || byId(a, b)).slice(0, maxNodes).map((t) => t.id),
  );
  return {
    kept: nodes.filter((t) => ids.has(t.id)),
    keptEdges: edges.filter((e) => ids.has(e.source) && ids.has(e.target)),
  };
}

/** 地図が全部を見せていないときに、画面で言う文。無ければ空。 */
export function mapNotices(map: OntologyMap): readonly string[] {
  const notices: string[] = [];
  if (map.rowLimitReached) {
    notices.push(
      `この版の記録が多いため、${map.rows.toLocaleString("ja-JP")} 件だけで描いています。全体ではありません。`,
    );
  }
  if (map.nodes.length < map.totalNodes) {
    notices.push(
      `場所 ${map.totalNodes} 件のうち ${map.nodes.length} 件を描いています。差分に載った用語と、つながりの多い用語を先に残しています。`,
    );
  }
  if (map.unplacedRelations > 0) {
    notices.push(`両端が決まらない関係が ${map.unplacedRelations} 件あり、線にしていません。用語の一覧にはあります。`);
  }
  if (map.unplacedAttributes > 0) {
    notices.push(`持ち主のクラスが決まらない属性が ${map.unplacedAttributes} 件あります。用語の一覧にはあります。`);
  }
  if (map.undrawn > 0) {
    notices.push(`制約や、この版に無い相手への対応づけなど、線にしていない記述が ${map.undrawn} 件あります。`);
  }
  const gone = map.nodes.filter((n) => n.kind === "removed").length;
  if (gone > 0) {
    notices.push(`この版で消えた用語 ${gone} 件を、残っている関係が参照しています。`);
  }
  return notices;
}

/**
 * 用語を選んだとき、地図のどこへ寄るか。
 *
 * 属性と、線にできなかった関係は、地図の上に自分の場所を持たない。**持ち主の
 * クラスへ寄る。** 何も起きないと、その用語がどこの話なのか分からない。
 */
export function focusOf(map: OntologyMap, id: string | null): readonly string[] {
  if (id === null) {
    return [];
  }
  if (map.nodes.some((n) => n.id === id) || map.edges.some((e) => e.termId === id)) {
    return [id];
  }
  const term = map.terms.find((t) => t.id === id);
  const placed = (ends: readonly TermRef[]) =>
    ends.flatMap((r) => (r.id !== null && map.nodes.some((n) => n.id === r.id) ? [r.id] : []));
  const owners = placed(term?.domains ?? []);
  return owners.length > 0 ? owners : placed(term?.ranges ?? []);
}
