/**
 * サインインの状態と操作(ADR-0045、`P2A-20`)。
 *
 * **判断はここに書かない。** トークンの取得結果の分類は `session.ts`、
 * 設定の組み立ては `config.ts` にあり、どちらもテストされている。
 *
 * **貼り付けの口は無い**(ADR-0044 決定9 の撤回。ADR-0045 決定8)。
 * 2 つの経路を残すと、MSAL が動かないときに貼り付けへ逃げる運用が生まれ、
 * **「サインインが壊れている」ことに誰も気づかない**。
 */

import {
  Body1,
  Button,
  MessageBar,
  MessageBarBody,
  MessageBarTitle,
  Popover,
  PopoverSurface,
  PopoverTrigger,
  Text,
  Title2,
  makeStyles,
  tokens,
} from "@fluentui/react-components";

import { Prose } from "../prose";
import { AUTH_NOT_CONFIGURED } from "./config";
import type { AccountLike, TokenOutcome } from "./session";

const useStyles = makeStyles({
  account: {
    display: "flex",
    alignItems: "center",
    columnGap: tokens.spacingHorizontalS,
    minWidth: 0,
  },
  name: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    maxWidth: "14rem",
  },
  stack: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    rowGap: tokens.spacingVerticalL,
  },
  popover: { maxWidth: "24rem" },
  muted: { color: tokens.colorNeutralForeground3 },
});

export interface AccountMenuProps {
  /** 認証が設定されているか(`VITE_ENTRA_CLIENT_ID`)。 */
  readonly configured: boolean;
  readonly account: AccountLike | null;
  readonly onSignOut: () => void;
  readonly busy: boolean;
}

/** 右上に置く、いまの主体の表示。 */
export function AccountMenu({ configured, account, onSignOut, busy }: AccountMenuProps) {
  const styles = useStyles();
  if (!configured) {
    // **設定が無ければサインインのボタンを出さない**(ADR-0045 決定9)。
    // 出すと、押したときに設定の誤りに見えないエラーになる。
    return (
      <Popover withArrow>
        <PopoverTrigger disableButtonEnhancement>
          <Button appearance="subtle" shape="circular">
            認証なしで動作中
          </Button>
        </PopoverTrigger>
        <PopoverSurface className={styles.popover} aria-label="認証の設定">
          <Body1>
            <Prose>{AUTH_NOT_CONFIGURED}</Prose>
          </Body1>
        </PopoverSurface>
      </Popover>
    );
  }
  if (account === null) {
    return <Text className={styles.muted}>サインインしていません</Text>;
  }
  return (
    <div className={styles.account}>
      <Text className={styles.name} title={account.username}>
        {account.name ?? account.username}
      </Text>
      <Button appearance="subtle" shape="circular" onClick={onSignOut} disabled={busy}>
        サインアウト
      </Button>
    </div>
  );
}

export interface SignInPromptProps {
  readonly outcome: TokenOutcome | null;
  readonly onSignIn: () => void;
  readonly busy: boolean;
}

/** トークンがまだ無いときに、カードの中へ出す案内。 */
export function SignInPrompt({ outcome, onSignIn, busy }: SignInPromptProps) {
  const styles = useStyles();
  return (
    <div className={styles.stack}>
      <Title2 as="h1">サインインして、版をレビューする</Title2>
      <Body1>Microsoft Entra ID で認証します。押すと、認証のページへ移動します。</Body1>
      <Button appearance="primary" shape="circular" size="large" onClick={onSignIn} disabled={busy}>
        サインイン
      </Button>
      {outcome?.kind === "interaction-required" && (
        // **失敗と混ぜない。** サインインし直せば解決する。
        <MessageBar intent="warning" layout="multiline">
          <MessageBarBody>
            <MessageBarTitle>サインインが必要です</MessageBarTitle>
            <Prose>{outcome.message}</Prose>
          </MessageBarBody>
        </MessageBar>
      )}
      {outcome?.kind === "failed" && (
        <MessageBar intent="error" layout="multiline">
          <MessageBarBody>
            <MessageBarTitle>トークンを取得できませんでした</MessageBarTitle>
            {outcome.message}
          </MessageBarBody>
        </MessageBar>
      )}
    </div>
  );
}
