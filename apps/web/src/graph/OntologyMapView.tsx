/**
 * オントロジーの地図を描く(ADR-0044 決定5・補記2)。
 *
 * **判断はここに書かない。** 何を場所にし、何を線にし、何を言うかは
 * `ontology-map.ts` が決める。
 *
 * canvas の中はキーボードでもスクリーンリーダーでも辿れない。同じ用語は
 * すべて横の「この版の用語」の一覧から選べる。
 */

import cytoscape from "cytoscape";
import { useEffect, useRef } from "react";

import { CHANGE_MARKS, REMOVED_MARK } from "../review/changes";
import type { MapPalette } from "./palette";
import { NAME_GAP, NAME_SIZE, NAME_WIDTH, type Place, nameFitsOn, namesToShow } from "./names";
import type { OntologyMap, Term, TermChange } from "./ontology-map";

export interface OntologyMapViewProps {
  readonly map: OntologyMap;
  readonly changes: ReadonlyMap<string, TermChange>;
  readonly palette: MapPalette;
  /** 寄って目立たせる用語(`focusOf` が決める)。空なら何も選んでいない。 */
  readonly focus: readonly string[];
  readonly onSelect: (id: string | null) => void;
  /** 図の上に浮く部品が隠す幅。この外側に全体を収める。 */
  readonly insets: Insets;
  /** 拡大・縮小・全体のボタンから呼ぶ口を渡す。 */
  readonly controls: (controls: MapControls | null) => void;
}

export interface Insets {
  readonly top: number;
  readonly right: number;
  readonly bottom: number;
  readonly left: number;
}

export interface MapControls {
  readonly zoomBy: (factor: number) => void;
  readonly fit: () => void;
}

const MAX_FIT_ZOOM = 1.5;
/** 用語を選んだとき、名前が読める倍率。 */
const READING_ZOOM = 1.1;

function reducedMotion(): boolean {
  return globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function OntologyMapView({ map, changes, palette, focus, onSelect, insets, controls }: OntologyMapViewProps) {
  const container = useRef<HTMLDivElement>(null);
  const instance = useRef<cytoscape.Core | null>(null);
  const names = useRef<() => void>(() => undefined);
  const refit = useRef<() => void>(() => undefined);
  const latest = useRef({ insets, onSelect, controls });
  latest.current = { insets, onSelect, controls };

  useEffect(() => {
    const element = container.current;
    if (!element) {
      return;
    }
    const degree = new Map<string, number>();
    for (const edge of map.edges) {
      degree.set(edge.source, (degree.get(edge.source) ?? 0) + 1);
      degree.set(edge.target, (degree.get(edge.target) ?? 0) + 1);
    }
    // 差分は色だけでなく、名前の頭の印でも分かるようにする。
    const nameOf = (label: string, id: string | null) => {
      const change = id === null ? undefined : changes.get(id);
      return change === undefined ? label : `${CHANGE_MARKS[change]} ${label}`;
    };
    const placeName = (node: Term) => (node.kind === "removed" ? `${REMOVED_MARK} ${node.label}` : nameOf(node.label, node.id));
    const cy = cytoscape({
      container: element,
      elements: [
        // **初めの位置を決めておく。** 乱数で始めると、開くたびに違う地図になる。
        ...map.nodes.map((node, i) => {
          const angle = i * 2.399963;
          const radius = 60 * Math.sqrt(i);
          return {
            data: { id: node.id, label: placeName(node), size: 34 + 7 * Math.sqrt(degree.get(node.id) ?? 0) * 2 },
            position: { x: Math.cos(angle) * radius, y: Math.sin(angle) * radius },
            classes: [node.kind, changes.get(node.id) ?? "", node.deprecated ? "retired" : ""].join(" "),
          };
        }),
        ...map.edges.map((edge) => ({
          data: { id: edge.id, source: edge.source, target: edge.target, label: nameOf(edge.label, edge.termId), termId: edge.termId },
          classes: (edge.termId !== null && changes.get(edge.termId)) || "",
        })),
      ],
      style: styles(palette),
      layout: {
        name: "cose",
        animate: false,
        randomize: false,
        nodeRepulsion: () => 26_000,
        idealEdgeLength: () => 110,
        nodeOverlap: 24,
        componentSpacing: 70,
        gravity: 0.35,
        numIter: 1400,
        fit: false,
      } as cytoscape.CoseLayoutOptions,
      minZoom: 0.08,
      maxZoom: 4,
      boxSelectionEnabled: false,
    });
    instance.current = cy;

    const fit = (animate: boolean) => {
      const box = cy.nodes().boundingBox({ includeLabels: false });
      if (box.w === 0 && box.h === 0) {
        return;
      }
      const i = latest.current.insets;
      const w = Math.max(60, cy.width() - i.left - i.right);
      const h = Math.max(60, cy.height() - i.top - i.bottom);
      const zoom = Math.min(w / Math.max(box.w, 1), h / Math.max(box.h, 1), MAX_FIT_ZOOM);
      const view = {
        zoom,
        pan: {
          x: i.left + w / 2 - ((box.x1 + box.x2) / 2) * zoom,
          y: i.top + h / 2 - ((box.y1 + box.y2) / 2) * zoom,
        },
      };
      if (animate && !reducedMotion()) {
        cy.stop();
        cy.animate({ ...view, duration: 320, easing: "ease-out-cubic" });
      } else {
        cy.viewport(view);
      }
    };
    // 文字は画面の上で同じ大きさに保ち、重ならない分だけ出す。
    const places = map.nodes.map((node): Place => {
      const element = cy.getElementById(node.id);
      const at = element.position();
      const weight = (changes.has(node.id) ? 1000 : 0) + (degree.get(node.id) ?? 0);
      return { id: node.id, name: placeName(node), x: at.x, y: at.y, radius: element.width() / 2, weight, important: changes.has(node.id) };
    });
    const placeNames = () => {
      const zoom = cy.zoom();
      const near = cy.nodes(".near");
      const shown = namesToShow(
        near.empty() ? places : places.map((p) => (cy.getElementById(p.id).hasClass("near") ? { ...p, weight: p.weight + 10_000, important: true } : p)),
        zoom,
      );
      cy.batch(() => {
        cy.nodes().forEach((node) => {
          node.style({
            "font-size": NAME_SIZE / zoom,
            "text-margin-y": NAME_GAP / zoom,
            "text-max-width": `${NAME_WIDTH / zoom}px`,
            "text-outline-width": 3 / zoom,
            "text-opacity": shown.has(node.id()) ? 1 : 0,
          });
        });
        cy.edges().forEach((edge) => {
          const a = edge.source().position();
          const b = edge.target().position();
          const gap = Math.hypot(a.x - b.x, a.y - b.y) - (edge.source().width() + edge.target().width()) / 2;
          edge.style({
            "font-size": (NAME_SIZE - 1) / zoom,
            "text-outline-width": 3 / zoom,
            "text-opacity": nameFitsOn(edge.data("label") as string, gap * zoom) ? 1 : 0,
          });
        });
      });
    };
    let frame = 0;
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(placeNames);
    };
    names.current = schedule;
    cy.on("zoom", schedule);
    fit(false);
    placeNames();

    cy.on("tap", (event) => {
      const target = event.target as cytoscape.Core | cytoscape.SingularElementArgument;
      if (target === cy) {
        latest.current.onSelect(null);
        return;
      }
      const element = target as cytoscape.SingularElementArgument;
      const id = element.isNode() ? element.id() : (element.data("termId") as string | null);
      if (id !== null) {
        latest.current.onSelect(id);
      }
    });

    refit.current = () => fit(false);
    latest.current.controls({
      zoomBy: (factor) => {
        const i = latest.current.insets;
        cy.zoom({
          level: cy.zoom() * factor,
          renderedPosition: {
            x: (i.left + cy.width() - i.right) / 2,
            y: (i.top + cy.height() - i.bottom) / 2,
          },
        });
      },
      fit: () => fit(true),
    });

    let width = cy.width();
    const observer = new ResizeObserver(() => {
      cy.resize();
      // 窓の幅が変わるとカードの置き方も変わるので、収め直す。
      if (Math.abs(cy.width() - width) > 1) {
        width = cy.width();
        fit(false);
      }
    });
    observer.observe(element);

    const report = latest.current.controls;
    return () => {
      cancelAnimationFrame(frame);
      names.current = () => undefined;
      refit.current = () => undefined;
      observer.disconnect();
      report(null);
      instance.current = null;
      // **必ず破棄する。** 残すと再描画のたびにインスタンスが積む。
      cy.destroy();
    };
  }, [map, changes, palette]);

  // 隠れる幅が変わったら収め直す。凡例の高さは、図を描いたあとで決まる。
  useEffect(() => refit.current(), [insets]);

  // 選んだ用語へ寄り、つながらない物を薄くする。
  useEffect(() => {
    const cy = instance.current;
    if (!cy) {
      return;
    }
    cy.elements().removeClass("focus near far");
    names.current();
    const own = cy.elements().filter((e) => focus.includes(e.id()) || focus.includes(e.data("termId") as string));
    if (own.empty()) {
      return;
    }
    const near = own.union(own.connectedNodes()).union(own.nodes().closedNeighborhood());
    cy.elements().not(near).addClass("far");
    near.addClass("near");
    own.addClass("focus");

    const box = own.renderedBoundingBox({ includeLabels: false });
    const x = (box.x1 + box.x2) / 2;
    const y = (box.y1 + box.y2) / 2;
    const i = latest.current.insets;
    const visible =
      x > i.left && x < cy.width() - i.right && y > i.top && y < cy.height() - i.bottom && cy.zoom() >= READING_ZOOM * 0.7;
    // 見えている物を選んで図が動くと、どこを見ていたか分からなくなる。
    if (visible) {
      return;
    }
    const zoom = Math.max(cy.zoom(), READING_ZOOM);
    const model = own.boundingBox({ includeLabels: false });
    const pan = {
      x: (i.left + cy.width() - i.right) / 2 - ((model.x1 + model.x2) / 2) * zoom,
      y: (i.top + cy.height() - i.bottom) / 2 - ((model.y1 + model.y2) / 2) * zoom,
    };
    if (reducedMotion()) {
      cy.viewport({ zoom, pan });
    } else {
      cy.stop();
      cy.animate({ zoom, pan, duration: 320, easing: "ease-out-cubic" });
    }
  }, [focus, map, changes, palette]);

  return <div ref={container} aria-hidden="true" style={{ position: "absolute", inset: 0 }} />;
}

function styles(c: MapPalette): cytoscape.StylesheetJson {
  const change = (name: TermChange): cytoscape.StylesheetJson => [
    {
      selector: `node.${name}`,
      style: { "border-color": c.change[name], "border-width": 4, "underlay-color": c.change[name], "underlay-opacity": 0.2, "underlay-padding": 9, "underlay-shape": "ellipse" },
    },
    {
      selector: `edge.${name}`,
      style: { "line-color": c.change[name], "target-arrow-color": c.change[name], color: c.change[name], width: 3 },
    },
  ];
  return [
    {
      selector: "node",
      style: {
        label: "data(label)",
        width: "data(size)",
        height: "data(size)",
        "background-color": c.land,
        "border-color": c.coast,
        "border-width": 1.5,
        color: c.ink,
        "font-family": '"Noto Sans JP", "Hiragino Sans", "Yu Gothic UI", sans-serif',
        "font-weight": 700,
        "text-valign": "bottom",
        "text-wrap": "wrap",
        "text-outline-color": c.sea,
      },
    },
    // 種類は形で分ける。色は差分のために空けておく。
    { selector: "node.concept", style: { shape: "round-rectangle", "background-color": c.concept, "font-weight": 400 } },
    { selector: "node.scheme", style: { shape: "round-rectangle", "border-style": "double", "border-width": 5 } },
    { selector: "node.individual", style: { shape: "diamond", "font-weight": 400 } },
    { selector: "node.external", style: { "border-style": "dotted", "background-opacity": 0.5, color: c.muted, "font-weight": 400 } },
    { selector: "node.removed", style: { "border-style": "dashed", "border-width": 3, "border-color": c.change.deprecated, "background-opacity": 0.5 } },
    {
      selector: "edge",
      style: {
        label: "data(label)",
        width: 1.6,
        "line-color": c.road,
        "target-arrow-shape": "triangle",
        "target-arrow-color": c.road,
        "arrow-scale": 0.9,
        "curve-style": "bezier",
        color: c.muted,
        "font-family": '"Noto Sans JP", "Hiragino Sans", "Yu Gothic UI", sans-serif',
        "text-outline-color": c.sea,
      },
    },
    ...change("added"),
    ...change("modified"),
    ...change("deprecated"),
    { selector: "node.retired", style: { "border-style": "dashed" } },
    { selector: ".far", style: { opacity: 0.28 } },
    { selector: "node.far.added, node.far.modified, node.far.deprecated", style: { "underlay-opacity": 0.06 } },
    { selector: "node.focus", style: { "border-color": c.focus, "border-width": 5 } },
    { selector: "edge.focus", style: { "line-color": c.focus, "target-arrow-color": c.focus, color: c.focus, width: 4 } },
    { selector: "node:active, edge:active", style: { "overlay-opacity": 0.06 } },
  ];
}
