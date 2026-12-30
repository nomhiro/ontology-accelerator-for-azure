/**
 * グラフの取得に使う型と、描けるかどうかの判断(ADR-0044 決定5)。
 *
 * 地図の組み立ては `ontology-map.ts` にある。
 *
 * # なぜ Turtle を解析しないのか
 *
 * **この製品が提供している口を使う。** SPARQL エンドポイントはエージェントに
 * 提供しているものそのもので、画面が同じ口を使えば**画面が動くことがその口の
 * 検証になる**。
 *
 * そして **`draft` はストアに無い**
 * ([ADR-0010](../../../../docs/adr/0010-approval-and-projection.md) 決定1)。
 * SPARQL で引けば**引けないことが分かる** — これは欠点ではなく
 * **設計の可視化**である。生成された候補(`P2A-02`)は `draft` なので
 * グラフを描けない。**空のグラフを出すのではなく、描けない理由を出す。**
 *
 * # 上限を超えたら「全部は描いていない」と言う
 *
 * [ADR-0034](../../../../docs/adr/0034-construct-describe.md) 決定4 は
 * RDF を切り詰めることを拒んだ — **Turtle に「一部である」と書く場所が
 * 無い**(封筒が無い)ためである。
 *
 * **グラフには封筒がある。** 「1,000 件のうち 200 件を描いています」と
 * 画面に書ける。だから切り詰めてよい。**ただし黙ってはいけない**
 * (`ontology-map.ts` の `mapNotices`)。
 */

/** SPARQL の 1 つの束縛値。 */
export interface SparqlTerm {
  type: string;
  value: string;
  "xml:lang"?: string;
  datatype?: string;
}

/** SPARQL SELECT の応答(`?s ?p ?o` を期待する)。 */
export interface SparqlResults {
  head: { vars: string[] };
  results: { bindings: Record<string, SparqlTerm>[] };
}

/**
 * IRI から表示名を作る。
 *
 * **失敗しても例外を投げない。** グラフが 1 つのノードのせいで
 * 描けなくなるほうが悪い。
 */
export function shortLabel(value: string): string {
  const hash = value.lastIndexOf("#");
  if (hash >= 0 && hash < value.length - 1) {
    return value.slice(hash + 1);
  }
  const slash = value.lastIndexOf("/");
  if (slash >= 0 && slash < value.length - 1) {
    return value.slice(slash + 1);
  }
  return value;
}

/** `draft` を描けない理由(ADR-0044 決定5)。 */
export const DRAFT_NOT_PROJECTED =
  "**下書きは地図に描けません。** 検索できる場所にまだ載っていないため、" +
  "AI エージェントからも見えません。レビューに出す(`submit`)と載り、ここに描けるようになります。";

/**
 * その状態の版がストアにあるか。
 *
 * `draft` と `rejected` は射影されていない。**「描けない」と「空である」を
 * 区別するために使う。**
 */
export function isProjected(status: string): boolean {
  return status === "in-review" || status === "approved" || status === "superseded";
}
