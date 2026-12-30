/**
 * 画面の見た目の決めごと(ADR-0044 補記2)。
 *
 * **Fluent UI のテーマとして渡す。** 部品を 1 つずつ CSS で上書きすると、
 * 部品が増えるたびに見た目がずれる。
 *
 * 地図の色は `graph/palette.ts` にある。
 */

import { type BrandVariants, type Theme, createDarkTheme, createLightTheme } from "@fluentui/react-components";
import { useSyncExternalStore } from "react";

const BRAND: BrandVariants = {
  10: "#020812",
  20: "#071a33",
  30: "#082a56",
  40: "#083671",
  50: "#07438d",
  60: "#0650a9",
  70: "#0757b8",
  80: "#0a5bc4",
  90: "#2f73d3",
  100: "#4a88de",
  110: "#669de8",
  120: "#82b2f1",
  130: "#9dc5f7",
  140: "#b8d6fb",
  150: "#d3e6fd",
  160: "#edf5fe",
};

const SHAPE: Partial<Theme> = {
  fontFamilyBase: '"Noto Sans JP", "Hiragino Sans", "Yu Gothic UI", "Segoe UI", system-ui, sans-serif',
  borderRadiusMedium: "12px",
  borderRadiusLarge: "16px",
  borderRadiusXLarge: "26px",
  lineHeightBase300: "1.7",
  lineHeightBase200: "1.6",
};

export const lightTheme: Theme = {
  ...createLightTheme(BRAND),
  ...SHAPE,
  colorNeutralForeground1: "#12212e",
  colorNeutralForeground2: "#384b5a",
  colorNeutralForeground3: "#546673",
};

export const darkTheme: Theme = {
  ...createDarkTheme(BRAND),
  ...SHAPE,
  colorBrandBackground: BRAND[80],
  colorBrandForeground1: BRAND[120],
  colorBrandForegroundLink: BRAND[120],
  colorNeutralForeground1: "#e9f0f5",
  colorNeutralForeground2: "#bccad5",
  colorNeutralForeground3: "#93a6b4",
  colorNeutralBackground1: "#182733",
  colorNeutralBackground2: "#1d2f3c",
  colorNeutralBackground3: "#22384a",
  colorNeutralStroke1: "#405768",
  colorNeutralStroke2: "#2c4252",
  colorNeutralStrokeAccessible: "#8a9dac",
};

const DARK_QUERY = "(prefers-color-scheme: dark)";

/** OS の設定に合わせる。 */
export function usePrefersDark(): boolean {
  return useSyncExternalStore(
    (notify) => {
      const query = globalThis.matchMedia(DARK_QUERY);
      query.addEventListener("change", notify);
      return () => query.removeEventListener("change", notify);
    },
    () => globalThis.matchMedia(DARK_QUERY).matches,
  );
}
