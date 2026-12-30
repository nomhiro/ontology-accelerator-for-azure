import { describe, expect, it } from "vitest";

import { changesOf } from "./changes";
import type { DiffPresentation } from "./diff";
import { statusLabel } from "./status";

const CHANGED: Extract<DiffPresentation, { kind: "changed" }> = {
  kind: "changed",
  removedTerms: ["x:gone"],
  removedTermCount: 1,
  addedTerms: ["x:new"],
  addedTermCount: 1,
  deprecatedTerms: ["x:old"],
  deprecatedTermCount: 1,
  modifiedTerms: ["x:old", "x:changed"],
  modifiedTermCount: 2,
  addedTripleCount: 1,
  removedTripleCount: 1,
  truncated: false,
};

describe("changesOf", () => {
  it("廃止を、変更より優先する。消えた用語は地図に無いので入れない", () => {
    expect([...changesOf(CHANGED)].sort()).toEqual([
      ["x:changed", "modified"],
      ["x:new", "added"],
      ["x:old", "deprecated"],
    ]);
  });

  it("差分の一部を測っていない版でも、追加と廃止には印を付ける", () => {
    const { modifiedTerms: _m, modifiedTermCount: _c, addedTripleCount: _a, removedTripleCount: _r, ...terms } = CHANGED;
    const partial: DiffPresentation = { ...terms, kind: "not-computed", blankNodeCount: 400, message: "" };
    expect([...changesOf(partial)].sort()).toEqual([
      ["x:new", "added"],
      ["x:old", "deprecated"],
    ]);
  });

  it("測っていない変更を「変更なし」と混ぜず、残りだけを返す", () => {
    expect(changesOf({ ...CHANGED, modifiedTerms: null, modifiedTermCount: null }).get("x:old")).toBe("deprecated");
    expect(changesOf({ kind: "empty" }).size).toBe(0);
    expect(changesOf(null).size).toBe(0);
  });
});

describe("statusLabel", () => {
  it("知らない状態を推測しない", () => {
    expect(statusLabel("in-review")).toBe("レビュー中");
    expect(statusLabel("brand-new-status")).toBe("brand-new-status");
  });
});
