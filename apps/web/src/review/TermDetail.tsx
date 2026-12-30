/** 選んだ用語の中身と、つながり。図の点と同じ物を、文字で読めるようにする。 */

import { Badge, Body1, Button, Caption1, Subtitle2, makeStyles, tokens, typographyStyles } from "@fluentui/react-components";
import { useEffect, useRef } from "react";

import { KIND_LABELS, type OntologyMap, type Term, type TermChange, type TermRef } from "../graph/ontology-map";
import { CHANGE_LABELS } from "./changes";

const useStyles = makeStyles({
  stack: { display: "flex", flexDirection: "column", rowGap: tokens.spacingVerticalL },
  row: { display: "flex", flexWrap: "wrap", gap: tokens.spacingHorizontalS, alignItems: "center" },
  iri: { color: tokens.colorNeutralForeground3, overflowWrap: "anywhere", fontFamily: tokens.fontFamilyMonospace },
  list: { listStyleType: "none", margin: 0, padding: 0 },
  link: { width: "100%", justifyContent: "flex-start", textAlign: "left", paddingLeft: tokens.spacingHorizontalS, fontWeight: tokens.fontWeightRegular },
  back: { marginLeft: "-12px" },
  change: { display: "inline-flex", alignItems: "center", columnGap: "6px" },
  mark: { width: "12px", height: "12px", borderRadius: "50%", flexShrink: 0 },
  item: { padding: `${tokens.spacingVerticalXS} ${tokens.spacingHorizontalS}` },
  title: { ...typographyStyles.title2, outlineStyle: "none" },
  muted: { color: tokens.colorNeutralForeground3 },
});

export interface TermDetailProps {
  readonly term: Term;
  readonly change: TermChange | undefined;
  /** 定義が変わった用語を調べていない版。印が無くても「変わっていない」とは言えない。 */
  readonly unmeasured: boolean;
  readonly map: OntologyMap;
  /** 図の輪と同じ色。 */
  readonly changeColors: Record<TermChange, string>;
  readonly onSelect: (id: string) => void;
  readonly onBack: () => void;
}

export function TermDetail({ term, change, unmeasured, map, changeColors, onSelect, onBack }: TermDetailProps) {
  const styles = useStyles();
  const heading = useRef<HTMLHeadingElement>(null);
  const nameOf = (id: string) => map.nodes.find((n) => n.id === id)?.label ?? id;
  const edges = map.edges.filter((e) => e.source === term.id || e.target === term.id || e.termId === term.id);

  const isProperty = term.kind === "relation" || term.kind === "attribute";

  // 中身が入れ替わったことを、キーボードと読み上げの利用者にも伝える。
  useEffect(() => {
    heading.current?.focus();
  }, [term.id]);

  return (
    <div className={styles.stack}>
      <div>
        <Button className={styles.back} appearance="subtle" shape="circular" onClick={onBack}>
          レビューに戻る
        </Button>
      </div>
      <div className={styles.row}>
        <Badge appearance="tint" color="informative" size="large">
          {KIND_LABELS[term.kind]}
        </Badge>
        {change !== undefined && (
          <span className={styles.change}>
            <span className={styles.mark} style={{ backgroundColor: changeColors[change] }} aria-hidden="true" />
            <strong>この版で{CHANGE_LABELS[change]}</strong>
          </span>
        )}
        {term.deprecated && change !== "deprecated" && (
          <Badge appearance="outline" color="danger" size="large">
            廃止済み
          </Badge>
        )}
      </div>
      <div>
        <h2 ref={heading} tabIndex={-1} className={styles.title}>
          {term.label}
        </h2>
        <Caption1 as="p" block className={styles.iri}>
          {term.id}
        </Caption1>
      </div>
      {term.comment !== null && <Body1>{term.comment}</Body1>}
      {change === undefined && unmeasured && term.kind !== "external" && term.kind !== "removed" && (
        <Body1 className={styles.muted}>この版で定義が変わったかは、調べていません。</Body1>
      )}

      {isProperty && (
        <>
          <Ends title={term.kind === "attribute" ? "持ち主" : "どこから"} ends={term.domains} map={map} onSelect={onSelect} />
          <Ends title={term.kind === "attribute" ? "値の型" : "どこへ"} ends={term.ranges} map={map} onSelect={onSelect} />
        </>
      )}

      {term.attributes.length > 0 && (
        <section>
          <Subtitle2 as="h3">属性</Subtitle2>
          <ul className={styles.list}>
            {term.attributes.map((a) => (
              <li key={a.id} className={styles.item}>
                <Body1>
                  {a.label} <span className={styles.muted}>{a.range}</span>
                </Body1>
              </li>
            ))}
          </ul>
        </section>
      )}

      {(!isProperty || edges.length > 0) && <section>
        <Subtitle2 as="h3">つながり</Subtitle2>
        {edges.length === 0 ? (
          <Body1 as="p" block className={styles.muted}>
            描いている範囲に、つながりはありません。
          </Body1>
        ) : (
          <ul className={styles.list}>
            {edges.map((e) => {
              const outgoing = e.source === term.id;
              const other = outgoing ? e.target : e.source;
              return (
                <li key={e.id}>
                  <Button className={styles.link} appearance="subtle" onClick={() => onSelect(other)}>
                    {`${nameOf(e.source)} — ${e.label} → ${nameOf(e.target)}`}
                  </Button>
                </li>
              );
            })}
          </ul>
        )}
      </section>}
      {term.undrawn > 0 && (
        <Body1 className={styles.muted}>
          ほかに、図にもここにも出していない記述が {term.undrawn} 件あります(制約や、この版に無い相手への対応づけなど)。
        </Body1>
      )}
    </div>
  );
}

/** 関係や属性の端。**書かれていないことも言う。** */
function Ends({ title, ends, map, onSelect }: { readonly title: string; readonly ends: readonly TermRef[]; readonly map: OntologyMap; readonly onSelect: (id: string) => void }) {
  const styles = useStyles();
  return (
    <section>
      <Subtitle2 as="h3">{title}</Subtitle2>
      {ends.length === 0 ? (
        <Body1 as="p" block className={styles.muted}>
          書かれていません。
        </Body1>
      ) : (
        <ul className={styles.list}>
          {ends.map((end, i) => {
            const id = end.id;
            return id !== null && map.nodes.some((n) => n.id === id) ? (
              <li key={id}>
                <Button className={styles.link} appearance="subtle" onClick={() => onSelect(id)}>
                  {end.label}
                </Button>
              </li>
            ) : (
              <li key={id ?? i} className={styles.item}>
                <Body1>{end.label}</Body1>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
