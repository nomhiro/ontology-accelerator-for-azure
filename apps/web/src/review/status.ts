/** 版の状態の、画面での呼び名。API の値も併記して、記録と突き合わせられるようにする。 */
const STATUS_LABELS: Record<string, string> = {
  draft: "下書き",
  "in-review": "レビュー中",
  approved: "承認済み",
  superseded: "旧版",
  rejected: "却下",
};

/** 知らない状態は、推測せずそのまま出す。 */
export function statusLabel(status: string): string {
  return STATUS_LABELS[status] ?? status;
}
