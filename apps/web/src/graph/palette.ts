/**
 * 地図の色(ADR-0044 補記2)。
 *
 * テーマと別に持つのは、cytoscape が canvas に描くためである。
 * **canvas は CSS 変数(`tokens.*`)を読めない** — 渡すと黙って既定の灰色に
 * なる(実際にそうなっていた)。
 */

import type { TermChange } from "./ontology-map";

/** 地図の色。文字と線が地の色に対して読める組にしてある。 */
export interface MapPalette {
  readonly sea: string;
  readonly land: string;
  readonly coast: string;
  readonly road: string;
  readonly ink: string;
  readonly muted: string;
  readonly focus: string;
  readonly concept: string;
  readonly change: Record<TermChange, string>;
}

export const LIGHT_MAP: MapPalette = {
  sea: "#cfe0ec",
  land: "#ffffff",
  coast: "#5b788e",
  road: "#4f6c82",
  ink: "#12212e",
  muted: "#4a5c69",
  focus: "#0a5bc4",
  concept: "#e7f0f6",
  change: { added: "#1c6b45", modified: "#8f4a00", deprecated: "#a4291c" },
};

export const DARK_MAP: MapPalette = {
  sea: "#0a1722",
  land: "#1b2e3c",
  coast: "#5b788e",
  road: "#5f7f98",
  ink: "#e9f0f5",
  muted: "#a3b5c2",
  focus: "#82b2f1",
  concept: "#142737",
  change: { added: "#6cc294", modified: "#eeaa5a", deprecated: "#f2a194" },
};
