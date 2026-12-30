import { describe, expect, it } from "vitest";

import { type Place, nameFitsOn, namesToShow } from "./names";

const place = (id: string, x: number, weight: number): Place => ({ id, name: "注文明細", x, y: 0, radius: 20, weight, important: false });

describe("nameFitsOn", () => {
  it("短い線には名前を載せない", () => {
    expect(nameFitsOn("注文者", 60)).toBe(false);
    expect(nameFitsOn("注文者", 80)).toBe(true);
  });
});

describe("namesToShow", () => {
  const near = [place("a", 0, 1), place("b", 40, 5), place("c", 400, 1)];

  it("重なるときは、大事なほうの名前だけを出す", () => {
    expect([...namesToShow(near, 1)].sort()).toEqual(["b", "c"]);
  });

  it("拡大すると、隠れていた名前が出る", () => {
    expect(namesToShow(near, 2).size).toBe(3);
  });

  it("どれだけ引いても、いちばん大事な名前は残る", () => {
    expect([...namesToShow(near, 0.01)]).toEqual(["b"]);
  });

  it("ほかの円に掛かる名前は出さない。差分に載った物は出す", () => {
    const under = { ...place("u", 200, 2), y: 0 };
    const cover = { ...place("v", 200, 1), y: 35 };
    const first = place("z", 900, 9);
    expect(namesToShow([first, under, cover], 1).has("u")).toBe(false);
    expect(namesToShow([first, { ...under, important: true }, cover], 1).has("u")).toBe(true);
  });

  it("並び順が違っても、同じ物を選ぶ", () => {
    const same = [place("a", 0, 1), place("b", 10, 1)];
    expect(namesToShow([...same].reverse(), 1)).toEqual(namesToShow(same, 1));
  });
});
