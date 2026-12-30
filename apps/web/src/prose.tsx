/**
 * 判断の側が返す文の `**強調**` と `` `コード` `` を、画面の書式に変える。
 *
 * 文は純粋関数(`approval.ts` など)が作り、テストで固定してある。
 * そのまま出すと**記号が画面に並ぶ**(実際に並んでいた)。HTML は通さない。
 */

import { Fragment } from "react";

export type ProsePart = { readonly kind: "text" | "strong" | "code"; readonly text: string };

export function parseProse(source: string): readonly ProsePart[] {
  return source
    .split(/(\*\*.+?\*\*|`[^`]+`)/u)
    .filter((piece) => piece !== "")
    .map((piece) => {
      if (piece.length > 4 && piece.startsWith("**") && piece.endsWith("**")) {
        return { kind: "strong", text: piece.slice(2, -2) };
      }
      if (piece.length > 2 && piece.startsWith("`") && piece.endsWith("`")) {
        return { kind: "code", text: piece.slice(1, -1) };
      }
      return { kind: "text", text: piece };
    });
}

export function Prose({ children }: { readonly children: string }) {
  return (
    <>
      {parseProse(children).map((part, index) =>
        part.kind === "strong" ? (
          <strong key={index}>{part.text}</strong>
        ) : part.kind === "code" ? (
          <code key={index}>{part.text}</code>
        ) : (
          <Fragment key={index}>{part.text}</Fragment>
        ),
      )}
    </>
  );
}
