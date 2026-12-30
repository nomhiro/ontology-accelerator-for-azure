/**
 * 描けるかどうかの判断と、IRI の短い名前(ADR-0044 決定5)。
 */

import { describe, expect, it } from "vitest";

import { DRAFT_NOT_PROJECTED, isProjected, shortLabel } from "./model";

describe("shortLabel", () => {
  it("# の後ろを使う", () => {
    expect(shortLabel("https://e.example/x#Product")).toBe("Product");
  });

  it("# が無ければ / の後ろを使う", () => {
    expect(shortLabel("https://e.example/x/Product")).toBe("Product");
  });

  it("# が末尾なら / の後ろに落ちる", () => {
    // 最初はここで「全体を返す」と書いていたが、**実装のほうが正しかった**。
    // `x#` のほうが短くて読める — ラベルの目的に合っている。
    expect(shortLabel("https://e.example/x#")).toBe("x#");
  });

  it("区切りが無ければ全体を返す", () => {
    // **例外を投げない。** 1 つのノードのせいでグラフが描けなくなるほうが悪い。
    expect(shortLabel("https://e.example/")).toBe("https://e.example/");
    expect(shortLabel("plain")).toBe("plain");
    expect(shortLabel("")).toBe("");
  });
});

describe("isProjected", () => {
  it("draft と rejected は射影されていない", () => {
    // **ADR-0010 決定1。** draft は Fuseki に現れない = エージェントから
    // 見えない。**空のグラフを出すのではなく、描けない理由を出す。**
    expect(isProjected("draft")).toBe(false);
    expect(isProjected("rejected")).toBe(false);
  });

  it("in-review 以降は射影されている", () => {
    expect(isProjected("in-review")).toBe(true);
    expect(isProjected("approved")).toBe(true);
    expect(isProjected("superseded")).toBe(true);
  });

  it("draft の説明に「エージェントからも見えない」が入る", () => {
    // 単に「描けません」では、設計上そうなっていることが伝わらない。
    expect(DRAFT_NOT_PROJECTED).toContain("エージェント");
    expect(DRAFT_NOT_PROJECTED).toContain("submit");
  });
});
