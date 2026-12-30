/**
 * レビュー・承認とグラフ可視化の画面(`P2A-03` / `P2A-04`、ADR-0044)。
 *
 * **判断はここに書かない。** 差分の状態・承認の可否・出自・グラフの打ち切りは
 * すべて純粋関数にあり、テストされている(ADR-0044 決定6)。ここは
 * **取得と受け渡しだけ**を行う。
 *
 * **認証は MSAL の認可コードフロー(PKCE)である**([ADR-0045](../../../docs/adr/0045-web-auth.md)、
 * `P2A-20`)。ADR-0044 決定9 の「トークンを貼る」は**撤回した** — localhost の
 * リダイレクト URI の登録にデプロイ窓は要らなかった。
 *
 * **貼り付けの口は無い**(ADR-0045 決定8)。2 つの経路を残すと、MSAL が
 * 動かないときに貼り付けへ逃げる運用が生まれ、**「サインインが壊れている」
 * ことに誰も気づかない**。
 *
 * **図とレビューは 1 つの画面にある**(ADR-0044 補記2)。差分の用語を選ぶと、
 * 地図の上の場所へ移る。別々のタブだと「どこが変わったのか」が図で分からない。
 *
 * **`VITE_ENTRA_CLIENT_ID` が空なら認証の仕組みを一切作らない**(決定9)。
 * `AUTH_MODE=disabled`(ローカル開発)でトークンを送らずに動く。
 */

import {
  Body1,
  Button,
  Caption1,
  Dropdown,
  Input,
  MessageBar,
  MessageBarBody,
  MessageBarTitle,
  Option,
  Spinner,
  Subtitle1,
  Text,
  Title2,
  makeStyles,
  mergeClasses,
  shorthands,
  tokens,
} from "@fluentui/react-components";
import { type ReactNode, Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";

import { ApiClient, ApiError } from "./api/client";
import type { components } from "./api/schema";
import { AccountMenu, SignInPrompt } from "./auth/SignInBar";
import { buildAuthConfig } from "./auth/config";
import {
  type AccountLike,
  type TokenOutcome,
  acquireToken,
  resolveAccount,
} from "./auth/session";
import type { MapControls } from "./graph/OntologyMapView";
import { DRAFT_NOT_PROJECTED, type SparqlResults, isProjected } from "./graph/model";
import {
  KIND_LABELS,
  type OntologyMap,
  type Term,
  type TermChange,
  focusOf,
  mapNotices,
  readCount,
  toOntologyMap,
  versionCountQuery,
  versionQuery,
} from "./graph/ontology-map";
import { Prose } from "./prose";
import { ReviewPanel } from "./review/ReviewPanel";
import { TermDetail } from "./review/TermDetail";
import { type ActionName, principalIdFromToken } from "./review/approval";
import { CHANGE_LABELS, CHANGE_MARKS, REMOVED_MARK, changesOf } from "./review/changes";
import { type DiffResponse, changesUnmeasured, reviewedDiff } from "./review/diff";
import { readProvenance } from "./review/provenance";
import { statusLabel } from "./review/status";
import { DARK_MAP, LIGHT_MAP, type MapPalette } from "./graph/palette";

/**
 * 地図の描画は**動的に読み込む**。
 *
 * cytoscape は約 1MB ある。レビューの中身を先に読めるようにし、図は後から出す。
 */
const OntologyMapView = lazy(async () => ({
  default: (await import("./graph/OntologyMapView")).OntologyMapView,
}));

const API_BASE_URL = import.meta.env["VITE_API_BASE_URL"] ?? "/api";

/**
 * MSAL の設定。**`null` なら認証を使わない**(ADR-0045 決定9)。
 *
 * モジュールの読み込み時に 1 度だけ組み立てる — 設定は実行中に変わらない。
 */
const AUTH_CONFIG = buildAuthConfig(
  import.meta.env as Record<string, string | undefined>,
  globalThis.location?.origin ?? "http://localhost:5173",
);

/**
 * MSAL のインスタンスを作る。**設定が無ければ作らない。**
 *
 * `@azure/msal-browser` は約 200 kB あるので**動的に読み込む**
 * (認証を使わないローカル開発がその分を払う理由が無い)。
 */
async function createMsal() {
  if (AUTH_CONFIG === null) {
    return null;
  }
  const { PublicClientApplication } = await import("@azure/msal-browser");
  return new PublicClientApplication({
    auth: AUTH_CONFIG.auth,
    cache: AUTH_CONFIG.cache,
  });
}

/** これ以上の幅なら、図を画面いっぱいに敷いてカードを浮かべる。 */
const WIDE = "@media (min-width: 900px)";
const WIDE_QUERY = "(min-width: 900px)";

function useWide(): boolean {
  return useSyncExternalStore(
    (notify) => {
      const query = globalThis.matchMedia(WIDE_QUERY);
      query.addEventListener("change", notify);
      return () => query.removeEventListener("change", notify);
    },
    () => globalThis.matchMedia(WIDE_QUERY).matches,
  );
}

/** 浮いている部品が図を隠す幅。下の `useStyles` の寸法と対。 */
// 左右と下には、場所の名前がはみ出す分も入れる。
const WIDE_INSETS = { top: 104, right: 72, bottom: 150, left: 508 };
const NARROW_INSETS = { top: 20, right: 56, bottom: 40, left: 56 };

const FLOAT = {
  backgroundColor: tokens.colorNeutralBackground1,
  boxShadow: tokens.shadow8,
} as const;

const PICKER = {
  minWidth: "0",
  flexGrow: 1,
  width: "100%",
  maxWidth: "100%",
} as const;

const useStyles = makeStyles({
  page: {
    position: "relative",
    minHeight: "100dvh",
    [WIDE]: { height: "100dvh", overflow: "hidden" },
  },
  header: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: tokens.spacingHorizontalM,
    padding: tokens.spacingHorizontalM,
    position: "relative",
    zIndex: 3,
    [WIDE]: { position: "absolute", left: 0, right: 0, top: 0, padding: "16px", pointerEvents: "none", flexWrap: "nowrap" },
  },
  island: {
    ...FLOAT,
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: tokens.spacingHorizontalS,
    minHeight: "56px",
    boxSizing: "border-box",
    borderRadius: "28px",
    pointerEvents: "auto",
    minWidth: 0,
    // 折り返すと 2 段目がカードに重なる。足りない分は、選択欄を縮める。
    // 狭い画面では帯を画面の幅にそろえ、選択欄を 1 列に並べる。
    flexGrow: 1,
    rowGap: tokens.spacingVerticalS,
    padding: "12px 12px 12px 20px",
    [WIDE]: { flexWrap: "nowrap", flexGrow: 0, padding: "6px 10px 6px 20px" },
  },
  account: { flexGrow: 0, whiteSpace: "nowrap", padding: "6px 10px", [WIDE]: { flexShrink: 0, padding: "6px 10px" } },
  // 縮んだときに 2 行に折り返すと、帯が伸びて下のカードに重なる。
  picked: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  picker: { ...PICKER, [WIDE]: { width: "15rem" } },
  version: { ...PICKER, [WIDE]: { width: "12rem" } },
  brand: { flexShrink: 0, whiteSpace: "nowrap", fontWeight: tokens.fontWeightBold, marginRight: tokens.spacingHorizontalS },
  map: {
    position: "relative",
    height: "60vh",
    // 低い画面でも、図の外に指を置ける場所を残す。
    minHeight: "min(280px, 60dvh)",
    [WIDE]: { position: "absolute", inset: 0, height: "auto" },
  },
  mapMessage: {
    position: "absolute",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    inset: 0,
    padding: tokens.spacingHorizontalXL,
    textAlign: "center",
    flexDirection: "column",
    rowGap: tokens.spacingVerticalL,
    [WIDE]: { left: "440px" },
  },
  mapMessageText: { maxWidth: "34rem" },
  card: {
    ...FLOAT,
    position: "relative",
    zIndex: 2,
    borderRadius: "26px",
    margin: `0 ${tokens.spacingHorizontalM}`,
    [WIDE]: {
      margin: 0,
      position: "absolute",
      left: "16px",
      top: "84px",
      width: "420px",
      maxHeight: "calc(100% - 100px)",
      display: "flex",
      // 角の丸みは外側が持ち、中身だけを動かす。
      overflow: "hidden",
      borderRadius: "26px",
    },
  },
  cardBody: {
    flexGrow: 1,
    minWidth: 0,
    display: "flex",
    flexDirection: "column",
    rowGap: tokens.spacingVerticalXXL,
    padding: tokens.spacingHorizontalXXL,
    scrollbarWidth: "thin",
    scrollbarColor: `${tokens.colorNeutralStroke1} transparent`,
    [WIDE]: { overflowY: "auto" },
    // MessageBar は自分で縮むので、中身が長いとつぶれて次の物に重なる。
    "& > *": { flexShrink: 0 },
  },
  corner: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    gap: tokens.spacingVerticalM,
    position: "relative",
    zIndex: 2,
    padding: tokens.spacingHorizontalM,
    [WIDE]: { position: "absolute", right: "16px", bottom: "16px", padding: 0, maxWidth: "calc(100% - 480px)" },
  },
  zoom: { ...FLOAT, display: "flex", borderRadius: "24px", padding: "4px" },
  zoomButton: { minWidth: "44px", height: "40px" },
  legend: {
    ...FLOAT,
    borderRadius: "18px",
    padding: `${tokens.spacingVerticalM} ${tokens.spacingHorizontalL}`,
    maxWidth: "40rem",
  },
  legendRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: `${tokens.spacingVerticalXS} ${tokens.spacingHorizontalL}`,
    alignItems: "center",
    margin: 0,
    padding: 0,
    listStyleType: "none",
  },
  legendItem: { display: "inline-flex", alignItems: "center", gap: "6px" },
  ring: { width: "14px", height: "14px", boxSizing: "border-box", borderRadius: "50%", ...shorthands.borderStyle("solid"), ...shorthands.borderWidth("3px") },
  square: { borderRadius: "4px", ...shorthands.borderWidth("1.5px") },
  thin: { ...shorthands.borderWidth("1.5px") },
  dashed: { ...shorthands.borderStyle("dashed") },
  retry: { alignSelf: "flex-start", marginTop: tokens.spacingVerticalS },
  empty: { display: "flex", flexDirection: "column", rowGap: tokens.spacingVerticalM },
  muted: { color: tokens.colorNeutralForeground3 },
  review: { display: "flex", flexDirection: "column", rowGap: tokens.spacingVerticalXXL, outlineStyle: "none" },
  hidden: { display: "none" },
  terms: { display: "flex", flexDirection: "column", rowGap: tokens.spacingVerticalS },
  termsSummary: { cursor: "pointer", fontWeight: tokens.fontWeightSemibold, padding: "8px 0" },
  termsList: { listStyleType: "none", margin: 0, padding: 0 },
  termButton: { width: "100%", justifyContent: "flex-start", textAlign: "left", fontWeight: tokens.fontWeightRegular },
  hint: { color: tokens.colorNeutralForeground3, marginLeft: tokens.spacingHorizontalS },
});

/**
 * 応答の型は**生成されたものを使う**(ADR-0004、ADR-0044 決定2)。
 *
 * `apps/web/src/api/schema.ts` は gitignore された生成物である
 * (`just gen-api` / CI が作る)。**手書きの型は ADR-0004 が却下している** —
 * Phase 2 の構造(リビジョン・差分・承認状態)で必ず乖離する。
 */
type Namespace = components["schemas"]["Namespace"];
type Version = components["schemas"]["OntologyVersion"];
type Decision = components["schemas"]["AuditEvent"];

/** 直近の `published` の理由を返す(出自が入っている)。 */
function publishReason(decisions: Decision[]): string | null {
  return decisions.find((d) => d.action === "published")?.reason ?? null;
}

interface Review {
  readonly key: string;
  readonly diff: DiffResponse;
  readonly decisions: Decision[];
}

async function fetchReview(client: ApiClient, versionKey: string): Promise<Review> {
  const [name, number] = versionKey.split("/") as [string, string];
  const [diff, decisions] = await Promise.all([
    client.get<DiffResponse>(`/namespaces/${name}/versions/${number}/diff`),
    client.get<Decision[]>(`/namespaces/${name}/versions/${number}/decisions`),
  ]);
  return { key: versionKey, diff, decisions };
}

const NO_TERMS: ReadonlyMap<string, Term> = new Map();

export function App({ dark }: { readonly dark: boolean }) {
  const styles = useStyles();
  const [token, setToken] = useState<string | null>(null);
  const [account, setAccount] = useState<AccountLike | null>(null);
  const [outcome, setOutcome] = useState<TokenOutcome | null>(null);
  // `createMsal` の結果。**設定が無ければ `null` のまま。**
  const [msal, setMsal] = useState<Awaited<ReturnType<typeof createMsal>>>(null);
  const [namespaces, setNamespaces] = useState<Namespace[] | null>(null);
  const [selectedNamespace, setSelectedNamespace] = useState<string | null>(null);
  const [versions, setVersions] = useState<Version[]>([]);
  const [selectedVersion, setSelectedVersion] = useState<string | null>(null);
  const [review, setReview] = useState<Review | null>(null);
  const [content, setContent] = useState<{ key: string; results: SparqlResults; totalRows: number | undefined } | null>(null);
  /** 地図を取れなかった版。ほかの操作の成否とは別に持つ。 */
  const [mapFailure, setMapFailure] = useState<string | null>(null);
  /** 差分と記録を取れなかった版。 */
  const [reviewFailure, setReviewFailure] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);
  const retry = useCallback(() => setAttempt((n) => n + 1), []);
  const [selectedTerm, setSelectedTerm] = useState<string | null>(null);
  const [filter, setFilter] = useState("");
  const [error, setError] = useState<ApiError | Error | null>(null);
  const [pending, setPending] = useState(0);
  const [controls, setControls] = useState<MapControls | null>(null);
  const card = useRef<HTMLDivElement>(null);
  const errorBar = useRef<HTMLDivElement>(null);
  const actionFailed = useRef(false);
  const wide = useWide();

  const busy = pending > 0;
  // 期限が切れたら、画面を保ったまま取り直す。**`token` の state は変えない。**
  // 変えると client が作り直されて版の一覧から読み直しになり、選択が飛ぶ。
  const session = useRef({ msal, account });
  session.current = { msal, account };
  const refreshToken = useCallback(async () => {
    const { msal: instance, account: who } = session.current;
    if (instance === null || AUTH_CONFIG === null) {
      return null;
    }
    const result = await acquireToken(instance, who, AUTH_CONFIG.scopes);
    return result.kind === "token" ? result.accessToken : null;
  }, []);
  const client = useMemo(
    () => new ApiClient({ baseUrl: API_BASE_URL, token, refreshToken }),
    [token, refreshToken],
  );
  const namespace = namespaces?.find((n) => n.name === selectedNamespace) ?? null;
  const version = versions.find((v) => v.version === selectedVersion && v.namespace === selectedNamespace) ?? null;
  const versionKey = version === null ? null : `${version.namespace}/${version.version}`;
  // 認証を使うのにトークンが無い間は、取りに行かない(必ず 401 になる)。
  const ready = AUTH_CONFIG === null || token !== null;

  /**
   * 取得して、結果を渡す。戻り値を呼ぶと、**後から届いた結果を捨てる**。
   *
   * 捨てないと、名前空間や版を続けて変えたときに、前の版の差分や図が
   * 後から届いて、いま選んでいる版の物として表示される。
   */
  const load = useCallback((work: (current: () => boolean) => Promise<void>): (() => void) => {
    let live = true;
    setPending((n) => n + 1);
    setError(null);
    void work(() => live)
      .catch((cause: unknown) => {
        // **黙って空にしない**(ADR-0044 決定9)。
        if (live) {
          setError(cause instanceof Error ? cause : new Error(String(cause)));
        }
      })
      .finally(() => setPending((n) => n - 1));
    return () => {
      live = false;
    };
  }, []);

  // **サインインの状態を先に解決する**(ADR-0045)。
  // `handleRedirectPromise` を呼ばないと、戻ってきた認可コードが処理されず
  // アカウントが現れない。
  useEffect(() => {
    let cancelled = false;
    void (async () => {
      const instance = await createMsal();
      if (cancelled || instance === null) {
        return;
      }
      setMsal(instance);
      try {
        const resolved = await resolveAccount(instance);
        if (cancelled) {
          return;
        }
        setAccount(resolved);
        const result = await acquireToken(instance, resolved, AUTH_CONFIG?.scopes ?? []);
        if (cancelled) {
          return;
        }
        setOutcome(result);
        setToken(result.kind === "token" ? result.accessToken : null);
      } catch (cause: unknown) {
        if (!cancelled) {
          // **黙って無視しない。** 理由を画面へ運ぶ。
          setOutcome({ kind: "failed", message: String(cause) });
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const signIn = useCallback(() => {
    if (msal === null || AUTH_CONFIG === null) {
      return;
    }
    void msal.loginRedirect({ scopes: [...AUTH_CONFIG.scopes] });
  }, [msal]);

  const signOut = useCallback(() => {
    if (msal === null) {
      return;
    }
    void msal.logoutRedirect({ account });
  }, [msal, account]);

  useEffect(() => {
    if (!ready) {
      return;
    }
    return load(async (current) => {
      const listed = await client.get<Namespace[]>("/namespaces");
      if (current()) {
        setNamespaces(listed);
        setSelectedNamespace((selected) => selected ?? listed[0]?.name ?? null);
      }
    });
  }, [client, load, ready]);

  useEffect(() => {
    if (!selectedNamespace) {
      return;
    }
    return load(async (current) => {
      const listed = await client.get<Version[]>(`/namespaces/${selectedNamespace}/versions`);
      if (current()) {
        setVersions(listed);
        setSelectedVersion(listed[listed.length - 1]?.version ?? null);
      }
    });
  }, [client, load, selectedNamespace]);

  useEffect(() => {
    setSelectedTerm(null);
    setFilter("");
    if (versionKey === null) {
      return;
    }
    setReviewFailure(null);
    return load(async (current) => {
      try {
        const next = await fetchReview(client, versionKey);
        if (current()) {
          setReview(next);
        }
      } catch (cause: unknown) {
        if (current()) {
          setReviewFailure(versionKey);
        }
        throw cause;
      }
    });
  }, [client, load, versionKey, attempt]);

  // 地図は**射影されている版だけ**引く(ADR-0044 決定5)。
  const graphIri = version !== null && isProjected(version.status) ? version.graph_iri : null;
  useEffect(() => {
    if (versionKey === null || graphIri === null) {
      return;
    }
    const name = versionKey.split("/")[0]!;
    setMapFailure(null);
    return load(async (current) => {
      try {
        // **`review` を付ける。** 付けないと、図を開いただけで全用語が「エージェント
        // に渡した」と数えられ、使われていない用語を探せなくなる(ADR-0018 補記2)。
        const [results, counted] = await Promise.all([
          client.post<SparqlResults>(`/namespaces/${name}/sparql`, { query: versionQuery(graphIri), purpose: "review" }),
          client.post<SparqlResults>(`/namespaces/${name}/sparql`, { query: versionCountQuery(graphIri), purpose: "review" }),
        ]);
        if (current()) {
          setContent({ key: versionKey, results, totalRows: readCount(counted) });
        }
      } catch (cause: unknown) {
        if (current()) {
          setMapFailure(versionKey);
        }
        throw cause;
      }
    });
  }, [client, load, versionKey, graphIri, attempt]);

  const act = useCallback(
    (action: ActionName, reason: string) => {
      if (versionKey === null) {
        return;
      }
      const [name, number] = versionKey.split("/") as [string, string];
      load(async (current) => {
        actionFailed.current = true;
        await client.post(`/namespaces/${name}/versions/${number}/${action}`, { reason });
        actionFailed.current = false;
        // **記録も読み直す。** 承認した版には、承認したときの差分を出す。
        // 古い記録のまま状態だけ変えると、「記録にありません」と誤って言う。
        const [listed, next] = await Promise.all([
          client.get<Version[]>(`/namespaces/${name}/versions`),
          fetchReview(client, versionKey),
        ]);
        if (current()) {
          setReview((before) => (before?.key === versionKey ? next : before));
          setVersions((before) => (before[0]?.namespace === name ? listed : before));
        }
      });
    },
    [client, load, versionKey],
  );

  // 断られた理由はカードの先頭に出る。押した場所からは見えないので、そこへ移す。
  useEffect(() => {
    if (error !== null && actionFailed.current) {
      actionFailed.current = false;
      errorBar.current?.focus();
    }
  }, [error]);

  // --- 地図 -------------------------------------------------------------------
  const shownReview = review !== null && review.key === versionKey ? review : null;
  const status = version?.status ?? null;
  const reviewed = useMemo(
    () => (shownReview === null || status === null ? null : reviewedDiff(status, shownReview.diff, shownReview.decisions)),
    [shownReview, status],
  );
  const diff = reviewed?.presentation ?? null;
  const changes = useMemo(() => changesOf(diff), [diff]);
  const unmeasured = diff !== null && changesUnmeasured(diff);
  const shownContent = content !== null && content.key === versionKey && graphIri !== null ? content : null;
  // **1 行も返らないのは「用語が無い」ではない。** ストアに載っていない版の
  // グラフを引いても、エラーではなく空が返る(不変条件10)。
  const notFound = shownContent !== null && shownContent.results.results.bindings.length === 0;
  // 差分が届いてから描く。先に描くと、色が付くときに図が作り直される。
  const map: OntologyMap | null = useMemo(
    () =>
      shownContent === null || notFound || diff === null
        ? null
        : toOntologyMap(shownContent.results, {
            keep: new Set(changes.keys()),
            removed: new Set("removedTerms" in diff ? diff.removedTerms : []),
            totalRows: shownContent.totalRows,
          }),
    [shownContent, notFound, diff, changes],
  );
  const focus = useMemo(() => (map === null ? [] : focusOf(map, selectedTerm)), [map, selectedTerm]);
  const terms = useMemo(
    () => (map === null ? NO_TERMS : new Map([...map.nodes, ...map.terms].map((t) => [t.id, t]))),
    [map],
  );
  const term = selectedTerm === null ? null : (terms.get(selectedTerm) ?? null);
  const palette = dark ? DARK_MAP : LIGHT_MAP;
  const listed = useMemo(() => {
    const words = filter.trim().toLowerCase();
    return map === null
      ? []
      : map.terms.filter((t) => words === "" || t.label.toLowerCase().includes(words) || t.id.toLowerCase().includes(words));
  }, [map, filter]);

  const selectTerm = useCallback((id: string | null) => {
    setSelectedTerm(id);
    card.current?.scrollTo({ top: 0 });
  }, []);
  // 戻ったら、選んでいた用語のボタンへ戻す。無ければレビューの先頭へ。
  const reviewPane = useRef<HTMLDivElement>(null);
  const returnTo = useRef<string | null>(null);
  const backToReview = useCallback(() => {
    returnTo.current = selectedTerm;
    selectTerm(null);
  }, [selectTerm, selectedTerm]);
  useEffect(() => {
    const id = returnTo.current;
    if (selectedTerm !== null || id === null) {
      return;
    }
    returnTo.current = null;
    const button = [...(reviewPane.current?.querySelectorAll<HTMLElement>("[data-term]") ?? [])].find(
      (b) => b.dataset["term"] === id && b.checkVisibility(),
    );
    (button ?? reviewPane.current)?.focus();
  }, [selectedTerm]);

  // 関数を state に入れるので、更新関数と取り違えられない形で渡す。
  // 凡例の注意書きは長さが変わる。**固定の余白では、下の場所が隠れる。**
  const corner = useRef<HTMLElement>(null);
  const [cornerHeight, setCornerHeight] = useState(0);
  useEffect(() => {
    const element = corner.current;
    if (element === null) {
      return;
    }
    const observer = new ResizeObserver(() => setCornerHeight(element.offsetHeight));
    observer.observe(element);
    return () => observer.disconnect();
  }, [map]);
  const insets = useMemo(
    () => (wide ? { ...WIDE_INSETS, bottom: Math.max(WIDE_INSETS.bottom, cornerHeight + 50) } : NARROW_INSETS),
    [wide, cornerHeight],
  );
  const receiveControls = useCallback((next: MapControls | null) => setControls(() => next), []);

  return (
    <div className={styles.page} style={{ backgroundColor: palette.sea }}>
      <header className={styles.header}>
        <div className={styles.island}>
          <Text className={styles.brand}>Ontology Accelerator</Text>
          {namespaces !== null && namespaces.length > 0 && (
            <>
              <Dropdown
                className={styles.picker}
                appearance="filled-darker"
                aria-label="名前空間"
                value={namespace === null ? "" : `${namespace.display_name} (${namespace.name})`}
                button={{ children: <span className={styles.picked}>{namespace === null ? "" : `${namespace.display_name} (${namespace.name})`}</span> }}
                selectedOptions={selectedNamespace ? [selectedNamespace] : []}
                onOptionSelect={(_, data) => setSelectedNamespace(data.optionValue ?? null)}
              >
                {namespaces.map((item) => (
                  <Option key={item.name} value={item.name} text={`${item.display_name} (${item.name})`}>
                    {item.display_name} ({item.name})
                  </Option>
                ))}
              </Dropdown>
              <Dropdown
                className={styles.version}
                appearance="filled-darker"
                aria-label="版"
                value={version === null ? "" : `${version.version} ${statusLabel(version.status)}`}
                button={{ children: <span className={styles.picked}>{version === null ? "" : `${version.version} ${statusLabel(version.status)}`}</span> }}
                selectedOptions={selectedVersion ? [selectedVersion] : []}
                onOptionSelect={(_, data) => setSelectedVersion(data.optionValue ?? null)}
              >
                {(version === null ? [] : [...versions].reverse()).map((item) => (
                  // Fluent UI は子が単一の文字列でないとき `text` を要求する。
                  <Option key={item.version} value={item.version} text={`${item.version} ${statusLabel(item.status)}`}>
                    {item.version} {statusLabel(item.status)}
                  </Option>
                ))}
              </Dropdown>
            </>
          )}
          {busy && <Spinner size="tiny" aria-label="読み込み中" />}
        </div>
        <div className={mergeClasses(styles.island, styles.account)}>
          <AccountMenu configured={AUTH_CONFIG !== null} account={account} onSignOut={signOut} busy={busy} />
        </div>
      </header>

      {/* 狭い画面では、図より先にレビューを置く。図は指の動きを自分で使うので、
          先にあると、その先の判断の欄へ進みにくい。 */}
      <main className={styles.card}>
        <div
          ref={card}
          className={styles.cardBody}
          onKeyDown={(event) => {
            if (event.key === "Escape" && term !== null) {
              backToReview();
            }
          }}
        >
        {error !== null && (
          <MessageBar ref={errorBar} tabIndex={-1} intent="error" layout="multiline">
            <MessageBarBody>
              <MessageBarTitle>{error instanceof ApiError ? `${error.status >= 500 ? "サーバーで失敗しました" : "受け付けられませんでした"} (HTTP ${error.status})` : "失敗しました"}</MessageBarTitle>
              <Prose>{error instanceof ApiError ? `${error.remedy} ${error.detail}` : error.message}</Prose>
              {error instanceof ApiError && error.status === 401 && AUTH_CONFIG !== null && ready && (
                <div className={styles.retry}>
                  <Button shape="circular" onClick={signIn}>
                    サインインし直す
                  </Button>
                  <Caption1 as="p" block>
                    認証のページへ移動します。書きかけの理由は消えるので、先に控えてください。
                  </Caption1>
                </div>
              )}
            </MessageBarBody>
          </MessageBar>
        )}
        {namespace !== null && namespace.retired_at !== null && (
          <MessageBar intent="warning" layout="multiline">
            <MessageBarBody>この名前空間は退役しています。内容を増やせません。</MessageBarBody>
          </MessageBar>
        )}

        {!ready ? (
          <SignInPrompt outcome={outcome} onSignIn={signIn} busy={busy || msal === null} />
        ) : namespaces !== null && namespaces.length === 0 ? (
          <div className={styles.empty}>
            <Title2 as="h1">参照できる名前空間がありません</Title2>
            <Body1>
              まだ作られていないか、あなたにロールが付いていません。名前空間の責任者か管理者に、ロールの付与を依頼してください。
            </Body1>
          </div>
        ) : namespace !== null && !busy && versions.length === 0 && error === null ? (
          <Title2 as="h1">この名前空間には、まだ版がありません</Title2>
        ) : version === null || reviewed === null || shownReview === null ? (
          reviewFailure !== null && reviewFailure === versionKey ? (
            <Button className={styles.retry} shape="circular" onClick={retry}>
              もう一度取得する
            </Button>
          ) : (
            error === null && <Spinner label="版を読み込んでいます" />
          )
        ) : (
          <>
            {term !== null && map !== null && (
              <TermDetail term={term} change={changes.get(term.id)} unmeasured={unmeasured} map={map} changeColors={palette.change} onSelect={selectTerm} onBack={backToReview} />
            )}
            {/* 用語を見ている間も、書きかけの理由を消さない。 */}
            <div ref={reviewPane} tabIndex={-1} className={term === null ? styles.review : styles.hidden}>
              <ReviewPanel
                key={versionKey}
                version={{
                  version: version.version,
                  status: version.status,
                  created_by: version.created_by,
                }}
                reviewed={reviewed}
                provenance={readProvenance(publishReason(shownReview.decisions))}
                context={{
                  principalId: principalIdFromToken(token),
                  requireTwoPersonApproval: namespace?.require_two_person_approval ?? true,
                }}
                onAct={act}
                busy={busy}
                terms={terms}
                onSelectTerm={selectTerm}
                changeColors={palette.change}
              />
              {map !== null && (
                <details className={styles.terms}>
                  <summary className={styles.termsSummary}>この版の用語 {map.terms.length} 件</summary>
                  <Input
                    type="search"
                    aria-label="用語を絞り込む"
                    placeholder="名前か IRI で絞り込む"
                    value={filter}
                    onChange={(_, data) => setFilter(data.value)}
                    style={{ width: "100%" }}
                  />
                  <ul className={styles.termsList}>
                    {listed.map((t) => (
                      <li key={t.id}>
                        <Button appearance="subtle" className={styles.termButton} data-term={t.id} onClick={() => selectTerm(t.id)}>
                          <span>
                            {t.label}
                            <Caption1 className={styles.hint}>
                              {KIND_LABELS[t.kind]}
                              {changes.has(t.id) ? `・${CHANGE_LABELS[changes.get(t.id)!]}` : ""}
                            </Caption1>
                          </span>
                        </Button>
                      </li>
                    ))}
                  </ul>
                  {listed.length === 0 && <Body1 className={styles.muted}>一致する用語がありません。</Body1>}
                </details>
              )}
            </div>
          </>
        )}
        </div>
      </main>

      {version !== null && (
        <div className={styles.map}>
          {map !== null && map.nodes.length > 0 ? (
            <Suspense fallback={<MapMessage>地図を読み込んでいます</MapMessage>}>
              <OntologyMapView
                map={map}
                changes={changes}
                palette={palette}
                focus={focus}
                onSelect={selectTerm}
                insets={insets}
                controls={receiveControls}
              />
            </Suspense>
          ) : graphIri === null ? (
            // **空の図を出さない**(ADR-0044 決定5)。
            <MapMessage>
              {version.status === "draft" ? (
                <Prose>{DRAFT_NOT_PROJECTED}</Prose>
              ) : (
                `${statusLabel(version.status)}の版は、地図に描けません。検索できる場所に載っていないためです。`
              )}
            </MapMessage>
          ) : map !== null ? (
            <MapMessage>この版には、地図に置ける用語(クラス・概念・語彙・個体)がありません。</MapMessage>
          ) : notFound ? (
            <MapMessage>
              この版の中身が、検索できる場所に見つかりませんでした。用語が無いという意味ではありません。
              {version.status === "superseded"
                ? "旧版は、設定によって外されています。"
                : "載せる処理が、まだ終わっていないことがあります。"}
            </MapMessage>
          ) : reviewFailure === versionKey ? (
            // 差分が無いまま描くと、変更された用語に印が付かず「変更なし」に見える。
            <MapMessage>差分を取得できなかったため、地図を描いていません。</MapMessage>
          ) : mapFailure === versionKey ? (
            <MapMessage action={<Button shape="circular" onClick={retry}>もう一度取得する</Button>}>
              地図の中身を取得できませんでした。
            </MapMessage>
          ) : (
            <MapMessage>地図を読み込んでいます</MapMessage>
          )}
        </div>
      )}

      {map !== null && map.nodes.length > 0 && (
        <aside ref={corner} className={styles.corner} aria-label="地図の見方と操作">
          <div className={styles.zoom} role="group" aria-label="地図の拡大と縮小">
            <Button className={styles.zoomButton} appearance="subtle" shape="circular" aria-label="縮小" onClick={() => controls?.zoomBy(1 / 1.4)}>
              −
            </Button>
            <Button className={styles.zoomButton} appearance="subtle" shape="circular" aria-label="拡大" onClick={() => controls?.zoomBy(1.4)}>
              ＋
            </Button>
            <Button className={styles.zoomButton} appearance="subtle" shape="circular" onClick={() => controls?.fit()}>
              全体
            </Button>
          </div>
          <Legend map={map} palette={palette} changed={new Set(changes.values())} partial={diff !== null && "truncated" in diff && diff.truncated} unmeasured={unmeasured} />
        </aside>
      )}
    </div>
  );
}

function MapMessage({ children, action }: { readonly children: ReactNode; readonly action?: ReactNode }) {
  const styles = useStyles();
  return (
    <div className={styles.mapMessage}>
      <Subtitle1 as="p" className={styles.mapMessageText} style={{ fontWeight: 400 }}>
        {children}
      </Subtitle1>
      {action}
    </div>
  );
}

function Legend({
  map,
  palette,
  changed,
  partial,
  unmeasured,
}: {
  readonly map: OntologyMap;
  readonly palette: MapPalette;
  readonly changed: ReadonlySet<TermChange>;
  /** 差分の一覧が切られている(印の付いていない変更がありうる)。 */
  readonly partial: boolean;
  /** 定義が変わった用語を調べていない。 */
  readonly unmeasured: boolean;
}) {
  const styles = useStyles();
  const kinds = new Set(map.nodes.map((n) => n.kind));
  const notices = [
    ...mapNotices(map),
    ...(partial ? ["差分の用語が多いため、印を付けたのは一部だけです。"] : []),
    ...(unmeasured ? ["定義が変わった用語は調べていないため、印を付けていません。変更が無いという意味ではありません。"] : []),
  ];
  return (
    <div className={styles.legend}>
      <ul className={styles.legendRow}>
        {kinds.has("class") && (
          <li className={styles.legendItem}>
            <span className={mergeClasses(styles.ring, styles.thin)} style={{ borderColor: palette.coast }} aria-hidden="true" />
            <Caption1>クラス</Caption1>
          </li>
        )}
        {(kinds.has("concept") || kinds.has("scheme")) && (
          <li className={styles.legendItem}>
            <span className={mergeClasses(styles.ring, styles.square)} style={{ borderColor: palette.coast }} aria-hidden="true" />
            <Caption1>概念と語彙</Caption1>
          </li>
        )}
        {(["added", "modified", "deprecated"] as const)
          .filter((name) => changed.has(name))
          .map((name) => (
            <li key={name} className={styles.legendItem}>
              <span
                className={mergeClasses(styles.ring, name === "deprecated" && styles.dashed)}
                style={{ borderColor: palette.change[name] }}
                aria-hidden="true"
              />
              <Caption1>
                {CHANGE_MARKS[name]} {CHANGE_LABELS[name]}
              </Caption1>
            </li>
          ))}
        {kinds.has("removed") && (
          <li className={styles.legendItem}>
            <span className={mergeClasses(styles.ring, styles.dashed)} style={{ borderColor: palette.change.deprecated }} aria-hidden="true" />
            <Caption1>
              {REMOVED_MARK} {KIND_LABELS.removed}
            </Caption1>
          </li>
        )}
        <li>
          <Caption1 className={styles.muted}>
            場所 {map.nodes.length} 件、つながり {map.edges.length} 本
          </Caption1>
        </li>
      </ul>
      {notices.map((notice) => (
        // **黙って切らない**(ADR-0044 決定5)。
        <Caption1 as="p" block key={notice}>
          {notice}
        </Caption1>
      ))}
    </div>
  );
}
