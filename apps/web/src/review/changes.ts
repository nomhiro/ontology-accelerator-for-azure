/** 差分に載った用語を、地図と一覧で同じ印にするための対応表(ADR-0044 補記2)。 */

import type { TermChange } from "../graph/ontology-map";
import type { DiffPresentation } from "./diff";

export const CHANGE_LABELS: Record<TermChange, string> = {
  added: "追加",
  modified: "変更",
  deprecated: "廃止",
};

/** 地図の名前の頭に付ける印。**色だけで区別しない。** */
export const CHANGE_MARKS: Record<TermChange, string> = {
  added: "＋",
  modified: "～",
  deprecated: "×",
};

/** この版で消えた用語に付ける印。差分の印と同じ場所で決める。 */
export const REMOVED_MARK = "－";

/**
 * 用語ごとの扱い。1 つの用語が「変更」と「廃止」の両方に載るときは、廃止にする
 * (承認の判断に、より効くため)。
 *
 * **消えた用語は入れない。** この版の用語ではない。
 */
export function changesOf(diff: DiffPresentation | null): ReadonlyMap<string, TermChange> {
  const changes = new Map<string, TermChange>();
  if (diff === null || (diff.kind !== "changed" && diff.kind !== "not-computed")) {
    return changes;
  }
  for (const id of (diff.kind === "changed" ? diff.modifiedTerms : null) ?? []) {
    changes.set(id, "modified");
  }
  for (const id of diff.addedTerms) {
    changes.set(id, "added");
  }
  for (const id of diff.deprecatedTerms) {
    changes.set(id, "deprecated");
  }
  return changes;
}
