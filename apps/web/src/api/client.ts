/**
 * Core API への呼び出し(ADR-0044 決定9)。
 *
 * トークンの取得と保管は MSAL が行う(ADR-0045)。ここは渡された物を付けるだけ。
 *
 * # 401 を黙って空にしない
 *
 * トークンが無い/期限切れのときに空の一覧を出すと、**「名前空間が 1 つも
 * 無い」と読まれる**。`ApiError` にして理由と対処を画面へ運ぶ。
 */

const DEFAULT_BASE_URL = "/api";

/** API が返した失敗。**状態コードを捨てない。** */
export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly detail: string,
    readonly path: string,
  ) {
    super(`${path} -> HTTP ${status}: ${detail}`);
    this.name = "ApiError";
  }

  /**
   * 運用者への対処。
   *
   * **「失敗しました」で終わらせない** — 401 と 403 は対処が違う。
   */
  get remedy(): string {
    switch (this.status) {
      case 401:
        return (
          "サインインしていないか、期限が切れています。サインインし直してください" +
          "(ローカル開発で `AUTH_MODE=disabled` ならサインインは要りません)。"
        );
      case 403:
        return (
          "権限が足りません。名前空間のロール(data-analyst < data-steward < maintainer < owner)" +
          "か、`platform-admin` アプリロールが必要です。"
        );
      case 404:
        return "対象が見つかりません。名前空間名と版を確認してください。";
      case 409:
        // 四眼原則で断られたときも 409 が返る。**再読み込みでは解決しない。**
        return (
          "いまの状態では、この操作ができません。自分が公開した版なら、別の人が承認します。" +
          "ほかの人が先に操作していたら、画面を再読み込みしてください。"
        );
      case 413:
        return "対象が大きすぎます。範囲を絞ってください。";
      case 422:
        return "内容が受け付けられませんでした。詳細を読んで直してください。";
      case 502:
        return "外部の依存(トリプルストア・モデル・ソース DB)に届きませんでした。";
      default:
        return "詳細を読んで対処してください。";
    }
  }
}

export interface ClientOptions {
  readonly baseUrl?: string;
  /** `null` ならトークンを送らない(`AUTH_MODE=disabled` 用)。 */
  readonly token?: string | null;
  /**
   * 401 を受けたときに、トークンを取り直す。取れなければ `null`。
   *
   * アクセストークンは 1 時間ほどで切れる。取り直さないと、理由を書いている
   * 間に切れて、書いた物ごと失う。
   */
  readonly refreshToken?: () => Promise<string | null>;
  /** テストから差し替える。 */
  readonly fetchImpl?: typeof fetch;
}

/**
 * 型を付けた薄い呼び出し口。
 *
 * **薄いままにしておく。** 判断は `src/review/` の純粋関数に置く
 * (ADR-0044 決定6)。
 */
export class ApiClient {
  private readonly baseUrl: string;
  /** 取り直したときだけ入れ替わる。**同じ主体の、新しい期限の物である。** */
  private token: string | null;
  private readonly refreshToken: (() => Promise<string | null>) | undefined;
  private readonly fetchImpl: typeof fetch;

  constructor(options: ClientOptions = {}) {
    this.baseUrl = (options.baseUrl ?? DEFAULT_BASE_URL).replace(/\/+$/u, "");
    this.token = options.token ?? null;
    this.refreshToken = options.refreshToken;
    this.fetchImpl = options.fetchImpl ?? globalThis.fetch.bind(globalThis);
  }

  /** トークンを差し替えた新しいクライアントを返す(**状態を持たせない**)。 */
  withToken(token: string | null): ApiClient {
    return new ApiClient({
      baseUrl: this.baseUrl,
      token,
      refreshToken: this.refreshToken,
      fetchImpl: this.fetchImpl,
    });
  }

  get hasToken(): boolean {
    return this.token !== null && this.token.length > 0;
  }

  async get<T>(path: string, query?: Record<string, string | undefined>): Promise<T> {
    return this.request<T>("GET", path, { query });
  }

  async post<T>(
    path: string,
    body?: unknown,
    query?: Record<string, string | undefined>,
  ): Promise<T> {
    return this.request<T>("POST", path, { body, query });
  }

  private async request<T>(
    method: string,
    path: string,
    options: { body?: unknown; query?: Record<string, string | undefined> },
  ): Promise<T> {
    const url = new URL(`${this.baseUrl}${path}`, globalThis.location?.origin ?? "http://localhost");
    for (const [key, value] of Object.entries(options.query ?? {})) {
      if (value !== undefined) {
        url.searchParams.set(key, value);
      }
    }

    const send = (): Promise<Response> => {
      const headers: Record<string, string> = {};
      if (this.token) {
        headers["Authorization"] = `Bearer ${this.token}`;
      }
      if (options.body !== undefined) {
        headers["Content-Type"] = "application/json";
      }
      return this.fetchImpl(url.toString(), {
        method,
        headers,
        body: options.body === undefined ? undefined : JSON.stringify(options.body),
      });
    };

    let response = await send();
    // 401 は処理の前に断られているので、POST を送り直しても二重に実行されない。
    // **取り直すのは 1 度だけ。** 新しいトークンでも 401 なら、そのまま伝える。
    if (response.status === 401 && this.refreshToken) {
      const fresh = await this.refreshToken();
      if (fresh !== null) {
        this.token = fresh;
        response = await send();
      }
    }

    if (!response.ok) {
      throw new ApiError(response.status, await readDetail(response), path);
    }
    if (response.status === 204) {
      return undefined as T;
    }
    return (await response.json()) as T;
  }
}

/**
 * 失敗の理由を取り出す。
 *
 * **本文が JSON でなくても落ちない。** プロキシや ingress が HTML を
 * 返すことがある(そのとき理由が読めないことを隠さない)。
 */
async function readDetail(response: Response): Promise<string> {
  try {
    const body: unknown = await response.json();
    if (typeof body === "object" && body !== null) {
      const detail = (body as Record<string, unknown>)["detail"];
      if (typeof detail === "string") {
        return detail;
      }
      return JSON.stringify(detail ?? body);
    }
    return String(body);
  } catch {
    return "(応答の本文を読めませんでした)";
  }
}
