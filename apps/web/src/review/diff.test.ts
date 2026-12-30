/**
 * 差分の提示(ADR-0044 決定1)。
 *
 * **このファイルでいちばん重要なのは
 * `test 計算していないことを「変更が無い」と同じ形にしない` である。**
 *
 * [ADR-0016](../../../../docs/adr/0016-semantic-diff.md) 決定5 が
 * わざわざ区別した「計算できなかった」を、画面が最後に潰さないことを固定する。
 */

import { describe, expect, it } from "vitest";

import { changesOf } from "./changes";
import {
  type DiffResponse,
  type DiffSummary,
  NOT_COMPUTED_STATUS,
  changesUnmeasured,
  presentDiff,
  reviewedDiff,
} from "./diff";

function summary(overrides: Partial<DiffSummary> = {}): DiffSummary {
  return {
    empty: false,
    triple_status: "exact",
    blank_node_count: 3,
    has_removed_terms: false,
    added_triple_count: 4,
    removed_triple_count: 0,
    truncated: false,
    added_terms: ["https://e.example/#A"],
    added_term_count: 1,
    removed_terms: [],
    removed_term_count: 0,
    deprecated_terms: [],
    deprecated_term_count: 0,
    modified_terms: [],
    modified_term_count: 0,
    ...overrides,
  };
}

describe("presentDiff", () => {
  it("計算していないことを「変更が無い」と同じ形にしない", () => {
    // **これが ADR-0044 決定1 の本体である。**
    //
    // 空白ノードが多すぎて差分を計算しなかったとき、API は件数を `null` に
    // する(`diff.py` の `is_empty` も `False` になる)。画面が
    // 「追加 0 / 削除 0」と出すと、**レビュアは「変更が無い」と読む**。
    const notComputed = presentDiff(
        summary({
          triple_status: NOT_COMPUTED_STATUS,
          blank_node_count: 1200,
          added_triple_count: null,
          removed_triple_count: null,
          modified_terms: null,
          modified_term_count: null,
          empty: false,
        }));
    const empty = presentDiff(summary({ empty: true }));

    expect(notComputed.kind).toBe("not-computed");
    expect(empty.kind).toBe("empty");
    // **同じ型に畳まれていない。**
    expect(notComputed.kind).not.toBe(empty.kind);
  });

  it("計算していないときは理由と件数を運ぶ", () => {
    const presentation = presentDiff(summary({ triple_status: NOT_COMPUTED_STATUS, blank_node_count: 1200 }));
    if (presentation.kind !== "not-computed") {
      throw new Error("not-computed を期待した");
    }
    expect(presentation.blankNodeCount).toBe(1200);
    expect(presentation.message).toContain("1200");
    // **「変更が無い」と読ませない文言が必ず入る。**
    expect(presentation.message).toContain("変更が無いという意味ではありません");
  });

  it("計算していないときは件数を見ない", () => {
    // `empty` が `true` で来ても(API の実装が変わっても)、
    // **状態を直接見ているので「変更なし」にはならない。**
    const presentation = presentDiff(summary({ triple_status: NOT_COMPUTED_STATUS, empty: true }));
    expect(presentation.kind).toBe("not-computed");
  });

  it("基準の版が無いことを「変更が無い」と混同しない", () => {
    // 最初の版は `diff` が `null` で返る。**0 件ではない。**
    expect(presentDiff(null).kind).toBe("no-base");
  });

  it("変更があれば中身を運ぶ", () => {
    const presentation = presentDiff(
        summary({
          removed_terms: ["https://e.example/#Gone"],
          removed_term_count: 1,
          added_terms: ["https://e.example/#New"],
          added_term_count: 1,
          deprecated_terms: ["https://e.example/#Old"],
          deprecated_term_count: 1,
          modified_terms: ["https://e.example/#Changed"],
          modified_term_count: 1,
          removed_triple_count: 2,
        }));
    if (presentation.kind !== "changed") {
      throw new Error("changed を期待した");
    }
    expect(presentation.removedTerms).toEqual(["https://e.example/#Gone"]);
    expect(presentation.deprecatedTerms).toEqual(["https://e.example/#Old"]);
    expect(presentation.modifiedTerms).toEqual(["https://e.example/#Changed"]);
    expect(presentation.removedTripleCount).toBe(2);
  });

  it("変更された用語の「測っていない」を 0 件にしない", () => {
    // **`modified_terms` は `null` になりうる**(`diff.py` の `summary()`)。
    // これを空配列に畳むと「変更された用語は無い」と読まれる。
    const presentation = presentDiff(summary({ modified_terms: null, modified_term_count: null }));
    if (presentation.kind !== "changed") {
      throw new Error("changed を期待した");
    }
    expect(presentation.modifiedTerms).toBeNull();
    expect(presentation.modifiedTermCount).toBeNull();
  });

  it("一覧が切られていることを運ぶ", () => {
    const presentation = presentDiff(summary({ truncated: true, added_terms: ["a"], added_term_count: 500 }));
    if (presentation.kind !== "changed") {
      throw new Error("changed を期待した");
    }
    // **件数と一覧が食い違うことを画面が知れる。**
    expect(presentation.truncated).toBe(true);
    expect(presentation.addedTerms).toHaveLength(1);
    expect(presentation.addedTermCount).toBe(500);
  });
});

describe("変更された用語を測っていないとき", () => {
  const skipped = summary({
    triple_status: NOT_COMPUTED_STATUS,
    modified_terms: null,
    modified_term_count: null,
    removed_terms: ["x:gone"],
    removed_term_count: 1,
    added_terms: ["x:new"],
    added_term_count: 1,
  });

  it("API が正確に返している、消えた用語と追加を捨てない", () => {
    // 捨てると、承認を押して断られるまで気づけない(ADR-0044 補記2)。
    const presentation = presentDiff(skipped);
    if (presentation.kind !== "not-computed") {
      throw new Error("not-computed を期待した");
    }
    expect(presentation.removedTerms).toEqual(["x:gone"]);
    expect(presentation.addedTerms).toEqual(["x:new"]);
    expect([...changesOf(presentation)]).toEqual([["x:new", "added"]]);
  });

  it("印の無い用語を「変わっていない」と言えないことが分かる", () => {
    expect(changesUnmeasured(presentDiff(skipped))).toBe(true);
    expect(changesUnmeasured(presentDiff(summary({ modified_terms: null })))).toBe(true);
    expect(changesUnmeasured(presentDiff(summary({})))).toBe(false);
  });
});

describe("reviewedDiff", () => {
  const live: DiffResponse = { base_version: "1.1.0", diff: summary({ removed_terms: ["x:later"], removed_term_count: 1 }), owners: [] };
  const recorded = JSON.stringify({ ...summary({ added_terms: ["x:new"], added_term_count: 1 }), base_version: "0.9.0" });

  it("レビュー中の版は、いま承認されている版と比べる", () => {
    expect(reviewedDiff("in-review", live, []).base).toBe("1.1.0");
  });

  it("旧版で、後から増えた用語を「消えた用語」と言わない", () => {
    const { base, presentation } = reviewedDiff("superseded", live, [{ action: "approved", diff: recorded }]);
    expect(base).toBe("0.9.0");
    expect(presentation).toMatchObject({ kind: "changed", removedTermCount: 0, addedTerms: ["x:new"] });
  });

  it("承認時の記録が無ければ、最初の版だと決めつけない", () => {
    for (const diff of [null, undefined, "{壊れた"]) {
      expect(reviewedDiff("approved", { base_version: null, diff: null, owners: [] }, [{ action: "approved", diff }])).toEqual({
        base: null,
        presentation: { kind: "no-record" },
      });
    }
  });
});
