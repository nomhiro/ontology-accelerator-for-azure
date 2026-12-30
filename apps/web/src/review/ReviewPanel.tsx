/**
 * 1 つの版をレビューする画面(ADR-0044、`P2A-03`)。
 *
 * **判断はここに書かない。** 差分の状態・承認の可否・出自の読み取りはすべて
 * `diff.ts` / `approval.ts` / `provenance.ts` の純粋関数にあり、テストされて
 * いる(ADR-0044 決定6)。ここは**その結果を並べるだけ**である。
 *
 * 並べる順序には理由がある(ADR-0044 決定4・7)。
 *
 * 1. **LLM 生成の帯**(最上部。人間のレビューを経ていない)
 * 2. **差分が計算できなかった警告**(「変更が無い」と読ませない)
 * 3. **消えた用語**(`approve` を 422 で止める。押す前に知る)
 * 4. 廃止・追加・変更
 * 5. 操作(押せない理由付き)
 */

import {
  Badge,
  Body1,
  Button,
  Caption1,
  Field,
  MessageBar,
  MessageBarBody,
  MessageBarTitle,
  Subtitle1,
  Subtitle2,
  Textarea,
  Title1,
  makeStyles,
  mergeClasses,
  tokens,
  typographyStyles,
} from "@fluentui/react-components";
import { useEffect, useRef, useState } from "react";

import { shortLabel } from "../graph/model";
import { KIND_LABELS, type Term, type TermChange } from "../graph/ontology-map";
import { Prose } from "../prose";
import {
  type ActionName,
  type ApprovalContext,
  type VersionForReview,
  availableActions,
} from "./approval";
import type { DiffPresentation, ReviewedDiff, TermDiff } from "./diff";
import { type Provenance, provenanceBanner } from "./provenance";
import { statusLabel } from "./status";

const useStyles = makeStyles({
  stack: {
    display: "flex",
    flexDirection: "column",
    rowGap: tokens.spacingVerticalXL,
  },
  tight: {
    display: "flex",
    flexDirection: "column",
    rowGap: tokens.spacingVerticalM,
  },
  head: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    columnGap: tokens.spacingHorizontalM,
    rowGap: tokens.spacingVerticalXS,
  },
  group: {
    display: "flex",
    alignItems: "center",
    columnGap: tokens.spacingHorizontalS,
  },
  /** 一覧の色は、図の輪の色と同じ意味である。 */
  mark: { width: "12px", height: "12px", borderRadius: "50%", flexShrink: 0 },
  removed: { backgroundColor: "transparent", border: `2px solid ${tokens.colorPaletteRedForeground1}` },
  terms: { listStyleType: "none", margin: `${tokens.spacingVerticalXS} 0 0`, padding: 0 },
  term: {
    width: "100%",
    justifyContent: "flex-start",
    textAlign: "left",
    paddingLeft: "20px",
    fontWeight: tokens.fontWeightRegular,
  },
  plain: { padding: `${tokens.spacingVerticalXS} 0 ${tokens.spacingVerticalXS} 20px`, overflowWrap: "anywhere" },
  hint: { color: tokens.colorNeutralForeground3, marginLeft: tokens.spacingHorizontalS },
  actions: { display: "flex", flexDirection: "column", rowGap: tokens.spacingVerticalM },
  action: { display: "flex", flexDirection: "column", alignItems: "flex-start", rowGap: tokens.spacingVerticalXS },
  reason: { color: tokens.colorNeutralForeground3 },
  decision: { ...typographyStyles.subtitle1, margin: 0, outlineStyle: "none" },
  divider: { borderTop: `1px solid ${tokens.colorNeutralStroke2}`, paddingTop: tokens.spacingVerticalXL },
});

export interface ReviewPanelProps {
  readonly version: VersionForReview;
  readonly reviewed: ReviewedDiff;
  readonly provenance: Provenance;
  readonly context: ApprovalContext;
  /** 監査に入る理由。**画面では必須**(ADR-0044 決定8)。 */
  readonly onAct: (action: ActionName, reason: string) => void;
  readonly busy?: boolean;
  /** 地図に出している版の用語。`draft` は射影されていないので空。 */
  readonly terms: ReadonlyMap<string, Term>;
  readonly onSelectTerm: (id: string) => void;
  /** 図の輪と同じ色。 */
  readonly changeColors: Record<TermChange, string>;
}

/** 用語の一覧。**件数と一覧が食い違うことを隠さない。** */
function TermList({
  label,
  ids,
  count,
  truncated,
  change,
  view,
}: {
  label: string;
  ids: readonly string[];
  count: number;
  truncated: boolean;
  change: TermChange | "removed";
  view: TermView;
}) {
  const styles = useStyles();
  return (
    <section>
      <div className={styles.group}>
        <span
          aria-hidden="true"
          className={mergeClasses(styles.mark, change === "removed" && styles.removed)}
          style={change === "removed" ? undefined : { backgroundColor: view.changeColors[change] }}
        />
        <Subtitle2 as="h3">
          {label} {count} 件
        </Subtitle2>
        {truncated && ids.length < count && <Caption1 className={styles.reason}>先頭 {ids.length} 件のみ表示</Caption1>}
      </div>
      {ids.length > 0 && (
        <ul className={styles.terms}>
          {ids.map((id) => {
            const term = view.terms.get(id);
            return (
              <li key={id}>
                {term === undefined ? (
                  // この版に無い用語と、図の無い版。**IRI を省かずに出す。**
                  <Body1 as="p" block className={styles.plain}>
                    {id}
                  </Body1>
                ) : (
                  <Button appearance="subtle" className={styles.term} data-term={id} onClick={() => view.onSelectTerm(id)}>
                    <span>
                      {term.label}
                      <Caption1 className={styles.hint}>
                        {KIND_LABELS[term.kind]}
                        {term.label === shortLabel(id) ? "" : ` ${shortLabel(id)}`}
                      </Caption1>
                    </span>
                  </Button>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

type TermView = Pick<ReviewPanelProps, "terms" | "onSelectTerm" | "changeColors">;

/** 用語の増減。**変更された用語を測っていない版でも、これは正確である。** */
function TermDiffLists({ diff, view }: { diff: TermDiff; view: TermView }) {
  return (
    <>
      {diff.removedTermCount > 0 && (
        // **最も目立たせる**(ADR-0044 決定4)。`approve` が 422 で止める。
        <MessageBar intent="error" layout="multiline">
          <MessageBarBody>
            <MessageBarTitle>用語が消えています({diff.removedTermCount} 件)</MessageBarTitle>
            現行版にあった用語を消した版は、承認できません。用語をなくすときは消さずに残し、
            <code>owl:deprecated true</code> と後継(<code>dcterms:isReplacedBy</code>)か理由を書いてください。
          </MessageBarBody>
        </MessageBar>
      )}
      {diff.removedTermCount > 0 && (
        <TermList label="消えた用語" ids={diff.removedTerms} count={diff.removedTermCount} truncated={diff.truncated} change="removed" view={view} />
      )}
      {diff.deprecatedTermCount > 0 && (
        <TermList label="廃止" ids={diff.deprecatedTerms} count={diff.deprecatedTermCount} truncated={diff.truncated} change="deprecated" view={view} />
      )}
      {diff.addedTermCount > 0 && (
        <TermList label="追加" ids={diff.addedTerms} count={diff.addedTermCount} truncated={diff.truncated} change="added" view={view} />
      )}
    </>
  );
}

/** 差分の提示。**状態ごとに別の見た目にする**(ADR-0044 決定1)。 */
function DiffSection({ diff, view }: { diff: DiffPresentation; view: TermView }) {
  const styles = useStyles();

  if (diff.kind === "no-base") {
    return (
      <MessageBar intent="info" layout="multiline">
        <MessageBarBody>
          <MessageBarTitle>承認済みの版が、まだありません</MessageBarTitle>
          比べる相手がないため差分はありません。<strong>変更が無いという意味ではありません。</strong>
        </MessageBarBody>
      </MessageBar>
    );
  }

  if (diff.kind === "no-record") {
    return (
      <MessageBar intent="info" layout="multiline">
        <MessageBarBody>
          <MessageBarTitle>承認したときの差分が、記録にありません</MessageBarTitle>
          最初に承認された版か、承認のときに差分を計算できなかった版です。<strong>変更が無かったという意味ではありません。</strong>
        </MessageBarBody>
      </MessageBar>
    );
  }

  if (diff.kind === "not-computed") {
    // **これが ADR-0044 決定1 の本体である。**
    // 空の差分と同じ見た目にしない。**測ってある物(用語の増減)は捨てない。**
    return (
      <div className={styles.stack}>
        <MessageBar intent="warning" layout="multiline">
          <MessageBarBody>
            <MessageBarTitle>差分の一部を計算していません</MessageBarTitle>
            <Prose>{diff.message}</Prose>
          </MessageBarBody>
        </MessageBar>
        <TermDiffLists diff={diff} view={view} />
        <NoneOf diff={diff} />
      </div>
    );
  }

  if (diff.kind === "empty") {
    return (
      <MessageBar intent="success" layout="multiline">
        <MessageBarBody>
          <MessageBarTitle>変更はありません</MessageBarTitle>
          計算した結果、追加も削除もありませんでした。
        </MessageBarBody>
      </MessageBar>
    );
  }

  return (
    <div className={styles.stack}>
      <TermDiffLists diff={diff} view={view} />
      {diff.modifiedTerms === null ? (
        // **0 件と書かない**(ADR-0016 が区別したもの)。
        <MessageBar intent="warning" layout="multiline">
          <MessageBarBody>変更された用語は測っていません(0 件ではありません)。</MessageBarBody>
        </MessageBar>
      ) : (
        (diff.modifiedTermCount ?? diff.modifiedTerms.length) > 0 && (
          <TermList
            label="変更"
            ids={diff.modifiedTerms}
            count={diff.modifiedTermCount ?? diff.modifiedTerms.length}
            truncated={diff.truncated}
            change="modified"
            view={view}
          />
        )
      )}
      <NoneOf diff={diff} />
      <Caption1 className={styles.reason}>
        記録(トリプル)の増減: 追加 {diff.addedTripleCount ?? "不明"}、削除 {diff.removedTripleCount ?? "不明"}
      </Caption1>
    </div>
  );
}

/** 0 件だった種類を言う。**測っていない物(`null`)を 0 件に数えない。** */
function NoneOf({ diff }: { diff: Extract<DiffPresentation, { kind: "changed" | "not-computed" }> }) {
  const styles = useStyles();
  const modified = diff.kind === "not-computed" || diff.modifiedTerms === null ? null : (diff.modifiedTermCount ?? diff.modifiedTerms.length);
  const counts: [string, number | null][] = [
    ["消えた用語", diff.removedTermCount],
    ["廃止", diff.deprecatedTermCount],
    ["追加", diff.addedTermCount],
    ["変更", modified],
  ];
  const none = counts.filter(([, n]) => n === 0).map(([name]) => name);
  return none.length === 0 ? null : <Body1 className={styles.reason}>{none.join("・")}は 0 件です。</Body1>;
}

const ACTION_LABELS: Record<ActionName, string> = {
  submit: "レビューに出す",
  approve: "承認する",
  reject: "却下する",
};

export function ReviewPanel({
  version,
  reviewed,
  provenance,
  context,
  onAct,
  busy = false,
  terms,
  onSelectTerm,
  changeColors,
}: ReviewPanelProps) {
  const styles = useStyles();
  const [reason, setReason] = useState("");
  const actions = availableActions(version, context);
  const usable = actions.filter((a) => a.enabled);
  const blocked = actions.filter((a) => !a.enabled);
  const banner = provenanceBanner(provenance);
  const empty = reason.trim().length === 0;

  // 操作が通ると押したボタンが消える。何が起きたかを言い、フォーカスを残す。
  // **理由も空に戻す。** 残すと、レビューに出した理由がそのまま承認の理由になる。
  const decision = useRef<HTMLHeadingElement>(null);
  const [before, setBefore] = useState(version.status);
  const [moved, setMoved] = useState(false);
  if (before !== version.status) {
    setBefore(version.status);
    setMoved(true);
    setReason("");
  }
  useEffect(() => {
    if (moved) {
      decision.current?.focus();
    }
  }, [moved, version.status]);

  return (
    <div className={styles.stack}>
      <div className={styles.head}>
        <Title1 as="h1">{version.version}</Title1>
        <Badge appearance="tint" size="extra-large" color="brand">
          {statusLabel(version.status)}
        </Badge>
        <Caption1 className={styles.reason}>{version.status}</Caption1>
      </div>

      {banner !== null && (
        // **最上部に出す**(ADR-0044 決定7)。
        <MessageBar intent="warning" layout="multiline">
          <MessageBarBody>
            <MessageBarTitle>LLM が生成した候補です</MessageBarTitle>
            <Prose>{banner}</Prose>
          </MessageBarBody>
        </MessageBar>
      )}

      <section className={styles.tight}>
        <Subtitle1 as="h2">{reviewed.base === null ? "差分" : `承認済みの ${reviewed.base} からの差分`}</Subtitle1>
        <DiffSection diff={reviewed.presentation} view={{ terms, onSelectTerm, changeColors }} />
      </section>

      <section className={mergeClasses(styles.tight, styles.divider)}>
        <h2 ref={decision} tabIndex={-1} className={styles.decision}>
          判断
        </h2>
        {moved && (
          <MessageBar key={version.status} intent="success" layout="multiline">
            <MessageBarBody>この版は「{statusLabel(version.status)}」になりました。</MessageBarBody>
          </MessageBar>
        )}
        {usable.length > 0 && (
          <>
            <Field
              label="理由"
              hint="監査の記録に残り、消せません。何を確認したかを書くと、操作できます。"
              required
            >
              <Textarea value={reason} onChange={(_, data) => setReason(data.value)} resize="vertical" rows={3} />
            </Field>
            <div className={styles.actions}>
              {usable.map((action) => (
                <div key={action.action} className={styles.action}>
                  <Button
                    appearance={action.action === "reject" ? "secondary" : "primary"}
                    shape="circular"
                    size="large"
                    // **理由が空なら押せない**(ADR-0044 決定8)。
                    disabledFocusable={busy || empty}
                    onClick={() => onAct(action.action, reason.trim())}
                  >
                    {ACTION_LABELS[action.action]}
                  </Button>
                  {action.reason !== null && (
                    <Caption1 className={styles.reason}>
                      <Prose>{action.reason}</Prose>
                    </Caption1>
                  )}
                </div>
              ))}
            </div>
          </>
        )}
        {usable.length === 0 && (
          // 1 つも押せない版では、同じ理由が 3 回並ぶ。1 文にまとめる。
          <Body1 className={styles.reason}>
            {statusLabel(version.status)}の版にできる操作はありません。レビューに出せるのは下書きの版、承認と却下ができるのはレビュー中の版だけです。
          </Body1>
        )}
        {usable.length > 0 && blocked.length > 0 && (
          // **押せない理由を必ず出す**(ADR-0044 決定3)。操作ごと消さない。
          <div className={styles.tight}>
            {blocked.map((action) => (
              <Body1 key={action.action} className={styles.reason}>
                <strong>{ACTION_LABELS[action.action]}</strong>: <Prose>{action.reason ?? ""}</Prose>
              </Body1>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
