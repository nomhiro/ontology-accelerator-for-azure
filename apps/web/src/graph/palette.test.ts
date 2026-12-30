/** 地図の色が、地の色の上で見分けられること(文字は 4.5:1、線と輪郭は 3:1)。 */

import { describe, expect, it } from "vitest";

import { DARK_MAP, LIGHT_MAP } from "./palette";

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = Number.parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [low, high] = [luminance(a), luminance(b)].sort((x, y) => x - y) as [number, number];
  return (high + 0.05) / (low + 0.05);
}

describe.each([
  ["明るい表示", LIGHT_MAP],
  ["暗い表示", DARK_MAP],
])("%s の地図の色", (_, palette) => {
  it("線と輪郭が、地の色から見分けられる", () => {
    for (const color of [palette.coast, palette.road, palette.focus]) {
      expect(contrast(color, palette.sea), color).toBeGreaterThanOrEqual(3);
    }
  });

  it("文字が読める(差分の色は、線の名前にも使う)", () => {
    for (const color of [palette.ink, palette.muted, ...Object.values(palette.change)]) {
      expect(contrast(color, palette.sea), color).toBeGreaterThanOrEqual(4.5);
    }
  });
});
