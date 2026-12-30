/**
 * 差分の提示を決める(ADR-0044 決定1)。
 *
 * # なぜ純粋関数なのか
 *
 * **見た目は検証できないが、判断は検証できる。** ブラウザを持たないので
 * 描画結果は確かめられない。しかし「API が何と言ったときに何を見せるか」は
 * 純粋関数にできる(ADR-0044 決定6)。
 *
 * # なぜこれが最も重要な判断なのか
 *
 * [ADR-0016](../../../../docs/adr/0016-semantic-diff.md) 決定5 は、空白ノードが
 * 多すぎたら差分を**計算せず**「計算できなかった」と返すと決めた(rdflib の
 * 正規化は空白ノード 1,000 個で 42 秒かかる)。
 *
 * 画面が「追加 0 / 削除 0」と出したら、**レビュアは「変更が無い」と読む**。
 * 実際には「測っていない」である。**承認の判断が逆になる。**
 *
 * API がここまで丁寧に区別してきたものを、画面が最後に潰してはいけない。
 */

/** 差分の要約(`GET /namespaces/{ns}/versions/{v}/diff` の `diff`)。 */
export interface DiffSummary {
  empty: boolean;
  /** `"exact"` か `"skipped-too-many-blank-nodes"`。 */
  triple_status: string;
  blank_node_count: number;
  has_removed_terms: boolean;
  /** **計算できなかったときは `null`。** 0 ではない。 */
  added_triple_count: number | null;
  removed_triple_count: number | null;
  /** 用語の一覧を `SUMMARY_MAX_TERMS` で切ったか。 */
  truncated: boolean;
  added_terms: string[];
  added_term_count: number;
  removed_terms: string[];
  removed_term_count: number;
  deprecated_terms: string[];
  deprecated_term_count: number;
  /** **計算できなかったときは `null`。** 空配列ではない。 */
  modified_terms: string[] | null;
  modified_term_count: number | null;
}

/** `GET .../diff` の応答。 */
export interface DiffResponse {
  /** 比べた相手。**直前の版ではなく、いま承認されている版である。** */
  base_version: string | null;
  /** **基準の版が無ければ `null`**(最初の版)。 */
  diff: DiffSummary | null;
  owners: unknown[];
}

/** 差分が計算されなかった理由。 */
export const NOT_COMPUTED_STATUS = "skipped-too-many-blank-nodes";

/**
 * 用語の増減。**トリプル単位の比較をやめたときも、API は正確に返す**
 * (ADR-0016 決定5)。
 */
export interface TermDiff {
  /** **最も目立たせるもの**(ADR-0044 決定4)。承認を止める。 */
  readonly removedTerms: readonly string[];
  readonly removedTermCount: number;
  readonly addedTerms: readonly string[];
  readonly addedTermCount: number;
  readonly deprecatedTerms: readonly string[];
  readonly deprecatedTermCount: number;
  /** 一覧が切られているか。切られていたら件数のほうを信じる。 */
  readonly truncated: boolean;
}

/**
 * 画面に出す差分の状態。
 *
 * **`empty` と `notComputed` を別の値にしているのがこのモジュールの要点で
 * ある。** 同じ型に畳むと、コンポーネントの三項演算子で区別が消える。
 */
export type DiffPresentation =
  | {
      /** 比べる相手(承認済みの版)が無い。 */
      readonly kind: "no-base";
    }
  | {
      /** 承認したときの差分が記録に無い。 */
      readonly kind: "no-record";
    }
  | (TermDiff & {
      /** **変更された用語を測っていない。** 空の差分ではない。 */
      readonly kind: "not-computed";
      readonly blankNodeCount: number;
      readonly message: string;
    })
  | {
      /** 計算した結果、変更が無かった。 */
      readonly kind: "empty";
    }
  | (TermDiff & {
      /** 計算できて、変更があった。 */
      readonly kind: "changed";
      /** **`null` は「測っていない」。** 空配列(0 件)と区別する。 */
      readonly modifiedTerms: readonly string[] | null;
      readonly modifiedTermCount: number | null;
      readonly addedTripleCount: number | null;
      readonly removedTripleCount: number | null;
    });

/**
 * API の応答から画面の状態を決める。
 *
 * **判定の順序に理由がある。**
 *
 * 1. `diff` が `null` なら基準が無い。**変更が無いのではない**
 * 2. `triple_status` が計算していないことを示すなら、そう言う。
 *    **このとき件数は見ない** — `added_triple_count` は `null` であり、
 *    `empty` も `false` になる(`diff.py` の `is_empty` が
 *    「`None` なら `False`」にしてある)が、**そこに頼らない**。
 *    状態を直接見る
 * 3. `empty` なら「変更なし」と明記する
 * 4. それ以外は変更の中身を出す
 */
export function presentDiff(diff: DiffSummary | null): DiffPresentation {
  if (diff === null) {
    return { kind: "no-base" };
  }
  const terms: TermDiff = {
    removedTerms: diff.removed_terms,
    removedTermCount: diff.removed_term_count,
    addedTerms: diff.added_terms,
    addedTermCount: diff.added_term_count,
    deprecatedTerms: diff.deprecated_terms,
    deprecatedTermCount: diff.deprecated_term_count,
    truncated: diff.truncated,
  };
  if (diff.triple_status === NOT_COMPUTED_STATUS) {
    return {
      ...terms,
      kind: "not-computed",
      blankNodeCount: diff.blank_node_count,
      message:
        `空白ノードが ${diff.blank_node_count} 個あるため、定義が変わった用語を調べていません。` +
        "**変更が無いという意味ではありません。** 必要なら版の内容を直接比べてください。" +
        "消えた用語・追加・廃止は、下のとおり調べてあります。",
    };
  }
  if (diff.empty) {
    return { kind: "empty" };
  }
  return {
    ...terms,
    kind: "changed",
    modifiedTerms: diff.modified_terms,
    modifiedTermCount: diff.modified_term_count,
    addedTripleCount: diff.added_triple_count,
    removedTripleCount: diff.removed_triple_count,
  };
}

/** 画面に出す差分と、何と比べたか。 */
export interface ReviewedDiff {
  /** 比べた相手の版。分からなければ `null`。 */
  readonly base: string | null;
  readonly presentation: DiffPresentation;
}

/**
 * どの差分を見せるかを決める。
 *
 * **承認された版には、承認したときの差分を出す。** `/diff` の基準は「いま
 * 承認されている版」なので、承認された版をそれと比べると、現行版では相手が
 * 無くなり(2 番目以降の版まで「最初の版」に見える)、旧版では向きが逆になる
 * (後から増えた用語が「消えた用語」に出る)。
 */
export function reviewedDiff(
  status: string,
  response: DiffResponse,
  decisions: readonly { readonly action: string; readonly diff?: string | null }[],
): ReviewedDiff {
  if (status !== "approved" && status !== "superseded") {
    return { base: response.base_version, presentation: presentDiff(response.diff) };
  }
  const recorded = decisions.find((d) => d.action === "approved")?.diff;
  try {
    const summary = JSON.parse(recorded ?? "null") as (DiffSummary & { base_version: string }) | null;
    if (summary !== null) {
      return { base: summary.base_version, presentation: presentDiff(summary) };
    }
  } catch {
    // 読めない記録は、無い記録と同じに扱う。**推測で差分を作らない。**
  }
  return { base: null, presentation: { kind: "no-record" } };
}

/** 定義が変わった用語を調べていないか。印の無い用語が「変わっていない」とは言えない。 */
export function changesUnmeasured(diff: DiffPresentation): boolean {
  return diff.kind === "not-computed" || (diff.kind === "changed" && diff.modifiedTerms === null);
}
