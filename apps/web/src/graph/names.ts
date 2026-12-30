/**
 * 引いた図でも名前を読めるようにする(ADR-0044 補記2)。
 *
 * 文字は画面の上でいつも同じ大きさにし、**重ならない分だけ**を、大事な順に
 * 出す。拡大すると場所が離れ、出せる名前が増える。
 */

/** 画面の上での文字の大きさ(px)。 */
export const NAME_SIZE = 13;
/** 折り返す幅(px)。 */
export const NAME_WIDTH = 150;
/** 場所の縁と名前の間(px)。 */
export const NAME_GAP = 4;

const LINE = 1.25;
const MARGIN = 3;

export interface Place {
  readonly id: string;
  readonly name: string;
  /** 図の座標と、そこでの半径。 */
  readonly x: number;
  readonly y: number;
  readonly radius: number;
  /** 大きいほど先に名前を出す。 */
  readonly weight: number;
  /** ほかの場所の円に掛かっても出す(差分に載った物と、選んだ物の周り)。 */
  readonly important: boolean;
}

/** 文字の幅の見積もり。全角は 1 文字分、半角は 0.6 文字分。 */
export function nameWidth(name: string): number {
  let units = 0;
  for (const char of name) {
    units += /[\u0020-\u007e\uff61-\uff9f]/u.test(char) ? 0.6 : 1;
  }
  return units * NAME_SIZE;
}

/** 線の名前が、両端の円の間に収まるか。`gap` は画面の上での長さ。 */
export function nameFitsOn(name: string, gap: number): boolean {
  return nameWidth(name) + 36 <= gap;
}

/** この倍率で名前を出す場所。**同じ入力なら、いつも同じ物を選ぶ。** */
export function namesToShow(places: readonly Place[], zoom: number): ReadonlySet<string> {
  const order = [...places].sort((a, b) => b.weight - a.weight || (a.id < b.id ? -1 : 1));
  const taken: { l: number; r: number; t: number; b: number }[] = [];
  const shown = new Set<string>();
  for (const place of order) {
    const full = nameWidth(place.name);
    const half = Math.min(full, NAME_WIDTH) / 2 + MARGIN;
    const top = (place.y + place.radius) * zoom + NAME_GAP;
    const box = {
      l: place.x * zoom - half,
      r: place.x * zoom + half,
      t: top,
      b: top + Math.ceil(full / NAME_WIDTH) * NAME_SIZE * LINE + MARGIN,
    };
    // 円の下に隠れて途中までしか読めない名前は、出さないほうがよい。
    const covered =
      !place.important &&
      shown.size > 0 &&
      places.some((o) => {
        const [x, y, r] = [o.x * zoom, o.y * zoom, o.radius * zoom * 0.7];
        return o.id !== place.id && x + r > box.l && x - r < box.r && y + r > box.t && y - r < box.b;
      });
    if (!covered && taken.every((o) => box.r <= o.l || box.l >= o.r || box.b <= o.t || box.t >= o.b)) {
      taken.push(box);
      shown.add(place.id);
    }
  }
  return shown;
}
