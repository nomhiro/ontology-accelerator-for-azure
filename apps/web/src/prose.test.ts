import { describe, expect, it } from "vitest";

import { DRAFT_NOT_PROJECTED } from "./graph/model";
import { parseProse } from "./prose";
import { UNKNOWN_PRINCIPAL_NOTE } from "./review/approval";

describe("parseProse", () => {
  it("強調とコードを分ける", () => {
    expect(parseProse("前**強い**中`code`後")).toEqual([
      { kind: "text", text: "前" },
      { kind: "strong", text: "強い" },
      { kind: "text", text: "中" },
      { kind: "code", text: "code" },
      { kind: "text", text: "後" },
    ]);
  });

  it("閉じていない記号は、文字として残す", () => {
    expect(parseProse("a**b")).toEqual([{ kind: "text", text: "a**b" }]);
  });

  it("画面に出す文に、記号を残さない", () => {
    for (const source of [DRAFT_NOT_PROJECTED, UNKNOWN_PRINCIPAL_NOTE]) {
      const shown = parseProse(source).map((p) => p.text).join("");
      expect(shown).not.toMatch(/\*\*|`/u);
    }
  });
});
