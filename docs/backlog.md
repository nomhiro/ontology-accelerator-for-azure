# バックログ

**タスクの現在の状態は [GitHub Issues](https://github.com/nomhiro/ontology-accelerator-for-azure/issues) が正本である。**
このファイルはID・出典・判断履歴・Issueリンクの索引。
方針は [`docs/roadmap.md`](roadmap.md)、設計判断は [`docs/adr/`](adr/)、
開発手順は [`CONTRIBUTING.md`](../CONTRIBUTING.md) にある（[ADR-0052](adr/0052-issue-based-development.md)）。

Issue索引への移行: 2026-10-04（`P4-10`）。以下の旧状態・実測の履歴は2026-09-13までの記録であり、
**以後の進捗を二重記録しない**。未検証・未決・任意課題もIssueへ対応させている。

## 使い方

- **ID は変えない。** コミットメッセージや ADR から参照するため
- **ID・出典・判断履歴・Issueリンクが変わったら同じコミットで索引を更新する。** 着手・ブロック・再開・完了の状態はIssueへ記録し、ここへ二重記録しない
- 各タスクの **出典** は「なぜこのタスクが存在するか」を示す。後から来た人が背景を辿れるようにするため
- 過去の完了記録は削除しない。新しい完了はIssue/PRで記録する。部分対応で閉じない
- 新しい発見はまずIssue化し、ID・出典・リンクを索引に追加する。脆弱性は公開せず `SECURITY.md` に従う

現在の状態: Issueのopen/closedと `status:in-progress` / `status:blocked`、コメントを確認する。
見送りは根拠を残して `wontfix`、重複は既存Issueへリンクして `duplicate`。
範囲: `scope:required` / `scope:optional`。任意・条件付き課題を必須マイルストーンに入れない。
現在の優先: `priority:high` / `priority:medium` / `priority:low`。
旧表の `Critical` / `高` / `中` / `低` は履歴の表記である。

件数・Phaseの検算は各Issueの直接割当で行う。移行時のGitHub再取得では、
milestoneの集計カウンターと直接割当が食い違ったため、集計表示だけで判断しない。
出典・確認結果は移行Issue（[`P4-10`](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/44)）の検証記録に残す。

---

## Issue索引

[着手可能な必須・高優先度](https://github.com/nomhiro/ontology-accelerator-for-azure/issues?q=is%3Aissue+is%3Aopen+label%3Ascope%3Arequired+label%3Apriority%3Ahigh+-label%3Astatus%3Ablocked+-label%3Astatus%3Ain-progress)
 / [ブロック中](https://github.com/nomhiro/ontology-accelerator-for-azure/issues?q=is%3Aissue+is%3Aopen+label%3Astatus%3Ablocked)
 / [任意・条件付き](https://github.com/nomhiro/ontology-accelerator-for-azure/issues?q=is%3Aissue+label%3Ascope%3Aoptional)
 / [マイルストーン](https://github.com/nomhiro/ontology-accelerator-for-azure/milestones)。

追跡用: [[TRACK-01] 残作業のIssue索引（必須・任意・残検証）](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/52)。
**状態はリンク先のIssueで確認する。** 下の必須/任意は範囲の分類であって状態ではない。
必須27件・任意/条件付き24件（移行作業1件を含む）。任意課題は必須マイルストーンに含めない。
設計判断Issueの採用後に実装を残す場合は、独立Issueと新しい索引行を追加する。

| ID | 課題 | Issue | 範囲 | 出典 |
|---|---|---|---|---|
| `P2A-21` | デプロイ済みオリジンでWebのサインインを検証する | [#3](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/3) | 必須 | [`docs/backlog.md`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/backlog.md) [`P2A-21`](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/3)、[ADR-0045](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0045-web-auth.md)。localhost登録の確認はデプロイ済みWebの往復を証明しない。 |
| `P3-03` | Metric Serviceの責務と業務メトリクスを定義する | [#4](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/4) | 必須 | [`docs/backlog.md`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/backlog.md) [`P3-03`](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/4)、[`docs/roadmap.md`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/roadmap.md)、[ADR-0020](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0020-health-metrics.md)。既存health指標との違いが未確定。 |
| `P3-04` | Context Managerの宛先選択とオーケストレーションを実装する | [#1](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/1) | 必須 | [`docs/backlog.md`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/backlog.md) [`P3-04`](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/1)、[`docs/roadmap.md`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/roadmap.md)、[ADR-0046](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0046-virtual-knowledge-graph.md) / [ADR-0050](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0050-vector-search-in-postgres.md)。語彙と実データは別の宛先である。 |
| `P3-06` | 任意のPurviewコネクタの採用範囲を決める | [#5](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/5) | 任意/条件付き | [`docs/backlog.md`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/backlog.md) [`P3-06`](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/5)、[ADR-0007](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0007-no-purview-dependency.md)。Purviewを必須依存にしない。 |
| `P3-07` | OntopをContainer Appsへ展開する | [#2](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/2) | 必須 | [`docs/backlog.md`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/backlog.md) P3-07の事前実測、[ADR-0046](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0046-virtual-knowledge-graph.md)。ローカルVKGは完了、ACA配布は未実装。 |
| `P3-09` | 定義と実データの乖離を定期実行して通知する | [#6](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/6) | 必須 | [`docs/backlog.md`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/backlog.md) [`P3-09`](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/6)、[`P3-05`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/backlog.md#L2596)、[ADR-0047](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0047-definition-data-divergence.md)。報告APIは実装済み、定期実行は無い。 |
| `P3-10` | 用語検索の規模と索引の効果を実測する | [#7](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/7) | 必須 | [`docs/backlog.md`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/backlog.md) [`P3-10`](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/7)、[ADR-0050](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0050-vector-search-in-postgres.md)。212行ではSeq Scanで、索引の存在しか確認できていない。 |
| `P3-11` | 承認済み版と埋め込みの更新漏れを検出する | [#10](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/10) | 必須 | [`docs/backlog.md`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/backlog.md) [`P3-11`](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/10)、[ADR-0050](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0050-vector-search-in-postgres.md)決定4。古いbuilt_from_versionでもvector_availableが真になる。 |
| `P3-13` | Cognitive Services作成の外部ブロックを再確認する | [#12](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/12) | 必須 | [`docs/backlog.md`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/backlog.md) [`P3-13`](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/12)。2026-09-13、Azure preflightの715-123420で作成が拒否された。 |
| `P4-01` | productionプロファイルと昇格・DB運用手順を整備する | [#14](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/14) | 必須 | [`docs/backlog.md`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/backlog.md) [`P4-01`](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/14)、[`docs/roadmap.md`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/roadmap.md)、[ADR-0002](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0002-triple-store-as-rebuildable-projection.md) / [ADR-0011](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0011-database-privilege-separation.md)。minimal構成は本番ハードニングの証明ではない。 |
| `P4-02` | 可観測性とAPI・VKGの負荷限界を検証する | [#8](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/8) | 必須 | [`docs/backlog.md`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/backlog.md) [`P4-02`](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/8)、[`P3-01`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/backlog.md#L2432) / [`P3-05`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/backlog.md#L2596) / [`P3-08`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/backlog.md#L2693)、[`P2A-08`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/backlog.md) / [`P2A-14`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/backlog.md)、[`P2B-12`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/backlog.md)、[ADR-0024](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0024-namespace-delete-locking.md) / [ADR-0047](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0047-definition-data-divergence.md) / [ADR-0048](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0048-vkg-access-log.md)。 |
| `P4-07` | awesome-azdへ申請する | [#11](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/11) | 必須 | [`docs/backlog.md`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/backlog.md) [`P4-07`](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/11)、[`docs/roadmap.md`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/roadmap.md)。外部掲載申請は未実施。 |
| `P4-08` | v0.1.0のリリース条件を確定して公開する | [#9](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/9) | 必須 | [`docs/backlog.md`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/backlog.md) [`P4-08`](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/9)。GitHub releaseは無く、Python/Webは0.0.1、azd templateは0.1.0。 |
| `P4-09` | 公開文書とUIの状態・名称・検証範囲を現行へ揃える | [#13](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/13) | 必須 | [`docs/backlog.md`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/backlog.md) [`P4-09`](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/13)、[ADR-0051](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0051-display-name.md)。README/architecture/packages/api/READMEには実装済みを未実装とする記述が残る。 |
| `P2A-23` | Webレビュー・グラフ・ローカルMSALを実ブラウザで検証する | [#20](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/20) | 必須 | [`docs/backlog.md`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/backlog.md) [`P2A-03`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/backlog.md#L1085) / [`P2A-04`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/backlog.md) / [`P2A-20`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/backlog.md#L960)、[ADR-0044](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0044-review-ui.md) / [ADR-0045](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0045-web-auth.md)。純関数とlocalhost URI登録では描画・認証往復は未確認。 |
| `P2A-24` | platform-adminのない別主体の実機403を確認する | [#17](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/17) | 必須 | [`docs/backlog.md`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/backlog.md) P2A-09の実機未検証項目、[ADR-0014](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0014-namespace-rbac.md)。手元の管理者トークンでは拒否経路を確認できていない。 |
| `P2A-25` | MCP認可の発見メタデータとクライアント互換性を決める | [#16](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/16) | 任意/条件付き | [ADR-0012](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0012-mcp-to-core-api-authentication.md)の未解決事項。Protected Resource Metadata/WWW-Authenticate discoveryのフル対応は未着手。 |
| `P2A-26` | 実エージェントからMCPへ認証接続する手順を実証する | [#15](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/15) | 必須 | [ADR-0012](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0012-mcp-to-core-api-authentication.md)の未解決事項。verify-mcp-auth.shによる実トークンE2Eとエージェント製品での設定を区別する。 |
| `P2A-27` | MCP固有スコープが必要になった場合のOBO移行を設計する | [#21](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/21) | 任意/条件付き | [ADR-0012](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0012-mcp-to-core-api-authentication.md)。現行は検証した呼出元トークンを転送する。別スコープを必要とする実要求は未確定。 |
| `P2A-28` | 名前空間ロール管理UIの採用範囲を決める | [#18](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/18) | 任意/条件付き | READMEの未実装項目、[ADR-0014](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0014-namespace-rbac.md)。ロールAPIは実装済み、管理UIは別の課題。 |
| `P2A-29` | PostgreSQL以外のスキーマ検出の採用範囲を決める | [#22](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/22) | 任意/条件付き | [ADR-0041](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0041-source-schema-scan.md)、[`docs/architecture.md`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/architecture.md)。VKGのSQL Serverドライバ同梱はスキーマ検出対応の証拠ではない。 |
| `P2A-30` | Blob文書取り込みとLLMメタデータ強化の採用範囲を決める | [#19](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/19) | 任意/条件付き | [`docs/architecture.md`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/architecture.md)の構想と[ADR-0041](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0041-source-schema-scan.md) / [ADR-0043](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0043-ontology-proposal.md)のmetadata-only・draft生成の境界。 |
| `P2B-24` | audit_eventsを厳密な追記専用にするか決める | [#24](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/24) | 任意/条件付き | [ADR-0011](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0011-database-privilege-separation.md)の未解決事項。UPDATE禁止とprojected_at等の更新要件を整理する必要がある。 |
| `P2B-25` | reconcileの内容相違検出と保持整合を設計する | [#29](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/29) | 任意/条件付き | [ADR-0013](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0013-reconcile-repairs-observed-divergence.md)の未解決事項。既定グラフの存在は別版の内容ではないことを証明しない。 |
| `P2B-26` | Entraグループへの名前空間ロール付与を設計する | [#30](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/30) | 任意/条件付き | [ADR-0014](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0014-namespace-rbac.md)の未解決事項。グループOIDをprincipal_idへ入れるだけでは入れ子/解決を扱えない。 |
| `P2B-27` | 同一人物の複数IDと四眼原則の扱いを決める | [#25](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/25) | 任意/条件付き | [ADR-0014](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0014-namespace-rbac.md)の未解決事項。同じ人がuser/service principal等の複数識別子を持つ場合の別人判定。 |
| `P2B-28` | 用語責任者への問い合わせ・通知経路を決める | [#23](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/23) | 任意/条件付き | [ADR-0015](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0015-term-owners.md) / [ADR-0040](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0040-term-owner-not-an-approval-gate.md)。責任者の解決は実装済み、実際に届けるメール/Teams/Issue等は未決。 |
| `P2B-29` | 用語責任者の一括付与と責任者別逆引きを設計する | [#27](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/27) | 任意/条件付き | [ADR-0015](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0015-term-owners.md)の未解決事項。一括運用とprincipal別の用語一覧は既存単一用語APIとは別。 |
| `P2B-30` | 廃止された用語の責任者を保持する方針を決める | [#28](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/28) | 任意/条件付き | [ADR-0015](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0015-term-owners.md) / [ADR-0017](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0017-deprecation-lifecycle.md)の未解決事項。廃止後の問い合わせ先と履歴の扱いが未決。 |
| `P2B-31` | 廃止参照・クエリ本文警告・推移的後継の拡張を判断する | [#26](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/26) | 任意/条件付き | [ADR-0017](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0017-deprecation-lifecycle.md)の残る問い。mapping先の生死とRDF結果の警告は[ADR-0030](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0030-mapping-target-lifecycle.md) / [ADR-0038](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0038-rdf-deprecation-warning.md)で実装済み。 |
| `P2B-32` | 意味的差分の制約強弱・正規化・推論後比較を判断する | [#38](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/38) | 任意/条件付き | [ADR-0016](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0016-semantic-diff.md)の未解決事項。modifiedの強化/緩和、空白ノードの島ごとの正規化、推論後差分。 |
| `P2B-33` | PROV-Oのページングと監査IRI参照方式を決める | [#34](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/34) | 任意/条件付き | [`docs/backlog.md`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/backlog.md) [`P2A-07`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/backlog.md) / [`P2A-17`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/backlog.md)、[ADR-0026](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0026-provenance-export.md) / [ADR-0036](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0036-jsonld-serialization.md)。期間分割とurn採用の先に残る問い。 |
| `P2B-34` | 名前空間横断の監査・アクセス照会の認可を設計する | [#35](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/35) | 任意/条件付き | [ADR-0006](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0006-ontology-versioning-and-audit.md) / [ADR-0018](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0018-context-access-log.md)、[`P2B-11`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/backlog.md)。単一名前空間の監査APIは完了、全体照会の認可は未決。 |
| `P2B-35` | GRAPH句で参照した版のアクセス記録を設計する | [#36](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/36) | 任意/条件付き | [ADR-0018](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0018-context-access-log.md)の未解決事項。既定グラフの版の記録とGRAPHで読む版は異なる。 |
| `P2B-36` | term_accessを保持中イベントから再構築する経路を設計する | [#32](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/32) | 任意/条件付き | [ADR-0018](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0018-context-access-log.md)の未解決事項。集約表の再構築口は無い。 |
| `P2B-37` | 保持期間の既定値・参照中版・draftの運用方針を決める | [#33](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/33) | 任意/条件付き | [ADR-0010](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0010-approval-and-projection.md) / [ADR-0018](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0018-context-access-log.md) / [ADR-0019](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0019-retention-policy.md)。SUPERSEDED_RETAIN、ログ保持、namespace別policy、参照中版、rejected/draftの問いが残る。 |
| `P2B-38` | 外部承認システム連携の採否と統制を決める | [#31](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/31) | 任意/条件付き | [ADR-0010](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0010-approval-and-projection.md)の未解決事項。Webhook/ポーリング等の外部連携は未決。 |
| `P2B-39` | 健全性の用語別鮮度・時系列・閾値・横断集計を判断する | [#37](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/37) | 任意/条件付き | [ADR-0020](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0020-health-metrics.md)の未解決事項。単時点healthは実装済み。 |
| `P2B-40` | 利用者オントロジーの推論検査と不完全警告の運用を決める | [#39](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/39) | 任意/条件付き | [`docs/backlog.md`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/backlog.md) [`P2B-01`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/backlog.md)、[ADR-0005](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0005-reasoner-boundary.md) / [ADR-0021](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0021-owl-reasoning-in-ci.md) / [ADR-0028](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0028-no-entailment-projection.md)。サンプルのELK CIは完了、利用者のTTLへの経路と不完全警告UXは別。 |
| `P2B-41` | 想定質問のrdflib/Fuseki差と病的クエリの打切りを検証する | [#40](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/40) | 必須 | [`docs/backlog.md`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/backlog.md) [`P2B-14`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/backlog.md)、[ADR-0022](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0022-competency-question-sets.md)。承認時rdflibと射影後Fusekiの差、重いクエリの安全な打切りが未確認。 |
| `P3-14` | 実モデルの埋め込み検索とAzure PostgreSQL拡張を検証する | [#47](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/47) | 必須 | [`docs/backlog.md`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/backlog.md) [`P3-02`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/backlog.md#L2511) / [`P3-13`](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/12)、[ADR-0050](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0050-vector-search-in-postgres.md)。実装完了だが実埋め込みモデルのE2Eとazure.extensionsの動的/再起動要否は未確認。 |
| `P3-15` | SQL ServerのVKG照会と乖離検出を実機確認する | [#42](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/42) | 必須 | [`docs/backlog.md`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/backlog.md) [`P3-01`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/backlog.md#L2432) / [`P3-05`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/backlog.md#L2596)、[ADR-0046](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0046-virtual-knowledge-graph.md) / [ADR-0047](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0047-definition-data-divergence.md)。mssql-jdbcは同梱したが実確認はPostgreSQLのみ。 |
| `P4-10` | Issueベース開発とClaude/Copilot共通指示へ移行する | [#44](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/44) | 必須 | 利用者の残作業全件Issue化依頼とCopilot対応の追加レビュー。現行backlog正本と[`CLAUDE.md`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/CLAUDE.md)だけの指示を移行する。 |
| `P4-11` | Copilotクラウドエージェントの開発環境を用意する | [#45](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/45) | 必須 | Issue移行時の追加レビュー。.github/workflows/copilot-setup-steps.ymlは未作成。指示ファイル対応と環境再現は別。 |
| `P4-12` | Dev Containerと並行作業の環境再現性を確認する | [#43](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/43) | 必須 | [`.devcontainer/devcontainer.json`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/.devcontainer/devcontainer.json)、[`justfile`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/justfile)、[`docker-compose.yml`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docker-compose.yml)、[`packages/api/tests/conftest.py`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/packages/api/tests/conftest.py)。ローカルのクリーン Dev Container と2つのCompose作業面で手順・DB分離を確認。ツール版固定とポート転送の改善は [P4-19 / #56](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/56) に分離。 |
| `P4-13` | CIのpaths-filterを検査対象の依存関係へ揃える | [#41](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/41) | 必須 | [`.github/workflows/ci.yml`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/.github/workflows/ci.yml)。[`scripts/setup-app-role.py`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/scripts/setup-app-role.py)だけの変更ではpython jobが走らず、test_setup_app_role_cli.pyは同スクリプトを読む。 |
| `P4-14` | mainの保護・必須CI・レビューのマージ方針を決める | [#46](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/46) | 必須 | Issue移行時のGitHub API確認。mainはBranch not protected、repository rulesetsは0件。[ADR-0053](adr/0053-main-branch-protection.md)で方針決定。設定は別途承認後。常時実行の集約checkは[P4-20 / #60](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/60)が前提。 |
| `P4-15` | 共通検査コマンドとWindows/Linuxの手順を揃える | [#49](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/49) | 必須 | [`justfile`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/justfile)、AGENTS.md、CI。check-allはWeb/全シェル等を含まず、up-vkgのstdin '<'はPowerShellとの互換性が未確認。 |
| `P4-16` | 2つ目のNode workspace packageのライセンス検査を確認する | [#50](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/50) | 必須 | [`docs/backlog.md`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/backlog.md) [`P4-03`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/backlog.md)、[ADR-0049](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0049-license-scanning-in-ci.md)、[`scripts/check-licenses.py`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/scripts/check-licenses.py)。pnpm licenses listはapps/webから実行し別packageは未検証。 |
| `P4-17` | Java依存・コンテナ基盤のライセンス検査範囲を決める | [#51](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/51) | 任意/条件付き | [ADR-0049](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/adr/0049-license-scanning-in-ci.md)決定6、[`docs/third-party-licenses.md`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/third-party-licenses.md)。現行自動検査はJava/基盤imageを意図的に範囲外としている。 |
| `P4-18` | GitHub ActionsのSHA固定とDependabot更新方針を整備する | [#48](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/48) | 必須 | [`docs/backlog.md`](https://github.com/nomhiro/ontology-accelerator-for-azure/blob/6b1ecd89c76ec943e3b0e4e13ee4817f7390d585/docs/backlog.md) P4-07補足、[ADR-0054](adr/0054-github-actions-sha-pinning.md)。 |
| `P4-19` | Dev Containerのツール版とサービス転送ポートを固定する | [#56](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/56) | 必須 | [P4-12 / #43](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/43) の実測で確認した、未追跡のDev Container lockfile、未固定の初期化ツール、ComposeとforwardPortsの不一致を扱う。 |
| `P4-20` | paths-filter対応のmain必須CI集約checkを追加する | [#60](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/60) | 必須 | [P4-14 / #46](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/46)、[ADR-0053](adr/0053-main-branch-protection.md)。7つの条件付きjobの正当なskipと必要jobの未実行を区別する、常時実行・fail-closedの集約checkが存在しない。 |

### 表外の候補・追加レビューの対応表

完了タスクの残検証と未決事項も、次のようにIssueまたは除外へ対応させた。
同じIssueに統合した候補も、それぞれ受け入れ条件/対象へ含める。

| 棚卸し候補 | 対応 |
|---|---|
| ローカルMSALの対話的往復 | [`P2A-23` / #20](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/20) |
| レビュー・承認・グラフの実ブラウザ描画と操作 | [`P2A-23` / #20](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/20) |
| platform-adminを持たない別主体が実環境で403になること | [`P2A-24` / #17](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/17) |
| 実モデルでの埋め込み・API/MCP検索E2E | [`P3-14` / #47](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/47) |
| Azure PGのazure.extensionsが動的か、再起動が必要か | [`P3-14` / #47](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/47) |
| SQL Serverでの照会・乖離検出 | [`P3-15` / #42](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/42) |
| 大規模テーブルの照会・ASK/COUNTコスト | [`P4-02` / #8](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/8) |
| VKGイベント量・保持期間の適正 | [`P4-02` / #8](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/8) |
| 2つ目のNodeパッケージがライセンス検査に入るか | [`P4-16` / #50](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/50) |
| Java依存・コンテナ基盤のライセンス検査範囲 | [`P4-17` / #51](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/51) |
| ActionsのSHA固定とDependabotの方針 | [`P4-18` / #48](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/48) |
| Dev Containerのツール版・サービス転送ポート | [`P4-19` / #56](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/56) |
| Protected Resource Metadata/WWW-Authenticateの発見経路 | [`P2A-25` / #16](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/16) |
| Foundry等の実エージェントからの認証接続手順 | [`P2A-26` / #15](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/15) |
| 固有スコープが必要な場合のMI/FICによるOBO移行 | [`P2A-27` / #21](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/21) |
| 複数運用者へのontology_owner付与手順 | [`P4-01` / #14](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/14) |
| audit_eventsのUPDATE禁止を厳密化するか | [`P2B-24` / #24](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/24) |
| 既定グラフの内容相違の検出 | [`P2B-25` / #29](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/29) |
| 保持ポリシーと修復対象の整合 | [`P2B-25` / #29](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/29) |
| 高頻度修復を異常として通知 | [`P4-02` / #8](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/8) |
| Entraグループと入れ子グループ対応 | [`P2B-26` / #30](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/30) |
| 同一人物の複数IDと四眼原則 | [`P2B-27` / #25](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/25) |
| 責任者への通知経路 | [`P2B-28` / #23](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/23) |
| 用語の一括付与と責任者別逆引き | [`P2B-29` / #27](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/27) |
| 廃止された用語の責任者を残すか | [`P2B-30` / #28](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/28) |
| 別名前空間の廃止用語への参照 | [`P2B-31` / #26](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/26) |
| 結果が空でもクエリ本文中の廃止IRIを警告 | [`P2B-31` / #26](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/26) |
| 推移的な後継A→B→Cの解決 | [`P2B-31` / #26](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/26) |
| 制約の強化/緩和の分類 | [`P2B-32` / #38](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/38) |
| 空白ノードの島ごとの正規化 | [`P2B-32` / #38](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/38) |
| 推論後の意味的差分 | [`P2B-32` / #38](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/38) |
| PROV-Oのページング | [`P2B-33` / #34](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/34) |
| 監査IRIのdereference方針 | [`P2B-33` / #34](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/34) |
| 名前空間横断の監査・アクセス照会 | [`P2B-34` / #35](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/35) |
| GRAPH句で参照した版の解決 | [`P2B-35` / #36](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/36) |
| term_accessをイベントから再構築する口 | [`P2B-36` / #32](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/32) |
| ログ保持期間・SUPERSEDED_RETAIN既定値とガイド | [`P2B-37` / #33](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/33) |
| 参照中の版の保持 | [`P2B-37` / #33](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/33) |
| 名前空間別ポリシーを持つか | [`P2B-37` / #33](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/33) |
| rejected/draftのライフサイクル | [`P2B-37` / #33](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/33) |
| 外部承認システムとの連携 | [`P2B-38` / #31](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/31) |
| 用語単位の再承認の古さ | [`P2B-39` / #37](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/37) |
| 指標の時系列、閾値・警告、名前空間横断集計 | [`P2B-39` / #37](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/37) |
| 利用者のオントロジーに対する推論検査の経路 | [`P2B-40` / #39](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/39) |
| 「不完全」の警告が読み流される問題 | [`P2B-40` / #39](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/39) |
| rdflib/Fusekiの判定差と病的なクエリの打ち切り | [`P2B-41` / #40](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/40) |
| 本番のロック待ちタイムアウト | [`P4-02` / #8](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/8) |
| ストア応答全体がメモリに載る | [`P4-02` / #8](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/8) |
| PostgreSQL以外のスキーマ検出 | [`P2A-29` / #22](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/22) |
| Blob文書取り込みとLLMメタデータ強化 | [`P2A-30` / #19](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/19) |
| 名前空間ロールの管理画面 | [`P2A-28` / #18](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/18) |
| 状態説明・未解決の問い・MCP監査等の古い記述 | [`P4-09` / #13](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/13) |
| Claude/Copilot共通指示 | [`P4-10` / #44](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/44) |
| Copilotクラウド環境セットアップ | [`P4-11` / #45](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/45) |
| クラウド環境の制約と復旧手順 | [`P4-11` / #45](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/45) |
| Dev Container/Codespacesの再現性 | [`P4-12` / #43](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/43) |
| CI paths-filterの検査漏れ | [`P4-13` / #41](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/41) |
| mainの保護とマージ条件 | [`P4-14` / #46](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/46)、[ADR-0053](adr/0053-main-branch-protection.md) |
| paths-filter対応のmain必須CI集約check | [`P4-20` / #60](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/60) |
| PRテンプレートの証拠欄 | [`P4-10` / #44](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/44) |
| 共通の検査入口と説明 | [`P4-15` / #49](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/49) |
| 作業面とDBの隔離 | [`P4-12` / #43](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/43) |
| バージョン・リリース整合 | [`P4-08` / #9](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/9) |
| パッケージ文書・公開HTMLの古い説明 | [`P4-09` / #13](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/13) |
| スキル・カスタムエージェント移植 | 除外: 共有 .claude agents/skills は現状存在しない。個人環境のスキルを共有要件にしない |

### 重複起票しないもの

| 候補 | 判断・根拠 |
|---|---|
| principalTypeのazd変数連携 | 解決済み: infra/main.parameters.jsonにAZURE_PRINCIPAL_TYPE連携がある。P1-11の古い補足だけで再起票しない |
| 責任者管理・MSAL導入・PROV系譜・idtyp | 実装/判断済み: ADR-0015/0027/0035/0045。残る実機確認は別Issueで追跡 |
| マッピング先の生死・退役・RDF廃止警告 | 解決済み: ADR-0030/0032/0037/0038。旧文書の矛盾はP4-09へ |
| SHACLのpattern/datatype/maxCount/class・property path | ADR-0047で受け入れた対象外。乖離報告のconclusiveを保つ。無条件に機能実装必須としない |
| DESCRIBE/空白ノードラベル/NULL/呼出主体依存指標 | ADR-0034/0037/0039/0047で明記した制約。測れなかったことを成功扱いしない |
| 品質点数ゲート・AIによる矛盾判断・全社単一ontology | 見送り: ADR-0009。下の見送り履歴を保持する |
| IRI削除/再利用・owl:equivalentClass領域統合・含意射影 | 却下: ADR-0017/0023/0028。今回のIssue化で復活させない |
| Purview必須化・HermiT同梱・Smithy契約 | 却下: ADR-0004/0005/0007。任意機能の採否とは区別する |

---

## 今すぐ着手すべきもの

**ここから末尾の状態表・補足は移行前の履歴である。**
旧「未着手」や「未解決」の記述から着手可否を判断せず、上のIssue索引から最新状態を確認する。
古い記述が後続ADR/実装で解決されている場合は重複起票しない。

**Phase 1 は全 22 件が完了した（2026-09-09）。Phase 2 も完了した（2026-09-13）。**
現在は Phase 3 を進めている（`P3-01` と `P3-02` が完了。**実データを実体化せずに
SPARQL で引ける**ようになり、**用語を自然文で探せる**ようになった）。

Phase 2 で完了したもの: `P2A-05`（SHACL 検証）/ `P2A-06`（名前空間 RBAC と四眼原則）/ `P2A-09`（`platform-admin` の設定の自動化。**2026-09-13 に実機確認済み**）/ `P2A-12`（CI が「緑なのに何も検証していない」状態を作らないようにした）/ `P2B-01`（OWL 推論器を CI へ）/ `P2B-02`（保持ポリシー）/ `P2B-03`（廃止のライフサイクル）/ `P2B-04`（用語単位の責任者）/ `P2B-05`（アクセスログ）/ `P2B-06`（健全性指標）/ `P2B-07`（想定質問の CI 実行）/ `P2B-08`（`reason` の記録と参照）/ `P2B-09`（意味的差分の計算）/ `P2B-11`（監査を読み出す API）/ `P2B-10`（領域間マッピング）/ `P2A-10`（スクリプトの cp932 出力）/ `P2A-08`（結果件数の上限の強制）/ `P2A-11`（パスパラメータ名の統一）/ `P2A-13`（`FUSEKI_PORT` が CLI に届かない）/ `P2B-12`（削除と公開の競合）/ `P2B-14`（想定質問をデプロイ済みの名前空間に紐づける）/ `P2A-07`（監査証跡の PROV-O 表現）/ `P2A-15`（何から編集したかの記録）/ `P2B-15`（導出された含意を射影するかの決定 → **射影しない**）/ `P2B-16`（受け入れ基準の出自の検査）/ `P2B-18`（マッピング先の生死）/ `P2B-17`（マッピングを射影するかの決定 → **射影せず Turtle で書き出す**）/ `P2B-19`（名前空間の退役）/ `P2B-20`（孤児のマニフェスト）/ `P2A-14`（`CONSTRUCT` / `DESCRIBE`）/ `P2A-16`（主体の種別の記録）/ `P2A-17`（監査証跡の JSON-LD 表現）/ `P2B-21`（廃止された先を指すマッピングを指標に出す）/ `P2B-23`（RDF の結果への廃止警告）/ `P2B-22`（束縛が無い結果の行数）/ `P2B-13`（承認 API と状態遷移。**最後の判断は「責任者を承認の条件にしない」**）/ `P2A-01`（顧客 DB のスキーマ自動発見。**実データを 1 行も読まない**）/ `P2A-19`（スキャンの定期実行。**既定で動かない**）/ `P2A-02`（LLM によるオントロジー候補生成。**候補は `draft` にしか入らない**）/ `P2A-03` / `P2A-04`（Web のレビュー・承認とグラフ可視化。**「計算できなかった」を「変更が無い」と同じ見た目にしない**）/ `P2A-20`（Web の MSAL 認証。**後回しにした理由が誤っていた**）。

**柱 B は全件完了した（2026-09-12）。柱 A も、費用が発生しない実装はすべて完了した（2026-09-12、`P2A-01`）。**

Phase 3 で完了したもの: `P3-01`（Ontop VKG。**宛先を間違えると 0 件が返ることを実測したので、宛先を URL で分けた**）/ `P3-05`（定義と実データの乖離検出。**pyshacl を実データに当てず、形から SPARQL の探りを組み立てる**）/ `P3-08`（仮想グラフのアクセスログ。**`NULL` = オントロジーへの照会にして、既存の行の意味を変えなかった**）/ `P3-02`（用語のベクトル検索。**Azure AI Search を採らず、正本の PostgreSQL に載せて追加費用 $0 にした**）。

**下の表に残っているのは `P2A-21` と `P3-07`、そして `P3-02` の実機確認の 3 件である**（Phase 3 の残り `P3-03` / `P3-04` / `P3-06` / `P3-09`〜`P3-11` と Phase 4 は別表にある）。**どれもローカルで検証できない**（デプロイ窓が必要）。判断だけで進めると「緑なのに何も検証していない」状態を作る。

| ID | 内容 | 何が要るか |
|---|---|---|
| ~~`P2A-02`~~ | ~~LLM によるオントロジー候補生成（OWL/SHACL）~~ | **完了（2026-09-13 に実機確認）。実モデルが 1 回目で検証を通った** |
| ~~`P2A-19`~~ | ~~スキャンの定期実行（ACA Job）~~ | **完了（2026-09-13 に実機確認）。ジョブが 33 秒で `Succeeded`** |
| ~~`P2A-09`~~ | ~~`platform-admin` アプリロールの**実機確認**~~ | **完了（2026-09-13）。ただし 4 項目のうち 1 つ（403 になるか）は別の主体が必要で未確認** |
| ~~`P2A-18`~~ | ~~`idtyp: "user"` が実トークンに乗るかの確認~~ | **完了（2026-09-13）。乗る** — [ADR-0035 補記1](adr/0035-actor-type.md) |
| ~~`P2A-03`~~ | ~~Web でのレビュー・承認フロー~~ | **完了（2026-09-13、[ADR-0044](adr/0044-review-ui.md)）** |
| ~~`P2A-04`~~ | ~~グラフ可視化~~ | **完了（2026-09-13）** |
| ~~`P2A-20`~~ | ~~Web の認証を MSAL にする~~ | **完了（2026-09-13、[ADR-0045](adr/0045-web-auth.md)）。後回しにした理由が誤っていた** — localhost の登録にデプロイ窓は要らなかった |
| `P2A-21` | デプロイ済みオリジンでの Web のサインイン | **デプロイ窓（課金）。** Static Web Apps のホスト名が provision 後にしか分からない |
| ~~`P2A-22`~~ | ~~ロックファイルが 2 つある（npm と pnpm）~~ | **完了（2026-09-13）。由来を確認して消した** — **MCP の修正コミットに紛れ込んだ副産物**だった |
| ~~`P3-01`~~ | ~~Ontop VKG（R2RML 管理 + 仮想グラフの照会）~~ | **完了（2026-09-13、[ADR-0046](adr/0046-virtual-knowledge-graph.md)）。ローカルの docker で実機確認した** |
| `P3-07` | Ontop を Container Apps へ載せる | **デプロイ窓（課金）。** **1 ソース = 1 インスタンス**を Bicep でどう表現するかの設計が要る |
| `P3-02` | ~~用語のベクトル検索~~ → **実装は完了。実モデルでの確認だけが残る** | **デプロイ窓（課金）。2026-09-13 に 1 回開けたが `Microsoft.CognitiveServices` の preflight が Azure 側の異常アクティビティ検知で拒否され、検証できなかった**（下記 `P3-13`）。`azure.extensions` が動的か静的かも同じ窓で確かめる必要がある |
| ~~`P3-08`~~ | ~~仮想グラフの照会をアクセスログに残す~~ | **完了（2026-09-13、[ADR-0048](adr/0048-vkg-access-log.md)）。`NULL` = オントロジーへの照会にして既存の行の意味を変えなかった** |
| ~~`P3-05`~~ | ~~定義と実データの乖離検出~~ | **完了（2026-09-13、[ADR-0047](adr/0047-definition-data-divergence.md)）。探りを実物の Ontop で確認した** |

**`P2A-01` で「メタデータだけを読む」を構造で固定した。** 発行する SQL は `ontology_core.scan.CATALOG_QUERIES` の 5 本に限られ、**テストが「`pg_catalog` / `information_schema` 以外を参照していないこと」を機械的に検査する**（[ADR-0041](adr/0041-source-schema-scan.md) 決定3）。`P2A-02` がこのカタログを LLM のプロンプトへ流すので、**実データが混ざったら消せない**のがその理由である。

**デプロイ窓は 2026-09-13 に開けて閉じた。9 項目すべて確認した**
（`azd up` 14 分 46 秒 / 検証 約 7 分 / `azd down --purge` 26 分 56 秒。
**撤収は副作用で確認した** — `az group exists` が false、Key Vault と
Cognitive Services の論理削除も残っていない）。結果は
[デプロイ窓の実機確認](#デプロイ窓の実機確認完了2026-09-13)にある。

**窓で確かめられなかったことは 1 つある。** `platform-admin` を持たない主体が
403 になることは、**別の主体を用意しない限り確かめられない**（手元のトークンには
ロールが付いている）。ローカルのテストでは確認済みだが、**実機では「確かめた」と
書かない**。

**次に窓が必要なのは `P2A-21` と `P3-07` である。** 前者は Static Web Apps の
ホスト名が provision 後にしか分からないため、後者は Ontop を ACA に載せる
ためである。**`P3-07` は設計が先である** — 「1 ソース = 1 インスタンス」を
Bicep でどう表現するかが決まっていない。確かめられることを下にまとめておく
（窓は高いので 1 回で取りきる）。

| 何を | どのタスク |
|---|---|
| デプロイ済みオリジンを `spa` のリダイレクト URI として登録して、サインインできるか | `P2A-21` |
| `azd deploy` が `VITE_ENTRA_CLIENT_ID` をビルド時に渡すか（**未確認**） | `P2A-21` |
| `platform-admin` を持たない主体が 403 になるか（要: 2 つ目の主体） | `P2A-09` |
| Ontop が内部 ingress で立ち、マッピングを API から取って起動するか | `P3-07` |
| **Entra トークン認証のソースで仮想グラフを立てられるか**（**未検証**） | `P3-07` |

---

## 完了した Critical（判断の履歴として残す）

### `P2B-C1` マニフェストの schema が食い違い、ローダが全名前空間をスキップしていた

**状態: 完了（2026-09-12）。出典: `P2B-19` の設計のためにローダを読んでいて気づき、実測で確認した。**

`containers/fuseki/lib/validate.sh` の `validate_manifest_json` が `.schema == 1` を要求していたのに、`_build_manifest`（Python）は **ADR-0019（`P2B-02`）以降 `"schema": 2` を書いていた**。

```
$ . containers/fuseki/lib/validate.sh
$ validate_manifest_json '{"schema":2,"namespace":"x","versions":[]}' ; echo $?
1        # ← 拒否される
```

**帰結**: ローダは `_state.json` が「不正な形式」だと判断し、`build_tdb` が `continue` で**その名前空間を丸ごとスキップする**。マニフェストは全名前空間に書かれているので、**レプリカを作り直すとストアが空になる**。`POST /admin/reconcile` は手動なので、回すまでクエリは静かに 0 行を返し続ける。

**不変条件1（トリプルストアは再構築可能な射影である）の前提が成り立っていなかった。** ADR-0002 が設計の中心に置いた「いつでも作り直せる」が、この間だけ嘘だった。

**なぜ誰も気づかなかったか**: シェル側のテストが **`schema 1` のマニフェストしか食わせていなかった**。`validate.test.sh` は schema 2 で `manifest_projection_for_version` と `projection_targets` を検査していたが、**`validate_manifest_json` には schema 2 を渡していなかった**。`load-snapshot.test.sh` のスタブも schema 1 だった。**書き手が実際に出す形を読み手に食わせるテストが 1 本も無かった。**

**直したこと**:

- `MANIFEST_SCHEMAS="1 2"` を宣言し、`validate_manifest_json` はこの集合と照合する。**`schema` が数値であることも要求する**（`jq -r` は `"2"` と `2` を同じ出力にするので、型を見ないと壊れたマニフェストが通る）
- **未知の（新しい）schema は拒否する。** そのマニフェストが運んでいる指示を知らないまま射影すると「新しい指示を黙って無視した射影」になる。`skip:unknown-status-*` と同じ方針である
- **その代わり、安全に関わる指示を新しい schema にだけ載せない。** 古いローダが無視すると事故になるものは既存の欄で表現する（`P2B-19` の退役が `projection` の `skip:` を使うのはこの理由）
- `validate.test.sh` に **schema 2 を受理する / 未知の schema を拒否する / 文字列の schema を拒否する**の 3 件を足した
- `load-snapshot.test.sh` のスタブを **schema 2（書き手が実際に出す形）**に変えた
- **`packages/api/tests/test_manifest_contract.py` を足した。** `_build_manifest` の `schema` が `validate.sh` の許可リストに入っていることを、**シェルのソースを読んで**検査する。値をテストに書き写さないのが要点で、書き写すとシェル側を直し忘れても通ってしまう（今回とまったく同じ形になる）

**教訓**: **言語の境界をまたぐ契約は、両側にテストを書くだけでは守られない。** 型検査も lint も境界を越えないので、「**両者が同じ値を見ていること**」を直接検査する必要がある。

**副産物**: Python の `pathlib.write_text` が Windows で LF を CRLF に変え、Alpine の `sh` が `illegal option -` で落ちた。CLAUDE.md に記録した。


### `P1-C1` 既定グラフに全バージョンが載り、新旧の定義が同時に返る

- **状態**: 完了(2026-09-05、`P1-15` / `P1-16` と同一ラウンドで実装)
- **優先**: **Critical**
- **Phase**: 1（欠陥修正）
- **内容**: ローダが `approved/<namespace>/` の全 TTL を各名前付きグラフへ読み込み、`tdb2:unionDefaultGraph = true` のため既定グラフが全バージョンの和集合になる。`GRAPH` 句なしのクエリで矛盾する定義が同時に返る
- **実測**（2026-09-01）:
  ```
  公開: 1.0.0 (上位 20%) / 2.0.0 (上位 10%)
  GRAPH 句なしのクエリ → 両方が返る (2 件)
  ```
- **なぜ Critical**: (1) 2 つ目の版を公開した瞬間から発生する (2) エラーにならず静かに両方返る (3)「AI に正しい定義を渡す」という製品の中核目的に直接反する
- **完了条件**: 既定グラフが常に単一の版を指すこと。2 版を公開した状態で `GRAPH` 句なしのクエリが 1 件だけ返す統合テストを追加し、**修正前のコードで落ちることを確認**してから直す
- **出典**: [ADR-0009](adr/0009-ontology-operations.md) 決定 2。ADR-0006 が決定した保持ポリシーの実装漏れ
- **設計**: [ADR-0010](adr/0010-approval-and-projection.md) 決定 6 で確定。`unionDefaultGraph` をやめ、承認済み現行版を既定グラフにも読み込む
- **完了メモ**（2026-09-05）: `containers/fuseki/config.ttl` / `containers/fuseki/templates/config-tdb2` / `load-snapshot.sh` の `write_assembler` から `unionDefaultGraph` を削除。`ProjectionService.approve` が既定グラフへ `put_default_graph`（GSP の `?default`）で PUT する(丸ごと置き換わるため前の承認済み版は自動的に消える)。2 版を approve した状態で `GRAPH` 句なしのクエリが 1 件だけ返ることを実物の Fuseki に対して実証(`packages/api/tests/test_state_projection.py::test_p1_c1_two_approved_versions_default_graph_returns_exactly_one`)。修正前のコード・旧イメージで 2 件返ることも実測済み(報告参照)
- **関連**: `P1-C2`（同じローダを触る）、**`P1-15` / `P1-16` と同一ラウンドで実装する**

### `P1-C2` publish 前に TTL の構文検証をしていない

- **状態**: 完了(2026-09-06)
- **優先**: 高
- **Phase**: 1（欠陥修正）
- **内容**: `rdflib` は `packages/core` の依存に入っているが**使用 0 ファイル**。TTL は解析されずに Blob（正本）へ書かれる。壊れた TTL は正本に入り、その後 `put_graph` で失敗する。失敗は握り潰される設計（正しい）ため呼び出し元には成功が返り、`reconcile` は永久に失敗し続ける。さらに `P1-C1` の 409 ガードにより名前空間を削除できない
- **完了条件**: `publish` が Blob へ書く**前**に rdflib で解析し、失敗を 422 で返す。壊れた TTL を投入するテストを追加
- **完了メモ**（2026-09-06）: `packages/core/src/ontology_core/turtle.py` に
  `validate_turtle` / `TurtleSyntaxError` を新設。`ProjectionService.publish` は
  Blob への最初の書き込み(`put_version`)より前にこれを呼ぶ(`asyncio.to_thread`
  経由。rdflib の解析は同期・CPU バウンドで、20MB の TTL で実測約 18.5 秒
  かかるため、イベントループを塞がないよう別スレッドに逃がした)。
  `routers/versions.py` は `TurtleSyntaxError` を 422 にマップ(`AutoVersionError`
  と同じ形)。**rdflib の解析エラーは型が一貫していない**ことを実測で確認した
  ── ブリーフの例(`ex:A a` のような述語だけで終わる入力)は
  `rdflib.plugins.parsers.notation3.BadSyntax` ではなく `IndexError` になり、
  未終端の文字列リテラルは `AssertionError` になる。特定の例外型に絞ると検証を
  すり抜けるため、`validate_turtle` は `Exception` を広く捕まえて
  `TurtleSyntaxError` に正規化する(`packages/core/tests/test_turtle.py` で
  3 つの経路それぞれを固定)。Blob に何も書かれないこと・PostgreSQL に行が
  無いことを `test_projection.py` / `test_versions_router.py` で明示的に確認
  (修正前のコードでは両方とも書かれてしまうことを実際に確認してから直した)
- **出典**: 2026-09-01 の実装調査（`rdflib` 使用 0 ファイル）

---

## この修正が残した論点

### `P1-15` 未承認の版が射影される

- **状態**: 完了(2026-09-05、`P1-C1` / `P1-16` と同一ラウンドで実装)
- **優先**: 高
- **Phase**: 1（`P1-C1` と同じ族）
- **内容**: `publish` が版を `draft` として記録するようになった（誰も承認していないのに
  `approved` と記録する状態を解消した）。**しかし射影の挙動は変えていない**ため、
  未承認の版がそのまま Fuseki に載り、エージェントが未承認の定義を受け取りえる。
  Blob のプレフィックスが `approved/` であることも実態と食い違っている
- **設計**: [ADR-0010](adr/0010-approval-and-projection.md) で確定。**射影先を分けて解く**
  - `approved`（現行 1 版）→ 既定グラフ + 名前付きグラフ
  - `in-review` → 名前付きグラフのみ（レビュアが `GRAPH` 句で検証できる）
  - `draft` → 射影しない
  - `superseded` → 保持ポリシーの範囲で名前付きグラフのみ
  - ローダへは Blob 上の `versions/<ns>/_state.json` で状態を渡す（ローダは PostgreSQL を見ない）
  - Blob プレフィックスを `approved/` → `versions/` に改名
- **完了条件**: エージェント（`GRAPH` 句なし）が承認済み現行版だけを見ること、
  レビュア（`GRAPH` 句あり）が `in-review` の版を検証できることを統合テストで実証
- **完了メモ**（2026-09-05）: Blob プレフィックスを `versions/` に改名(全箇所は
  コミットの diff を参照)。`ProjectionService.publish` は Fuseki に触れず
  Blob(TTL) + PostgreSQL + マニフェストのみ書く。`submit`/`approve`/`reject` を
  実装し、状態ごとに射影先を分けた(`packages/api/tests/test_state_projection.py`、
  `test_approval.py` で実証)。ローダ(`load-snapshot.sh`)はマニフェスト
  (`versions/<ns>/_state.json`)を見て版ごとに名前付きグラフ/既定グラフへの
  読み込みを判断するよう書き換えた
- **出典**: 2026-09-03 の `publish` の status 修正。修正が新たに生んだ論点として記録
- **関連**: `P1-C1` / `P1-16` と同一ラウンドで実装する

### `P1-16` 最小の承認 API（submit / approve / reject）

- **状態**: 完了(2026-09-05、`P1-C1` / `P1-15` と同一ラウンドで実装)
- **優先**: 高
- **Phase**: 1（`P1-15` の前提）
- **内容**: `publish` が `draft` しか作らないため、承認する手段が無いと `publish` が
  書き込み専用の操作になる。[ADR-0010](adr/0010-approval-and-projection.md) 決定 1・3 の
  最小実装が必要
  ```
  POST /namespaces/{ns}/versions/{v}/submit   draft → in-review
  POST /namespaces/{ns}/versions/{v}/approve  in-review → approved（前の approved を自動 superseded）
  POST /namespaces/{ns}/versions/{v}/reject   in-review → draft（reason 必須）
  ```
- **Phase 1 の制約**（**`P2A-06` で解消。2026-09-09**）: 実装当時は名前空間 RBAC が
  未実装で、**認証済みの呼び出し元が誰でも承認できた**。`approved_by` の記録は正しいが
  強制が無い状態で、README にもそう明記していた。現在は `approve` / `reject` に
  `maintainer` 以上を要求し、四眼原則も既定で有効である（[ADR-0014](adr/0014-namespace-rbac.md)）。
  責任者（`P2B-04`）は引き続き未実装
- **完了条件**: 状態遷移が `audit_events` に記録され、`approved_by` / `approved_at` が
  書かれること。`approve` が前の承認済み版を `superseded` にすること
- **完了メモ**（2026-09-05）: `routers/versions.py` に `submit`/`approve`/`reject` を
  追加(権限は強制しない。README に明記)。不正な遷移は 409、存在しない版は 404、
  `reject` の空 `reason` は 422。`approve` は前の `approved` を自動で `superseded`
  にし、`audit_events` に `submitted`/`approved`/`rejected`/`superseded` を記録する
  (`packages/api/tests/test_approval.py`、`test_versions_router.py`)
- **出典**: [ADR-0010](adr/0010-approval-and-projection.md) の「受け入れるコスト」
- **関連**: `P1-C1` / `P1-15` と同一ラウンド。本格版は `P2B-13`

### `P1-17` reject の名前付きグラフ削除が失敗すると回収経路が無い

- **状態**: **完了**（2026-09-06。[ADR-0010 補記1](adr/0010-approval-and-projection.md)）
- **優先**: 低
- **Phase**: 1(`P1-16` の実装中に発見)
- **内容**: `reject` は `draft` に戻す際、`submit` で射影済みの名前付きグラフを
  `delete_graph`(GSP DELETE)で外す。この削除自体が失敗した場合(Fuseki
  一時障害等)、`draft` は `VersionRepository.unprojected()` の対象外
  (ADR-0010 決定5)なので、`reconcile()` はこの版を拾わない。つまり
  名前付きグラフの内容が消えずに残留し続け、`GRAPH` 句で審査済みのはずの
  却下版が見え続ける可能性がある。実害は限定的(既定グラフには影響しない。
  `GRAPH` 句を明示したレビュア・監査経路のみ)だが、自動回収する手段が無い
- **完了条件**: `reconcile()` が「`draft` かつ名前付きグラフが射影されたことがある
  (`projected_at` が過去に設定されていた形跡)」版を検出し、`delete_graph` を
  再試行できるようにする。現状のスキーマには「かつて射影されていたか」を
  区別する列が無いため、列追加を含めた設計が必要
- **実装は完了条件と違う方法を取った（2026-09-06）**: **列を追加せず、
  ストアに実際にあるグラフと正本を突き合わせる**形にした。
  `reconcile` が `list_graphs(dataset)`（SPARQL の
  `SELECT DISTINCT ?g WHERE { GRAPH ?g { ?s ?p ?o } }`）でグラフ一覧を取り、
  `draft` 以外の版の `graph_iri` と比較して、
  「自分たちの IRI 接頭辞に一致し、かつ正本が求めていない」グラフを削除する。
  - **なぜ変えたか**: 列追加案はマイグレーションが必要な上、`reject` 以外の
    原因で生じた乖離（ストアの部分的な巻き戻し、手動操作）を拾えない。
    実際にあるものと正本を比較する方が原因に依存せず強い
  - 接頭辞に一致しないグラフは `foreign_graphs` として**報告するだけで削除しない**
    （`GRAPH_IRI_BASE` 変更後の古いグラフや持ち込みストアの別用途のグラフを
    消さないため）。削除してよい根拠の違いは ADR-0010 補記1 に書いた
  - 追加したテスト7件。**FakeStore に対する4件は修正前に落ちることを確認してから
    実装した**（残留グラフの回収 / `in-review`・`approved` のグラフを消さない /
    接頭辞外のグラフは報告のみ / 削除失敗でも reconcile を止めない）。
    残り3件は新しい経路そのものの検証:
    - 実物の Fuseki に対する `list_graphs` の検証（`test_state_projection.py`）。
      **クエリが既定グラフを名前付きグラフとして返さないことを実測で確認した**
      （返してしまうと reconcile が既定グラフを残留と誤判定する）
    - 実物の Fuseki に対する残留グラフの回収
    - `list_graphs` の応答形式エラーが `SparqlStoreError` に包まれること（不変条件4）
  - `uv run pytest` 131 → **138 件**（実物の Fuseki に対する2件と応答形式の1件を含む）
- **出典**: 2026-09-05 の `P1-16` 実装時に発見(`ProjectionService.reject` の
  コメント参照)。直さず記録のみ
- **関連**: `P1-16`

### `P2B-13` 承認 API と状態遷移

- **状態**: **完了**（2026-09-12）
- **優先**: 高
- **Phase**: 2（柱 B）
- **内容**: `OntologyVersionStatus` は `draft` / `in-review` / `approved` / `superseded` の
  4 状態を定義しているが、**到達可能なのは `draft` だけ**（他は 0 箇所で未使用）。
  状態遷移を動かす API と、`approved_by` / `approved_at` を書く経路が必要
- **[ADR-0010](adr/0010-approval-and-projection.md) で決定済み**: 状態遷移、承認の粒度（版単位）、
  `superseded` は自動、承認の実体は API に置く（UI・外部システムはそれを叩く）、Git ベースは却下
- **Phase 2 でやること**: `P1-16` の最小実装に**権限の強制**を足す
  - ~~四眼原則（提案者と承認者を別人にする。設定で無効化可能）~~ → **`P2A-06` で完了**（2026-09-09。`namespaces.require_two_person_approval`、既定有効）
  - ~~名前空間 RBAC との統合~~ → **`P2A-06` で完了**（`approve` / `reject` は `maintainer` 以上）
  - ~~**残り**: 責任者のみが `approve` できる~~ → **`ADR-0040` で「条件にしない」と決めた**（2026-09-12）。**どちらの分岐も悪い**ためである — 責任者がいない用語を含む版を承認できなくすれば**人質**（ADR-0030 決定7 が却下した形）、責任者がいなければ誰でも承認できるとすれば**不変条件11 が最も避けたい形**になる。「全用語の責任者」は版単位の承認（ADR-0010 決定2）と噛み合わず（50 用語なら50 人）、「1 人でよい」は `maintainer` 以上を既に要求しているので**制約が増えていない**。さらに、責任者は `maintainer` が付け替えられる（ADR-0015 決定5）ので、条件にすると**責任者の付与が承認権限の付与になる**（不変条件13 が「混ぜるな」と言っているのはこの形）。代わりに**差分レビューで問い合わせ先を返す**（ADR-0015 が「得られるもの」に挙げていて未実装だった約束）
- **ADR-0010 が未決として残した問い**: 保持ポリシーの既定値、却下された `draft` の扱い、
  廃止（用語単位）と `superseded`（版単位）の関係、外部承認システムとの連携の具体形
- **出典**: 2026-09-03 の実装調査（`DRAFT` / `IN_REVIEW` / `SUPERSEDED` が 0 箇所）

---

### `P1-21` マニフェスト取得不可・不正な名前空間のスキップ制御に自動テストが無い

- **状態**: **完了**（2026-09-06。`containers/fuseki/load-snapshot.test.sh`）
- **優先**: 中
- **Phase**: 1
- **内容**: `P1-18` で状態別の振り分け（`projection_targets`）は純粋関数化してテストしたが、
  **その手前の「マニフェストが取得できない・不正な名前空間を丸ごとスキップし、
  ローダ全体は落とさない」制御フロー**（`build_tdb` / `fetch_manifest`）は未検証。
  `validate_manifest_json` 自体はテスト済みだが、それを使う側の制御は対象外だった
- **経緯**: `P1-18` のバックログ記載に含めていたが、controller が書いたブリーフで
  範囲外に指定したため未達になった。**controller の不整合**であり、実装者が
  エスカレーションして分割することになった
- **完了条件**: マニフェスト取得失敗・不正 JSON の名前空間がスキップされ、
  **他の名前空間の読み込みが継続する**ことを再実行可能な形で検証する
- **実装した内容（2026-09-06）**: `containers/fuseki/load-snapshot.test.sh`（新規）。
  **関数を source せず、`curl` と `tdb2.tdbloader` をスタブに差し替えて
  スクリプトを丸ごと実行する**ブラックボックステストにした
  - **なぜ source しないか**: 検証対象は「curl の失敗と `set -eu` の相互作用」を
    含む制御フローそのものであり、純粋関数に切り出せる性質のものではない。
    ローダ本体を書き換えずに検証できる形を選んだ（本体の構造変更は Azure 実機で
    しか最終確認できず、費用が発生する）
  - 4 つの名前空間で検証する: マニフェスト正常 / 取得失敗（curl が 22 で終了）/
    JSON が壊れている / Blob にある版がマニフェストに載っていない（読み込む版 0 件）
  - 検証項目14件。**ローダ全体が成功で終わること**、正常な名前空間の assembler が
    書かれること、不備のある3つの assembler が書かれないこと、理由がログに出ること、
    **既定グラフへの読み込みがちょうど1回**であること（複数版が載ると `P1-C1` の
    Critical が再来する）、スキップした名前空間が `tdbloader` に渡らないこと
  - **変異テストでテストの有効性を確認した**: 不正マニフェストの `continue` を
    外すと 3 件が NG になる（うち1件は「既定グラフへの読み込みが2回」）。
    通るだけのテストではないことを実測で確かめてから採用した
  - CI（`shell` ジョブ）と `CLAUDE.md` の検証コマンドに追加した。
    **`jq` が必要**なので、jq が無い環境（Windows）では docker 経由で回す
- **関連**: `P1-19`（スキップの可視化）と同じ経路を触るので、合わせて1ラウンドにする

### `P1-22` スキップの理由がログから失われた

- **状態**: **完了**（2026-09-06。`projection_targets` が `skip:<理由>` を返す）
- **優先**: 中
- **Phase**: 1
- **内容**: `P1-18` で振り分けを純粋関数に切り出した結果、`build_namespace_tdb` に
  判断が無くなり、**「superseded だからスキップ」と「マニフェストに無いからスキップ」を
  区別する情報がその場に無くなった**。旧コードは理由別にログを出していた
- **なぜ重要**: 「なぜスキップされたか」が失われると、このプロジェクトが繰り返し
  戦っている「静かに間違う」に近づく
- **対応方針**: `reconcile` 側で拾うのではなく、**`projection_targets` の出力に理由を
  含める**（例: `skip:superseded-retain-0` / `skip:not-in-manifest`）。判断を1箇所に
  保ったまま、呼び出し元が理由をログに出せる
- **実装した内容（2026-09-06）**: `projection_targets` の契約を
  「空文字 = スキップ」から **`skip:<理由>`** に変えた。理由の値は
  `superseded-retain-0` / `not-in-manifest` / `unknown-status-<状態>`
  - **`unknown-status-<状態>` を足した。** 将来 API 側が新しい状態を導入したとき、
    ローダが黙って読み込まないのではなく状態名を添えて言えるようにするため
    （推測して読み込むことは絶対にしない）
  - **空文字は返さない契約にした。** 空文字だと呼び出し元でうっかり未設定の
    変数と区別が付かず、「静かに読み込まれない」状態に戻る。`build_namespace_tdb`
    側は `named` / `named default` / `skip:*` 以外を受け取ったら
    「呼び出し規約の違反」として異常をログに出してその版を諦める
  - テスト3件（修正前に落ちることを確認済み）
- **出典**: 2026-09-06 の実装者の自己申告

### `P1-23` テスト後に `just migrate` が DuplicateTableError で失敗する

- **状態**: **完了**（2026-09-06。フィクスチャが `alembic_version` を head で stamp する）
- **優先**: 低
- **Phase**: 1
- **内容**: `packages/api/tests/conftest.py` の session フィクスチャが
  `Base.metadata.create_all` でテーブルを作るが、**`alembic_version` を stamp しない**。
  そのためテストを実行した後に `just migrate` すると既存テーブルに当たって失敗する
- **なぜ重要**: 「テストを回してから `just migrate`」という自然な順序で貢献者が踏む。
  テストには影響しない（フィクスチャが毎回 drop_all → create_all する）ので害は
  限定的だが、初見では原因が分からない
- **対応方針**: フィクスチャで `alembic stamp head` 相当を行うか、README に
  `just clean` を先に実行する旨を書く
- **実装した内容（2026-09-06）**: `session` フィクスチャが `create_all` の後に
  `alembic_version` を head で stamp する。head は**ハードコードせず**
  alembic のスクリプトから読む（マイグレーションを追加したときに古い値を
  黙って stamp しないため）
  - **修正前に実際に再現させてから直した**: テスト実行後は `alembic_version`
    テーブルが存在せず、`just migrate` が DuplicateTableError で失敗する。
    修正後は同じ手順で成功する（`alembic_version` に `03fff5e0d815` が入る）
  - 回帰テスト1件。**stamp を外すと落ちることも確認した**
  - `alembic_version` は `Base.metadata` に無いため `drop_all` の対象外。
    フィクスチャで毎回 head に揃える（冪等）
- **出典**: 2026-09-06 の実装者の報告

### `P1-20` TTL のサイズ上限が解析コストに対して大きすぎる

- **状態**: **完了**（2026-09-06。上限を 5,000,000 文字に下げた）
- **優先**: 中
- **Phase**: 1
- **内容**: `PublishRequest` は `max_length=20_000_000`（20MB）を許すが、rdflib の
  解析コストは**約 1.0 秒/MB**（controller が実測: 0.12MB→0.11秒、1.27MB→1.30秒。
  実装者の 20MB→18.5秒と整合）。20MB の入力は**約20秒スレッドを占有する**
- **なぜ重要**: `asyncio.to_thread` でイベントループは塞がないが、スレッドプールを
  占有する経路になる。認証が必要な API なので外部からの無認証 DoS ではないが、
  上限値としては大きすぎる
- **対応方針**: 実オントロジーの規模を踏まえて上限を下げる（数 MB 程度が妥当か）。
  上限を超える投入を別の経路（非同期ジョブ）に回す設計も選択肢
- **実装した内容（2026-09-06）**: `MAX_TURTLE_LENGTH = 5_000_000` を
  `routers/versions.py` に定数として置き、根拠（実測値と占有時間の見積り）を
  同じ場所にコメントで残した
  - 5MB を選んだ理由: オントロジーの定義（クラス・プロパティ・制約）は実データを
    含まないため、企業のドメイン1つ分でも Turtle で数百 KB に収まる。
    5MB（約5秒）は実用上十分に余裕がある
  - **これを超える規模が必要になったら上限を上げず、非同期ジョブ経路に回す**
    方針をコメントに明記した。上限を上げるとスレッドの占有時間がそのまま伸びる
  - テスト3件（`packages/api/tests/test_request_limits.py`）: 上限が
    5,000,000 以下であること（引き上げに気づくため）/ 上限ちょうどは受理 /
    上限超過は**解析前に**スキーマ検証で 422
- **出典**: 2026-09-06 の実測

### `P1-19` 名前空間がスキップされたことに運用者が気づけない

- **状態**: **完了**（2026-09-06。`POST /admin/reconcile` の `missing_graphs` で検出できる）
- **優先**: 中
- **Phase**: 1
- **内容**: ローダはマニフェストが取得できない・不正な名前空間を**丸ごとスキップ**する
  （1 件の設定不備が他の名前空間を巻き込んで全滅させないため。実装者の判断を
  controller が承認済み）。推測はしないので `P1-C1` の再来はない。
  **しかし気づく手段がログしかない。** スキップされた名前空間のデータセットは
  存在するが空になるため、エージェントから見ると「データが無い」と区別がつかない
- **なぜ重要**: このプロジェクトが繰り返し戦っている「静かに間違う」型の問題。
  設定不備が「0 件が返る」として現れると、原因の特定に時間がかかる
- **完了条件**: スキップされた名前空間を運用者が API から検出できること。
  `POST /admin/reconcile` の報告に含めるのが自然（既に `orphan_datasets` /
  `orphan_blobs` を報告している）。健全性指標（`P2B-06`）にも含める
- **実装した内容（2026-09-06）**: `reconcile` が**ローダと一切協調せずに**検出する。
  正本（PostgreSQL）はどの版の射影を求めているかを知っているので、
  `list_graphs(dataset)` で取ったストアの実際のグラフと突き合わせれば、
  「射影されているべきなのに無い」を判定できる。`ReconcileReport.missing_graphs`
  に `<名前空間>: <グラフIRI> (<状態>)` の形で入る
  - **`projected_at` は過去に射影したときのまま残る**ため `unprojected()` では
    拾えない。この突き合わせが唯一の検出手段になる
  - **`superseded` は報告しない。** 既定（`SUPERSEDED_RETAIN=0`）でローダが
    読み込まないため、無いのが正常。報告すると正常な構成で毎回ノイズが出て
    本当の異常が埋もれる
  - **自動復旧はしない**（`P1-25` に分離した）。ただし reconcile はこの後
    マニフェストを正本から再生成するため、スキップの原因がマニフェストの
    欠落・破損であれば**次の再構築では直っている**。運用者はこの報告を見て
    再構築を促せばよい
  - テスト2件（修正前に落ちることを確認済み）: 承認済みの版の欠落を報告する /
    `superseded` の欠落は報告しない
- **出典**: 2026-09-06 に controller が実装のコメントを読んで気づいた論点

### `P1-18` ローダの制御フローに自動テストが無い

- **状態**: 完了(2026-09-06、範囲を絞って。下記メモ参照)
- **優先**: 中
- **Phase**: 1
- **内容**: `load-snapshot.sh` の `fetch_manifest` / `build_namespace_tdb` / `build_tdb`
  （マニフェストの取得、状態別の読み込み先の振り分け、マニフェスト無しの名前空間を
  スキップして全体を落とさない制御）に**再実行可能なテストが無い**。
  `validate.sh` に追加された `validate_manifest_json` / `manifest_current` /
  `manifest_status_for_version` は `validate.test.sh` で検証されているが、
  それらを使う側の制御フローは検証されていない
- **実装者の報告**: 実 Fuseki コンテナに対してシェル関数を `awk` で抽出し、
  合成した4パターン（approved / in-review / superseded / 未掲載）のマニフェストで
  手動駆動して期待どおりの結果を確認した。**ただし再実行可能な形では残っていない**
- **なぜ重要**: `P1-C1` の Critical はローダの振り分けが正しいことに依存している。
  ここが壊れると既定グラフに複数版が載る状態へ静かに戻る
- **完了条件**: 4パターンのマニフェストに対する振り分けを `validate.test.sh` と
  同じ形式で自動化する。マニフェスト無しの名前空間で失敗を明示することも含める
- **完了メモ**（2026-09-06）: `build_namespace_tdb` にインラインで埋まっていた
  状態別振り分け(旧 `case` 文)を、副作用の無い純粋関数 `projection_targets`
  (`containers/fuseki/lib/validate.sh`)に切り出した。`build_namespace_tdb` は
  この関数の出力(`"named default"` / `"named"` / 空)を解釈するだけになり、
  状態を判定する `case` 文はもう持たない(二箇所に判断があると片方だけ直して
  食い違うため)。`validate.test.sh` に 6 パターン(承認済み+current一致/
  不一致、in-review、superseded×SUPERSEDED_RETAIN=0/2、未掲載版)を追加し、
  修正前は関数が存在せず `not found` で落ちることを確認してから直した。
  **範囲を絞った**: 着手時のブリーフ(**リポジトリには含めていない内部の作業記録**。
  `P4-06` と同じ理由で公開範囲の外である)の指示により、`fetch_manifest`(curl の I/O)と、マニフェストが取得できない・
  不正な名前空間を丸ごとスキップする `build_tdb` の制御は今回の対象外にした
  (前者は外部 I/O、後者は `validate_manifest_json` の形式検証は既にテスト
  済みで、スキップの分岐そのものの制御フローテストはまだ無い)。したがって
  この完了条件の「マニフェスト無しの名前空間で失敗を明示することも含める」は
  **未達のまま**。`P1-19`(スキップの可視化)と合わせて別ラウンドで扱うのが
  自然
- **出典**: 2026-09-05 の実装者の自己申告。「検証はしたが自動化はできていない」

## Phase 1 の残り

### `P1-09` Entra アプリ登録と認証経路の実証

- **状態**: **完了**（2026-09-05、Azure 実機で検証。検証後に `azd down --purge`）
- **優先**: 高
- **内容**: API 用のアプリ登録を作り、`ENTRA_API_AUDIENCE` を Bicep から注入し、client credentials でトークンを取って publish / reconcile が通ることを実機で確認する
- **完了条件**: publish が 201、reconcile が 200 を返すことを Azure 実機で確認
- **出典**: Phase 1 実機検証。`ENTRA_API_AUDIENCE` が空であることを実測し、認証必須の経路が原理的に検証できないと判明
- **前提**: テナントに `allowedToCreateApps: true` を確認済み（個人の既定ディレクトリ）
- **実測結果**:
  ```
  トークン無し  /namespaces      -> 401
  トークン有り  /namespaces      -> 200
  トークン有り  /admin/reconcile -> 200
  ```
- **設定で踏んだ罠2件**（再構築時の参照用）:
  1. **`api` は複合プロパティ**なので部分 PATCH すると `api` 全体が置き換わる。
     スコープと `preAuthorizedApplications` は**同時に送る**必要がある
  2. **`aud` は `api://` の URI ではなく appId の GUID**。`ENTRA_API_AUDIENCE` に
     URI を入れると `Audience doesn't match` で失敗する（実コードで両方試して確認）
  3. `requestedAccessTokenVersion` を **2** にする。既定の `null`（v1 相当）では
     `iss` が `sts.windows.net` になり、`entra.py` が固定している v2.0 発行者と一致しない
- **クライアントシークレットを持たない設計**: Azure CLI
  （`04b07795-8ddb-461a-bbee-02f9e1bf7b46`）をアプリ登録の
  `preAuthorizedApplications` に登録し、`az account get-access-token` で
  運用者自身の資格情報からトークンを取る。秘密を扱う経路が無い
- **アプリ登録は `azd down` では消えない。** テナントに残る永続的な成果物

### `P1-10` postprovision を Core API 経由にする

- **状態**: **完了**（2026-09-05、Azure 実機で検証）
- **優先**: 高
- **内容**: 現在 postprovision は Blob に直接書き、PostgreSQL に行を入れない。そのため `GET /namespaces` と MCP の `list_namespaces` が空配列を返し、**デプロイしたサンプルがエージェント経路から発見できない**。書き込み順序 Blob → PostgreSQL → Fuseki の 2 段目が飛んでいる
- **完了条件**: `azd up` 後に MCP の `list_namespaces` がサンプルの名前空間を返すこと
- **なぜ重要**: Phase 1 の完了条件「AI エージェントが MCP 経由で参照できる」のうち**発見経路が満たされていない**
- **出典**: ブランチ全体レビュー I-6
- **依存**: `P1-09`（認証が必要）
- **設計上の発見**: **`postprovision` は `deploy` の前に走る**ため、その時点で
  コンテナのイメージはプレースホルダで **API が起動していない**。API 経由にするには
  `postdeploy` へ移す必要があった。`scripts/postprovision.{sh,ps1}` を
  `scripts/postdeploy.{sh,ps1}` に置き換え、`azure.yaml` のフックも変更した
- **`continueOnError: false` にした理由**: ここが失敗すると Phase 1 の完了条件が
  満たされないため、黙って成功扱いにしてはいけない。スクリプト自身が最後に
  `GET /namespaces` を引いて発見できることを確認する
- **実測結果**（`azd up` の中で `postdeploy` が走ったことを時刻で確定）:
  ```
  名前空間 created_at : 16:52:31.86
  version created_at  : 16:52:32.31
  approved_at         : 16:52:33.36
  azd up 終了         : 16:52:36
  GET /namespaces     -> retail-core が 1 件
  SPARQL owl:Class    -> Customer / Order / Product / Store の 4 件
  reconcile           -> 孤児ゼロ（datasets_created / versions_projected /
                         failures / orphan_datasets / orphan_blobs すべて空）
  ```
  明示的に 2 回目を実行すると 409 が返り、**スクリプトが冪等**であることも実証された

### `P1-11` PostgreSQL の最小権限ロール

- **状態**: **完了**（2026-09-06。Azure 実機で 19 項目を検証し NG 0 件）
- **優先**: 高
- **内容**: UAMI が PostgreSQL の Entra 管理者として登録されており、API の実行時 ID が `azure_pg_admin` 権限を持つ。侵害されれば DB を DROP できる
- **完了条件**: API が必要最小限の権限で動作し、管理者権限を持たないこと
- **出典**: Task 8 レビューの差分外指摘。「管理者権限で動いてしまうために誰も困らず、最小権限化の欠落が発覚しなかった」
- **実機で確認した現状**（2026-09-05）:
  ```
  Entra 管理者        : id-<suffix> (ServicePrincipal) = API の実行時 ID そのもの
  POSTGRES_USER       : id-<suffix>
  publicNetworkAccess : Enabled（VNet 統合なし）
  ファイアウォール    : AllowAllAzureServicesAndResources (0.0.0.0) のみ
                        = **運用者のマシンからは届かない**
  マイグレーション    : API の docker-entrypoint.sh で起動時に実行
  ```
- **先に決めるべき設計判断（ADR-0011 の対象）**: API が管理者でなくなると
  **起動時のマイグレーション（DDL）が実行できない**。選択肢:
  - **(A) `SET ROLE` で実行時に権限を落とす** — 管理者として接続し、
    マイグレーション後にアプリ用ロールへ切り替える。実装は小さいが
    `RESET ROLE` で戻せるため強い境界にならない
  - **(B) マイグレーションを API の外へ出す** — ACA Job か `postdeploy` フックで
    実行し、API の ID は非管理者にする。標準的な答えで `maxReplicas: 3` の
    同時実行問題も根本的に解消するが、**ファイアウォールが Azure 内のみ**なので
    `postdeploy`（運用者マシン）からは届かない → ACA Job が必要
  - **(C) アプリ用ロールに自スキーマの DDL を与える** — 単純だが
    「侵害 → DROP DATABASE」が「侵害 → DROP TABLE」に緩和されるだけ
  - **(D) コンテナに 2 つのマネージド ID を持たせる** — ACA は複数の
    ユーザー割り当て ID を持てる。起動時は管理者 ID、実行時はアプリ ID。
    `AZURE_CLIENT_ID` の切り替えが必要で込み入る
- **[ADR-0011](adr/0011-database-privilege-separation.md) で決定済み**（2026-09-06）。
  設計を詰める中で**最初の見立てより深い問題**が判明した:
  - **管理者の資格情報が API コンテナから到達可能なら最小権限は達成されない。**
    同一コンテナに2つの ID を持たせる案 (D) は、侵害されれば管理者トークンも
    取れるので**見せかけ**である
  - **アプリのロールがテーブルを所有していると DDL 権限の有無に関わらず削除できる。**
    案 (C)（スキーマ限定の DDL）はサーバー管理者を外すが、`audit_events` を
    `DROP` / `TRUNCATE` できるため **ADR-0006 の監査可能性が攻撃者に対して成立しない**
  - 監査を守るには**テーブルの所有者とアプリのロールを分ける**必要があり、
    その結果マイグレーションはアプリのロールでは実行できない。
    **「監査を守る」という要求が実行主体の分離を強制する**
  - 案 (B) の ACA Job は正しい構造だが、**azd がサービス以外のイメージを更新しない**
    問題（ADR-0002 の補記。init コンテナで一度踏んだ轍）を再来させる危険がある
- **決定した構成**:
  1. Entra 管理者を**デプロイ実行者**にする（UAMI を管理者から外す）
  2. **`ontology_owner`（NOLOGIN）がテーブルを所有**し、アプリのロールには DML のみ。
     `audit_events` の `DELETE` は与えない（追記専用）
  3. マイグレーションを `docker-entrypoint.sh` から外し **`postdeploy` で運用者が実行**
  4. 運用者の IP を許可する規則を `postdeploy` の中で作り、最後に削除する
  5. API 起動時にテーブルが無い窓を許容する（`/healthz` は DB を触らない）
  6. `production` プロファイル（VNet 統合）での完全な分離は **Phase 4**
- **受け入れるコスト**: 無人の CI/CD では動かない（運用者のマシンが必要）。
  これは Phase 4 で解決する
- **実装した内容（2026-09-06、修正1〜6すべて対応）**:
  1. `infra/modules/postgres.bicep`: Entra 管理者を UAMI からデプロイ実行者
     （`principalId` / `principalName` / `principalType`）に変更。`identityName`
     は接続ユーザー名の組み立てだけに残す
  2. `scripts/bootstrap-db.py`（新規）: `asyncpg` ベースの冪等なブートストラップ。
     `pre` / `post` の2フェーズ
  3. `packages/api/alembic/env.py`: `MIGRATION_ROLE` が設定されていれば
     `SET ROLE` してからマイグレーションを実行する
  4. `packages/api/docker-entrypoint.sh`: マイグレーション実行を削除し、
     uvicorn を直接 exec する。ADR-0011 で Task 8 の判断を覆した理由をコメントに残した
  5. `scripts/postdeploy.{sh,ps1}`: ファイアウォール規則の作成・削除（trap /
     try-finally）、`bootstrap-db.py pre` → マイグレーション → `bootstrap-db.py post`
     を既存のサンプル投入の前に追加
  6. `scripts/preprovision.{sh,ps1}`（新規）+ `azure.yaml`: 運用者の Entra 表示名
     （UPN）を解決して `AZURE_PRINCIPAL_NAME` を設定する。`AZURE_PRINCIPAL_ID` は
     azd が provision 時に自動的に解決するが（Microsoft Learn の環境変数一覧で
     確認）、名前（UPN/表示名）側にはこの既定変数が無いため
  - `infra/main.bicep` に `POSTGRES_SERVER_NAME` output を追加（ファイアウォール
    規則の操作に `--name` として必要。既存の `POSTGRES_HOST` はFQDNで使えない）
  - `README.md` の「必要な Azure 権限と Entra ID の前提」を更新
- **ブリーフの記述を2件修正した（実装前に報告済み。理由は下記）**:
  1. `pgaadauth_create_principal` はアプリの DB ではなく `postgres`
     （メンテナンス用）データベースに接続して実行する必要がある。他の DB から
     呼ぶと `function ... does not exist`（Microsoft Q&A で複数件確認・実測でも
     再現）。`bootstrap-db.py` は `postgres` DB への別接続でこのステップだけ実行する
  2. PostgreSQL 15 以降 `public` スキーマの `CREATE` は `PUBLIC` から剥奪されている
     ため、`ontology_owner` に `GRANT USAGE, CREATE ON SCHEMA public` が無いと
     `SET ROLE ontology_owner` 下での `CREATE TABLE`（マイグレーション）が
     `permission denied for schema public` で失敗する（ローカルの
     postgres:16-alpine で実測確認）。ブリーフのSQLに無かったため追加した
- **実装中に見つけたバグ（テストで検出。ブリーフには無い）**: `env.py` で
  `SET ROLE` を実行するために `connection.execute()` を呼ぶと、`AsyncConnection`
  が暗黙にトランザクションを開始する（autobegin）。その状態のまま Alembic の
  `begin_transaction()` に入ると、Alembic 自身は成功ログを出す（内部的には
  ネストしたトランザクションの commit が成功している）にもかかわらず、**外側の
  トランザクションは一度も commit されず、`engine.connect()` を抜ける際に暗黙に
  ROLLBACK されてマイグレーションの DDL が丸ごと消える**。実測で再現し、
  `SET ROLE` の直後に明示的な `await connection.commit()` を追加して解消した
  （修正前に一度 `alembic upgrade head` が exit 0 のままテーブルを1つも作らない
  ことを確認してから直した）
- **ローカルで確認した内容**:
  - `uv run pytest` 131件、`ruff check` / `ruff format --check`、`mypy packages`、
    `az bicep build` すべて成功
  - `bootstrap-db.py` の冪等性: `pre` / `post` それぞれ2回連続実行して両方成功
    （ローカル postgres:16-alpine、使い捨てDBに対して）
  - `MIGRATION_ROLE` の分岐: **両方を実測で確認した**。設定時（`MIGRATION_ROLE=
    ontology_owner`）は `SET ROLE` してマイグレーションを実行し、テーブルの
    所有者が `ontology_owner` になる。未設定時は何もせず、テーブルの所有者は
    接続ユーザー自身（`ontology`）になる ── 使い捨てDBに対して両方の版を
    それぞれ作り直し、`pg_tables.tableowner` の違いで対比を確認した。
    既存の `just migrate` の経路は変更なし（131件のテストに影響なし。
    テストは alembic を経由せず `Base.metadata.create_all` を使うため、
    この分岐自体はテストの対象外であることに注意）
  - 権限分離の実効性そのもの: 非スーパーユーザーの `LOGIN` ロール（UAMI の代役）
    で接続し、`INSERT` は成功、`DELETE FROM audit_events` と `DROP TABLE` は
    どちらも権限エラーで拒否されることを確認
  - `#EXT#` を含むゲストUPN形式の名前の扱い（3点）: (1) Bicep の `principalName`
    と `bootstrap-db.py` の `asyncpg.connect(user=...)` はどちらも UPN を
    そのまま文字列として渡す口で、SQL識別子としての引用は関与しない
    (2) SQL識別子として運用者名を直接埋め込む経路（`GRANT ontology_owner TO
    "<運用者>"`）は `CURRENT_USER` を使う設計に変えて構造的に無くした
    (3) それでも `#` `@` `.` を含む名前を二重引用符で `CREATE ROLE` できることを
    ローカルで実測確認した（`"<name>_<domain>#EXT#@<tenant>.onmicrosoft.com"`）。
    実際のEntra側の `pgaadauth_create_principal` 呼び出し自体は Azure 実機での
    確認が必要（デプロイ時チェックリストに記載）
  - `AZURE_PRINCIPAL_ID` が azd から供給されるかは、Microsoft Learn の
    「Environment variables FAQ」で `Determined automatically during provisioning`
    と明記されているのを確認した（実機でのライブ確認は未実施。controller が
    デプロイ時に確認する）
- **デプロイで確認した項目（controller が実施。すべて確認済み）**:
  - UAMI が Entra 管理者でないこと
  - `preprovision` が `AZURE_PRINCIPAL_NAME` を正しく解決すること（運用者の UPN。
    `#EXT#` を含む形式であることも含めて実際の値を確認する）
  - `postdeploy` の中でマイグレーションが成功すること（`bootstrap-db.py pre` →
    `alembic upgrade head` → `bootstrap-db.py post`）
  - API が DML で正常に動くこと（publish → submit → approve → SPARQL）
  - **アプリのロール（UAMI）で `DELETE FROM audit_events` が失敗すること**
    ← 最重要
  - **アプリのロールで `DROP TABLE` が失敗すること**
  - ファイアウォール規則が処理の最後に残っていないこと
  - **既存環境への再デプロイでは、古い UAMI の Entra 管理者登録が ARM の
    incremental デプロイでは削除されない**可能性がある（子リソースが
    テンプレートから外れても自動削除されないため）。既存環境で確認する場合は
    `az postgres flexible-server microsoft-entra-admin list` で古い登録が
    残っていないか確認し、残っていれば手動で削除するか、環境を作り直す
  - `pgaadauth_create_principal('<UAMI名>', false, false)` が成功し、API が
    実際に接続できること。名前ベースの登録が失敗する場合は
    `pgaadauth_create_principal_with_oid` へのフォールバックを検討する
- **Azure 実機の検証結果（2026-09-06、`rg-p1-privsep`。検証後 `azd down --purge`）**:
  ```
  Entra 管理者   : <ゲストの UPN の先頭 63 文字> (User, oid <省略>)
  UAMI          : id-<suffix> (principalId <省略>)  ← 管理者に含まれない
  テーブル所有者 : alembic_version / audit_events / namespaces / ontology_versions
                  すべて ontology_owner
  アプリのロールの権限（has_table_privilege）:
    audit_events       SELECT=Y INSERT=Y UPDATE=Y DELETE=n TRUNCATE=n
    その他3テーブル     SELECT=Y INSERT=Y UPDATE=Y DELETE=Y TRUNCATE=n
    public.CREATE=n / pg_has_role(ontology_owner)=false
  SET ROLE してアプリのロールとして実行した結果:
    SELECT audit_events            -> 3 行（成功）
    DELETE FROM audit_events       -> permission denied for table audit_events
    TRUNCATE audit_events          -> permission denied for table audit_events
    DROP TABLE audit_events        -> must be owner of table audit_events
    CREATE TABLE                   -> permission denied for schema public
    ALTER TABLE audit_events       -> must be owner of table audit_events
  postdeploy: bootstrap-db pre → alembic upgrade head（03fff5e0d815）→ post
              → ファイアウォール規則削除 → publish 201 / submit 200 / approve 200
              → GET /namespaces に retail-core が現れる
  API: SPARQL（GRAPH 句なし）-> 60 トリプル、owl:Class 4 件
       版の状態 = approved、projected_at あり
       INSERT DATA -> 400（読み取り専用）、未認証 -> 401
  ファイアウォール規則: AllowAllAzureServicesAndResources のみ（一時規則は残らず）
  ```
  **`#EXT#` を含む 75 文字の UPN でも接続できた。** PostgreSQL 側のロール名は
  63 文字に切り詰められる（`...outlook.onm` で終わる）が、`asyncpg.connect(user=<完全なUPN>)`
  は Azure 側の認証で解決されるため、呼び出し側で切り詰める必要は**無い**
  （事前に切り詰めが必要かを懸念していたが、実測で不要と判明した）
- **見つけたが直していない問題（範囲外のため。出典: この実装作業中の調査）**:
  1. `infra/main.parameters.json` は `principalType` を `AZURE_PRINCIPAL_TYPE`
     に結び付けていない（Bicep 側は `principalType` パラメータを持つが既定値
     `'User'` に固定されたまま）。`AZURE_PRINCIPAL_ID` と同様 `AZURE_PRINCIPAL_TYPE`
     も azd が provision 時に自動的に解決する環境変数だが、これを使っていない
     のは今回の変更前からの既存不備。**この変更で影響が広がった**: CI がサービス
     プリンシパルでデプロイすると、PostgreSQL の Entra 管理者登録が実際の型
     ではなく `User` として作られてしまう
  2. README.md の「初回デプロイ時の注意」に「サンプルオントロジーの投入は
     `postprovision` フックが自動で行います（`scripts/postprovision.sh` /
     `scripts/postprovision.ps1`）」という記述が残っている。実際には `P1-10` で
     `postdeploy` に移行済み・ファイル名も `postdeploy.{sh,ps1}` に変わっており、
     同じ箇条書きの後半はそれを正しく説明しているため内容として矛盾している
  3. `infra/modules/shared.bicep` の `output identityPrincipalId` が、この変更で
     参照元（`postgres.bicep` の旧 `entraAdministrator`)を失い未使用になった
  4. この開発環境に `shellcheck` が入っておらず、`scripts/*.sh` の shellcheck は
     実行できなかった。代わりに `sh -n`(構文チェックのみ)と、`.ps1` は
     `[System.Management.Automation.Language.Parser]::ParseFile`(構文チェックの
     み)で検証した

### `P1-12` MCP → Core API のトークン伝播

- **状態**: **完了**（2026-09-06。[ADR-0012](adr/0012-mcp-to-core-api-authentication.md)）
- **優先**: 中
- **内容**: MCP サーバが Core API を呼ぶ際の認証
- **着手時に判明した実態（「未設計」より悪かった）**: MCP は Core API を
  **認証ヘッダなしで**呼んでいた。つまり `AUTH_MODE=entra` のデプロイ環境では
  **ツール呼び出しがすべて 401 になる**。`tools/list` は MCP サーバ自身が
  返すため成功するので、外からは「MCP は動いている」ように見えていた。
  **README はこれを「Phase 1 で動作するもの」に挙げていた**（同じコミットで修正）
- **決定（ADR-0012）**: MCP と Core API が**同一のオーディエンス**（同一アプリ登録）を
  共有し、MCP は受信トークンを自分で検証してから `Authorization` を**そのまま転送**する
  - **マネージド ID で呼ぶ案を却下した理由**: Core API から見た呼び出し元が常に
    MCP になり、監査の `actor` が実際のエージェントを指さなくなる。
    ADR-0006 が中核価値としている帰属が壊れる。**機能が動くことと引き換えに
    製品の中核価値を捨てる交換**になる
  - OBO も却下（機密クライアント資格情報が必要。このリポジトリはシークレットを
    持たない方針を通してきた）。将来必要になったらマネージド ID の
    Federated Identity Credential 経由の OBO が経路
  - MCP 仕様の「サーバー宛てでないトークンの転送禁止」に抵触しない根拠を
    ADR に先回りで書いた（同一オーディエンスであり、MCP 自身も検証する）
- **実装中に見つけた別のバグ（同じコミットで直した）**: **MCP SDK は
  `ToolError` 以外の例外のメッセージを隠す。** `ValueError` を投げると
  エージェントに届くのは `Error executing tool <name>` だけで理由が失われる
  （実測で確認）。既存のクエリガード（`ensure_agent_safe_query` の拒否）も
  `ValueError` だったため、**「なぜ拒否されたか」がエージェントに届いて
  いなかった**。意図的な拒否はすべて `ToolError` に変えた
- **検証**:
  - `packages/mcp-server/tests/`（**このパッケージには従来テストが 0 件だった**。
    `testpaths` に入っているのにディレクトリが無かった）に 11 件。
    **変異テストで有効性を確認済み**（転送を外すと落ちる）
  - **`scripts/verify-mcp-auth.sh`（新規・手動）で実トークンの E2E を通した。**
    API と MCP をローカルで `AUTH_MODE=entra` 起動し、`az account get-access-token`
    の実トークンで確認（**費用は発生しない**。使うのは既存のアプリ登録と
    自分のログインだけ）。結果: トークン無し→理由付きで拒否 /
    壊れたトークン→MCP 側の検証で拒否 / 実トークン→Core API まで通る
  - pytest にしていないのは `az` ログインに依存するため。conftest の
    「静かにスキップしない」方針と衝突させない
- **範囲外にしたもの**: MCP 認可仕様のフルセット（Protected Resource Metadata、
  `WWW-Authenticate` によるディスカバリ）。ADR-0012 の未解決事項に記載
- **依存**: `P1-09`

### `P1-13` 基準バージョンによる lost update の検出

- **状態**: **完了**（2026-09-06。`base_version` を受け取り最新と不一致なら 409）
- **優先**: 中
- **内容**: `PublishRequest` は `turtle` と `version` だけで基準バージョンを渡す口が無い。2 人が同じ版から編集して公開すると、後の版に前の変更が含まれない。検出も警告もされない
- **完了条件**: 基準バージョンを受け取り、最新と一致しなければ 409 を返す。同時編集のテストを追加
- **実装した内容（2026-09-06）**: `PublishRequest.base_version`（任意）を追加し、
  `ProjectionService.publish` が最新版と比較する。不一致なら
  `ConcurrentUpdateError` → ルータで 409
  - **検査の位置が本質**（コメントに残した）:
    - **内容ハッシュによる冪等判定より後**に置く。前に置くと、タイムアウト後の
      再送（同じ本文・同じ `base_version`）が「最新が進んでいる」として 409 に
      なってしまう。これは競合ではなく再送なので弾いてはいけない
    - **正本への書き込みより前**に置く。後に置くと、弾く前に Blob へ書いてしまう
  - **任意にした理由**: 最初の公開には基準が無く、`postdeploy` のような自動投入も
    基準を持たない。README に「人が編集する経路では必ず渡すこと」と、
    渡さない場合に何が起きるかを書いた
  - `latest_for` の呼び出しは自動採番と共用にした（クエリを増やさない）
  - テスト6件（すべて修正前に落ちることを確認済み）: 一致すれば成功 /
    **古い基準は拒否**（本題）/ 省略時は検査しない（後方互換）/
    1 版も無いのに基準を主張したら拒否 / **同一内容の再送は冪等のまま** /
    ルータで 409 になり Blob・PostgreSQL が増えないこと
- **出典**: 2026-09-01 の実装調査（`base_version` / `If-Match` 相当が 0 件）

### `P1-S2` スパイク②: ACA の idle/active 課金比率の実測

- **状態**: **完了**（2026-09-09。**メトリクスから判定条件を再構成する方法で解決**）
- **優先**: 中
- **内容**: idle 単価は active の 1/8。Fuseki が常時 active と判定されると 1 vCPU 構成で月 $105 前後まで上振れする。費用試算の最大の不確実性
- **完了条件**: 実測値を `docs/cost-estimate.md` に反映
- **結論（2026-09-09）**: **Fuseki は待機時に idle 単価の条件を満たす。**
  最も厳しい CPU の条件（0.01 vCPU = 10,000,000 ナノコア未満）に対して
  **約 4 倍の余裕**があり、懸念していた「8 倍に上振れして月 $105 前後」は
  **起きない**。`docs/cost-estimate.md` の idle 課金前提はそのまま有効
- **測定方法を変えた（ここが本題）**: 「数時間〜数日デプロイを維持する」という
  当初の想定では**測れない**ことが分かった
  - **無料枠を使い切るまで課金行に単価が乗らない。** 0.5 vCPU / 1 GiB なら
    100 時間、1 vCPU / 2 GiB でも 50 時間かかる
  - これに Cost Management の反映遅延（EA/MCA で 8〜24 時間、従量課金で
    最大 72 時間）が乗る。**稼働 2〜5 日 + 待ち 1〜3 日**で、しかも結果は
    `azd down --purge` の後に届く
  - 一方 **idle の判定条件は公開されていて、Azure Monitor のメトリクスで
    そのまま再構成できる**（`Replicas` / `Requests` / `UsageNanoCores` /
    `RxBytes`）。**費用ほぼゼロ・即日**で同じ問いに答えられる。こちらに切り替えた
  - 実測データと限界（PT1M 粒度 vs 秒単位の課金判定、1 vCPU 構成は未計測）は
    `docs/cost-estimate.md` に記載した
- **副産物の確認事項**:
  - **メモリは idle と active が同単価。** idle 割引は vCPU にしか効かない
    （Retail Prices API で 3 リージョン一致を確認）。`cost-estimate.md` が
    メモリを単一単価で扱っていたのは結果的に正しかった
  - **API / MCP の scale-to-zero が実測で確認できた。** 最後のトラフィックから
    MCP は約 1 分、API は約 5 分で 0 レプリカに落ちた（0 レプリカは課金ゼロ）
  - **環境レベルのメーターは乗っていない。** `Environment Management Hour` 等は
    各 $0.145/時 ≒ 月 $105 だが、minimal 構成は Consumption のみ・VNet なし・
    計画メンテナンスなしで該当しないことを確認した。**`production`（Phase 4）
    では乗る**ため、概算に注記を追加した
  - **Liveness プローブ（30 秒周期）は idle 判定を壊さない。** `RxBytes` の
    約 200 B/s はほぼプローブによるものだが、閾値 1,000 B/s の 1/4 以下
- **注意**: 数時間〜数日デプロイを維持する必要があり、費用が発生する。実施前に確認を取る
  （↑ この前提は上記のとおり**不要になった**。メトリクス経路なら短時間で済む）

### `P1-S3` スパイク③: Ontop 配布物のライセンス確認

- **状態**: **完了**（2026-09-06。`docs/third-party-licenses.md` に結論を記載）
- **優先**: 低
- **内容**: Ontop 本体は Apache-2.0 だが、配布イメージに同梱される JDBC ドライバは別ライセンスの可能性がある
- **完了条件**: `docs/third-party-licenses.md` に結論を記載
- **結論（2026-09-06、一次情報で確認）**: **当初懸念していたリスクは存在しなかった。**
  公式の Ontop イメージには **JDBC ドライバが一切同梱されていない**（公式
  チュートリアルが利用者側で `jdbc/` を用意してマウントすることを求めている）。
  Ontop 本体は Apache-2.0
  - 論点は「自前イメージに何を入れるか」に移った。**同梱してよい**のは
    pgjdbc（BSD-2-Clause）と mssql-jdbc（MIT）。**同梱しない**のは
    MySQL Connector/J（GPL-2.0 with FOSS exception。例外条項の解釈に
    依存する形で再配布するリスクを取る必要がない）と Oracle JDBC
    （独自条項で再配布が許諾されていない）
  - **`/opt/ontop/jdbc` をマウント可能なまま保つ**ことで、同梱しない
    ドライバも利用者が実行時に置ける。「私たちが再配布しないこと」と
    「利用者が使えないこと」は別である
- **出典**: 当初計画の R6

### `P1-14` POSIX 経路での `azd up` の通し確認

- **状態**: **完了**（2026-09-09。POSIX で実機に対して `postdeploy.sh` を通し、**実バグ 2 件と CI の穴 1 件**を発見して修正）
- **優先**: 低
- **内容**: 実機検証は Windows（pwsh）経路のみ。POSIX 経路で `azd up` を通した人がいない。`scripts/postprovision.sh` の実行ビット欠落は修正済みだが、それは既知のブロッカーを除去したにすぎない
- **やったこと（2026-09-09）**: Linux コンテナ（`mcr.microsoft.com/azure-cli` +
  uv）にリポジトリをマウントし、**実際にデプロイ済みの Azure 環境に対して**
  `scripts/postdeploy.sh` を実行した。結果は終了コード 0
  - 実物を叩いた部分: uv による Linux 上の venv 構築と依存解決 /
    `bootstrap-db.py pre`・`post` → 実 PostgreSQL（冪等。ロール既存を検出）/
    `alembic upgrade head` を `MIGRATION_ROLE=ontology_owner` で → 実 PostgreSQL
    （アドバイザリロックの取得・解放も含む）/ Core API への publish・submit・
    approve と発見確認 → 実 API（201/409/409。**繰り返し実行しても失敗しない**
    ことも同時に確認）
  - **`az` だけはスタブにした。** Windows の Azure CLI のトークンキャッシュは
    DPAPI で暗号化されていて（`msal_token_cache.bin` の先頭が
    `01 00 00 00 D0 8C 9D DF`）**Linux から復号できない**ため。az が返すはずの
    値（ARM 操作の成否とアクセストークン）は Windows 側で取得したものを注入した。
    ファイアウォール規則は Windows 側で先に開けた
  - **したがって「POSIX で `azd up` を通した」とは言えない。** azd 自身の
    provision / deploy の実行は Windows 上である（Docker Desktop の WSL 統合が
    無効で、有効化には GUI 操作と Docker の再起動が必要だったため踏み込まなかった）。
    **OS 依存のロジックはすべてフックスクリプトの中にあり、そこは POSIX で
    実行して確認した**という位置づけ。完全な POSIX `azd up` には対話的な
    `az login` が 1 回必要
- **見つけた不具合 1（修正済み）: `postdeploy.sh` が素の `python` を呼んでいた**
  - **多くの現代的な Linux には `python` が無く `python3` しかない**（Python 3 が
    既定になった時点で各ディストリが無印の `python` の提供をやめた）。
    実測で Azure Linux 3.0 には無く、`python: command not found` になった
  - 該当は 1 箇所（サンプル投入時の JSON 組み立て）。他はすべて `uv run python`
    だったため、**同じ前提に揃える**方針で `uv run python -c` にした
    （`python3` に変えるのではなく。uv が動くなら必ず動く）
  - **Windows 経路では起きない**（PowerShell 版は `Get-Content` で読む）。
    「1 つの経路で確認して両方に一般化する」失敗の実例そのもの
- **見つけた不具合 2（修正済み）: `preprovision` が認証の失敗を型の問題として誤報していた**
  - `az ad signed-in-user show` の失敗理由を `2>/dev/null` で捨てて
    「サービスプリンシパルとして解決します」と表示していた。しかしこのコマンドは
    **`az login` の期限切れやトークンキャッシュが読めない等でも失敗する**。
    検証中に実際にこの誤報を踏んだ（真の理由は
    `User '...' does not exist in MSAL token cache. Run 'az login'.`）
  - 両方の経路の標準エラーを保持し、どちらも失敗したときに
    「型の問題ではなく認証の問題である可能性が高い」と添えて両方出すようにした。
    `.sh` / `.ps1` の両方を直し、Linux で誤報が直っていることと正常系
    （`#EXT#` を含むゲスト UPN の解決）の両方を実行して確認した
- **見つけた穴 3（修正済み）: `scripts/*.sh` が CI で一度も検査されていなかった**
  - `shell` ジョブは `containers` フィルタで起動し、検査対象も
    `containers/fuseki/*.sh` だけだった。**`scripts/*.sh` だけを変更しても
    shellcheck が走らなかった**ため、不具合 1 が CI をすり抜けていた
  - `shell` フィルタ（`scripts/**` + `containers/**`）を新設し、shellcheck の
    対象に `scripts/*.sh` を追加した
  - あわせて **`scripts/lint-shell.sh`（新規）** を作った。shellcheck は素の
    `python` 呼び出しを検出しない（構文としては正しい）ため、機械的な検査として
    残す。**変異テストで有効性を確認済み**（`uv run python` を `python` に
    戻すと落ちる）
- **副産物の罠 2 件**（`CLAUDE.md` に追記）: コメント行を静的解析ツールの名前だけで
  始めると、ツール自身がディレクティブとして解釈して失敗する（SC1072/SC1073。
  2 回踏んだ）/ Windows の Azure CLI のトークンキャッシュは DPAPI 暗号化で
  Linux から使えない
- **見つけたが直していない（範囲外）**: 同一内容の再 publish が **201 Created** を
  返す。冪等な扱い（既存の版をそのまま返す）としては正しいが、既存リソースに
  対して 201 は HTTP の意味としてはずれている。`P1-26` に記録した
- **出典**: Task 8 レビュー I-3。「1 つの経路で確認して両方に一般化する」失敗を避けるため明示

---

### `P1-24` `identityPrincipalId` の出力が未使用になった

- **状態**: **完了**（2026-09-06。未使用の output を削除した）
- **優先**: 低
- **内容**: ADR-0011 で Entra 管理者を UAMI からデプロイ実行者に変えたため、
  `infra/modules/shared.bicep` の `output identityPrincipalId` が未使用になった。
  害は無いが、使われていない出力は誤解を招く
- **出典**: 2026-09-06 の実装者の報告（範囲外として直していない）

---

## Phase 2 柱 A — AI がオントロジーを作れる

| ID | 内容 | 優先 | 状態 |
|---|---|---|---|
| `P2A-01` | 顧客 DB 接続とスキーマ自動発見（scan-job） | 高 | **完了**（2026-09-12） |
| `P2A-02` | LLM によるオントロジー候補生成（OWL/SHACL） | 高 | **完了**（2026-09-12 に実装、**2026-09-13 に実機確認**。実モデルが 1 回目で検証を通った） |
| `P2A-03` | Web でのレビュー・承認フロー | 高 | **完了**（2026-09-13） |
| `P2A-04` | グラフ可視化（Cytoscape.js 等） | 中 | **完了**（2026-09-13） |
| `P2A-20` | Web の認証を MSAL にする | 中 | **完了**（2026-09-13） |
| `P2A-21` | デプロイ済みオリジンでの Web のサインイン | 中 | 未着手（**要デプロイ窓**） |
| `P2A-22` | ロックファイルが 2 つある（npm と pnpm） | 低 | **完了**（2026-09-13） |
| `P2A-05` | pyshacl による SHACL 検証 | 高 | **完了**（2026-09-09） |
| `P2A-06` | 名前空間 RBAC の強制 | 高 | **完了**（2026-09-09） |
| `P2A-07` | 監査証跡の PROV-O 表現 | 中 | **完了**（2026-09-12） |
| `P2A-08` | `SPARQL_MAX_RESULTS` の強制 | 中 | **完了**（2026-09-11） |
| `P2A-14` | `CONSTRUCT` / `DESCRIBE` に対応する | 低 | **完了**（2026-09-12） |
| `P2A-15` | `base_version` を保存する（派生関係を出せるようにする） | 中 | **完了**（2026-09-12） |
| `P2A-16` | 主体が人間かサービスプリンシパルかを記録する | 低 | **完了**（2026-09-12） |
| `P2A-18` | `idtyp: "user"` が v2.0 のアクセストークンに乗るかの実機確認 | 低 | **完了**（2026-09-13。**乗る**） |
| `P2A-17` | 監査証跡の JSON-LD 表現 | 低 | **完了**（2026-09-12） |
| `P2A-09` | `platform-admin` アプリロールの設定を自動化する | 高 | **完了**（2026-09-09 に自動化、**2026-09-13 に実機確認**） |
| `P2A-10` | 既存スクリプトの日本語出力が Windows で cp932 になる | 低 | **完了**（2026-09-11） |
| `P2A-11` | パスパラメータ名が `{namespace}` と `{name}` で揺れている | 低 | **完了**（2026-09-11） |
| `P2A-12` | ドキュメントだけの push が、コードを検証中の CI を打ち消す | 中 | **完了**（2026-09-10） |
| `P2A-13` | `FUSEKI_PORT` が `scripts/check-questions.py` に効かない | 低 | **完了**（2026-09-11） |
| `P2A-19` | スキャンの定期実行（ACA Job の Bicep） | 中 | **完了**（2026-09-12 に実装、**2026-09-13 に実機確認**） |

### `P2A-01` 顧客 DB のスキーマ自動発見（**完了。2026-09-12**）

設計は [ADR-0041](adr/0041-source-schema-scan.md)（決定 10 件）。柱 A の入口であり、**カタログは `P2A-02` の入力になる**。

**設計の中心は「実データを 1 行も読まない」である**（決定1）。カタログは LLM のプロンプトへ流れるので、**一度混ざった実データは、後から消してもモデルの提供者へ渡った事実が消えない**。そこで

- 発行する SQL を `ontology_core.scan.CATALOG_QUERIES` の 5 本に固定し（決定3）
- **テストが「`pg_catalog` / `information_schema` 以外を参照していないこと」と「`most_common` / `histogram` が現れないこと」を機械的に検査する**
- さらに **API のテストが、実データを入れて `ANALYZE` したテーブルの値がカタログに現れないことを実物で確かめる**（`pg_stats.most_common_vals` には**列の値そのもの**が入るため）

**「無い」と「0」を区別する**（決定2）。`reltuples = -1` または `ANALYZE` の記録が無いときは `estimated_rows = None`、`reltuples = 0` かつ記録ありのときだけ `0` を書く。`n_distinct` の**負の値は行数に対する比率**なので、絶対数に換算せず別の列（`distinct_ratio`）に入れる — 換算には行数の推定が必要で、それが `None` のときに**存在しない数を作る**ことになる。

**資格情報を受け取らない**（決定4）。登録の本文に秘密の欄が無く、`scan_sources` に値を持つ列が無い。`key-vault-secret` のときは**名前だけ**を持ち、値は接続のたびに Key Vault から解決する。**Key Vault の応答本文は例外にもログにも載せない**（秘密が入りうる）。

**接続先はホストの allowlist で絞り、既定は空である**（決定5）。任意のホストへ接続できる口は、認証済みの主体に**内部ネットワークの到達性を調べる手段**を与える（SPARQL の `SERVICE` を既定で禁止したのと同じ判断）。**登録の時点で 403 にする** — 登録できてしまうと「後で接続できるはず」という誤解が残る。

**途中で落ちたスキャンを完了した観測と混ぜない**（決定7）。`scan_runs` に `running` を先に書いて commit し、失敗したら `failed` にする。**`table_count` は `None` のままにする** — 「0 件だった」と「まだ分からない」を混ぜない。カタログの既定は**最後に `succeeded` した run** で、`run_id` を明示すれば失敗した観測も読める（どこまで読めたかは診断の材料である）。

**実物の PostgreSQL に対して回して初めて分かったことが 2 つある。**

1. **`pg_class.relkind` と `pg_constraint.contype` は asyncpg から `bytes` で返る**（`"char"` は 1 バイトの内部型）。`str(b"r")` は `"b'r'"` になるので、テーブルの種別が対応表から静かに外れ、**主キーと外部キーが「1 件も無い」ことになっていた**。後者が悪い — **「読めなかった」が「無かった」として通る**。SQL 側で `::text` に寄せ、読み手でも `bytes` を受けられるようにした（回帰テストあり）
2. **`create_async_engine(..., poolclass=None)` はプールを無効にしない**（`None` は「既定のプールを使う」の意味）。`NullPool` を明示していないのに「プールしない」とコメントしていた。**顧客 DB への接続がプロセスに残り続ける**

どちらも CLAUDE.md の「既知の罠」に記録した。**1 は「フェイクでは再現しない」種類の不具合である** — この機能のテストの中心を「自分自身の DB を実際にスキャンする」に置いたことで見つかった。

**カタログは MCP に出さない**（ADR-0041 の却下案）。カタログは*観測*であって、レビューも承認も受けていない。エージェントに出すのは `approved` の版だけである（ADR-0010）ため、出すと**審査を通っていない語彙がエージェントの文脈に入る経路**ができる。表と列の名前それ自体が機微であることも理由である。**「まだ出していないだけ」に見えないよう、`packages/mcp-server/tests/test_tool_inventory.py` が出しているツールを数え上げて固定した** — ツールを足すと落ちるので、出してよい理由を確かめる機会が必ず来る。

**ACA Job はこの ADR では作らない**（決定10）。Bicep は `az bicep build` で構文までしか確かめられず、**課金なしに動作を検証できない**。「書いたが動かしていない IaC」を残すのはこのリポジトリが避けている形なので、`P2A-19` として記録した。

### `P2A-20` Web の認証を MSAL にする（**完了。2026-09-13**）

設計は [ADR-0045](adr/0045-web-auth.md)（決定 10 件）。

**着手して分かったのは、後回しにした理由が誤っていたことである。**
ADR-0044 決定9 はこう書いていた。

> **MSAL を入れない。** SPA のリダイレクト URI はアプリ登録の変更を伴い、
> **デプロイ窓なしに検証できない**。

**「登録」と「デプロイ済みオリジンの検証」を混同していた。**

| 何を | デプロイ窓が必要か |
|---|---|
| `http://localhost:5173` を SPA のリダイレクト URI として登録する | **不要**（Graph への PATCH だけ。課金なし） |
| デプロイ済みオリジンを登録する | 必要（ホスト名が provision 後にしか分からない） |
| 対話的なサインインの往復を確かめる | **人がブラウザで認証する必要がある**（デプロイ窓とは別） |

1 番目が不要だったので、**貼り付けをやめて MSAL を入れた**。
ADR-0044 に補記1 を書いて撤回を記録した。

**Entra の文書から測った 3 つの事実**（ADR-0045 決定3・4）:

| 事実 | 帰結 |
|---|---|
| **HTTP は localhost だけ例外** | デプロイ環境では https を強制する |
| **localhost ではポートが照合で無視される** | 1 つ登録すれば `vite preview`（4173）でも通る。**ポートだけ違う URI を足してはいけない**（サーバが任意に 1 つ選ぶ） |
| **`spa` 型で登録しないと CORS で失敗する** | `web` 型では動かない |

`scripts/setup-app-role.py` が `spa.redirectUris` を登録する。
**複合プロパティの罠**（`appRoles` / `optionalClaims` と同じ。部分更新すると
既存が丸ごと消える。`P1-09` の罠1）を `merge_spa_redirect_uri` で受け止め、
**localhost を 2 つ登録しようとしたら拒否する**。

**ほかの決定**:

- **リダイレクト方式。ポップアップを使わない**（決定2）。ポップアップの
  ブロックは**静かな失敗**である
- **トークンは `sessionStorage`**（決定7）。ADR-0044 の「メモリのみ」は
  **撤回した** — リダイレクトはページ遷移をまたぐので、メモリだけでは
  PKCE の verifier が消えてフローが成立しない。`localStorage` は却下
  （XSS で持ち出されたトークンが再起動後も有効になる）
- **貼り付けの口を削除した**（決定8）。2 つの経路を残すと、MSAL が動かない
  ときに貼り付けへ逃げる運用が生まれ、**「サインインが壊れている」ことに
  誰も気づかない**
- **設定が無ければ MSAL を初期化しない**（決定9）。半端に初期化すると、
  押したときに `AADSTS900971` のような**設定の誤りに見えないエラー**になる
- **クライアント用のアプリ登録を分けない**（決定5）。テナントへの書き込みが
  増える割に、得るものが少ない

**実測で分かったこと**:

- **`.default` と `user_impersonation` は同じトークンを生む。**
  `aud=<appId>` / `scp=user_impersonation` / `roles=[platform-admin]` /
  `idtyp=user` で、**デプロイ窓で API が受け入れたトークンと同じ形**である。
  つまり決定6 は読みやすさの選択であって、動作の違いではない
- **MSAL の型に自前の型を合わせる必要があった。** `MsalLike` を狭く作ったら
  実物の `PublicClientApplication` を渡せなかった。**キャストで潰さず実物の
  形に合わせた** — 潰すと偽物だけが通るテストになる

**確かめていないこと**:

- 対話的なサインインの往復は、この時点では検証していなかった。**2026-12-30 に
  運用者が認証して確かめた**（`P2A-23`、ADR-0045 補記1）
- **デプロイ済みオリジンでの動作は `P2A-21`**

Web のテスト 58 → **89 件**。`@azure/msal-browser`（MIT、約 256 kB）は
**認証を設定したときだけ動的に読み込む**。

---

### `P2A-22` ロックファイルが 2 つあった（**完了。2026-09-13**）

- **状態**: **完了**（2026-09-13）。`apps/web/package-lock.json` を削除し、
  `.gitignore` に `package-lock.json` / `npm-shrinkwrap.json` を追加した
- **由来が分かったので消した。** 未着手のときの懸念は「`.gitignore` にも
  入っていないので、意図して置かれた可能性がある」だった。
  `git log --follow` で追うと**コミットは 1 つだけ**で、それは
  `da37b7e`「fix(mcp): Container Apps の FQDN で 421 Invalid Host header に
  なるのを修正」だった。**そのコミットが触った他のファイルは
  `infra/` と `packages/{core,mcp-server}` だけ** — つまり
  **MCP の修正中に `npm install` を実行して、その副産物が一緒に
  コミットされた**ものであり、意図的な追加ではなかった
- **消してよいと判断した根拠**:
  - **由来が事故である**（上記）
  - **リポジトリ内のどこからも参照されていない**（`grep` で確認。
    CI も `justfile` も pnpm しか使わない）
  - **実測で `npm ci` が既に失敗する**
    （`Missing: stackback@0.0.2 from lock file`）。2026-08-28 のまま
    古くなっており、その後に足した cytoscape と `@azure/msal-browser` の
    解決情報が無い
- **`.gitignore` に入れたのは再発を防ぐため。** 事故の形（`npm install` を
  叩いて `git add -A`）に対して効く唯一の構造的な手当てである
- **確かめていないこと**: `azure.yaml` は `apps/web` を `language: js` で
  ビルドするので、**azd がどちらのパッケージマネージャを選ぶかは実機で
  確かめていない**。壊れたロックファイルがあると npm を選んで失敗しうるが、
  **消した今はその曖昧さ自体が無い**
- **出典**: `P2A-03` の実装中に `pnpm install` の前提を確認していて気づいた
  （2026-09-13）

---

### `P2A-21` デプロイ済みオリジンでの Web のサインイン

- **状態**: 未着手（**要デプロイ窓**）
- **優先**: 中
- **内容**: Static Web Apps のオリジンを SPA のリダイレクト URI として登録し、
  デプロイ済みの画面からサインインできることを確かめる

```bash
# provision 後にホスト名が分かる
azd env get-values | grep SERVICE_WEB_URI
uv run python scripts/setup-app-role.py --spa-redirect-uri "https://<host>"
```

- **もう 1 つ未確認のこと**: **`VITE_*` はビルド時にバンドルへ埋め込まれる。**
  azd の `deploy` が web をビルドするとき、`azd env` の値が
  `VITE_ENTRA_CLIENT_ID` として渡るかを確かめていない。渡らなければ
  `azure.yaml` か `infra/modules/web.bicep` に手当てが必要になる
- **なぜ今やらないか**: ホスト名が provision 後にしか分からず、
  **デプロイ窓が必要**（`azd up` 約 11 分 + `azd down --purge` 約 24 分）
- **出典**: `P2A-20` の設計（ADR-0045 決定10）で意図的に範囲外にした

---

### `P2A-03` / `P2A-04` Web でのレビュー・承認とグラフ可視化（**完了。2026-09-13**）

設計は [ADR-0044](adr/0044-review-ui.md)（決定 9 件）。

**「見た目と操作の設計（人の好み）」として後回しにしていたが、半分は好みでは
なかった。** 配色や余白は好みである。しかし**この画面は人が「承認する」と決める
場所**であり、API が既に知っている事実を画面が落とすと、**落としたことは画面に
出ない**。

**設計の中心は決定1 である。** [ADR-0016](adr/0016-semantic-diff.md) 決定5 は
空白ノードが多すぎたら差分を**計算せず**「計算できなかった」と返すと決めた。
画面が「追加 0 / 削除 0」と出すと、**レビュアは「変更が無い」と読む**。
実際には「測っていない」で、**承認の判断が逆になる**。

だから差分を **4 つの状態**として扱う（実装して分かったが 3 つではなかった）。

| 状態 | 画面 |
|---|---|
| 基準の版が無い（最初の版） | 「比較する基準がない」と明記 |
| **計算していない** | **警告色 + 理由 + 「変更が無いという意味ではありません」** |
| 計算して変更なし | 「変更はありません」と明記 |
| 計算して変更あり | 中身を出す。**`modified_terms` が `null` のときは「測っていません」**（0 件と書かない） |

**ほかの決定**:

- **承認できない理由を文章で出す**（決定3）。無効なボタンだけだとレビュアは
  壊れていると思う。**主体が分からないときは「できる」と言い切らない** —
  押すと 422 になることがある
- **消えた用語を最も目立たせる**（決定4）。`approve` が 422 で止める条件なので、
  押した後より押す前に分かるほうがよい
- **グラフは SPARQL で引く**（決定5）。Turtle をブラウザで解析しない —
  **この製品がエージェントに提供している口をそのまま使う**（画面が動くことが
  その口の検証になる）。**`draft` は描けない**ので、空のグラフではなく
  「射影されていないため描けない = エージェントからも見えない」と出す
- **上限を超えたら「全部は描いていない」と言う**（決定5）。グラフには封筒が
  あるので切り詰めてよいが、黙ってはいけない
- **判断は純粋関数に置く**（決定6）。描画は検証できないが判断は検証できる。
  `vitest` を入れて **58 件**
- **LLM 生成であることを最上部に出す**（決定7）。試行回数も出し、
  **3 回以上なら「モデルがこのスキーマを扱いかねている」と書く**
- **`reason` を画面では必須にする**（決定8）。API では任意（`postdeploy` を
  壊さないため）だが、`P2B-08` が「人が操作する経路では必ず書かせる」と
  約束していた分である

**ADR-0004 が求めていた仕組みを作った**（決定2）。`openapi.json` と
`apps/web/src/api/schema.ts` は gitignore された生成物なので、**Web が
import した瞬間に CI の型検査が落ちる**状態だった。ADR-0004 は受け入れる
コストとして「生成漏れによる不整合を CI で検出する仕組みが必要」と書いて
いたが、**作られていなかった**。

- web ジョブに `uv` と生成ステップを足した
- **`web` の paths-filter に `packages/api/**` と `packages/core/**` を足した** —
  API を変えて Web の型が壊れても web ジョブが動かなければ、検出の仕組みとして
  意味がない

**`GET .../diff` だけは生成された型が無い**（`dict[str, Any]` を返すため
OpenAPI に `additionalProperties: true` としか出ない）。Web は手書きの型を
持つしかない（ADR-0004 の例外）。**代わりに
`packages/api/tests/test_web_contract.py` が TS のファイルを実際に読んで鍵を
突き合わせている** — TS に欄を足すと落ちることを実測で確認した。

**2026-12-30 に画面を作り替えた**（ADR-0044 補記2）。タブをやめ、オントロジーの図と
レビューを 1 つの画面に並べた。**図は、それまで一度も描けていなかった**
（`GET` で呼んでいて 405。版のグラフも指定していなかった）。画面の呼び出しを
OpenAPI のパスとメソッドに突き合わせるテストを足した。図を開いただけで用語の参照回数が
増えないよう、SPARQL の要求に `purpose` を足した（ADR-0018 補記2）。`AUTH_MODE=disabled` での
表示と操作は実ブラウザで見た。サインインの往復も `P2A-23` で見た（ADR-0045 補記1）。

**作った時点（2026-09-13）で確かめていなかったこと**:

- **描画そのものを検証していない。** ブラウザを持たないので、確かめたのは
  純粋関数（58 件）・型検査・ビルドまでである。**「動作を確認した」と
  書いていない**
- **デプロイ環境での認証は `P2A-20`。** MSAL を入れていない — SPA の
  リダイレクト URI はアプリ登録の変更を伴い、**デプロイ窓なしに検証できない**
  （ADR-0042 決定5 で azd の `containerapp-job` 対応を「確認できないから
  依存しない」とした判断と同じ）。当面はトークンを貼る（**メモリのみ。
  `localStorage` に書かない**）

**バンドルを分割した。** cytoscape が約 445 kB あり、レビューの経路（主たる
用途）がその分を払う理由が無いので、グラフのタブを開いたときだけ読み込む
（`React.lazy`）。

---

## デプロイ窓の実機確認（**完了。2026-09-13**）

**1 回の窓で 9 項目すべて確認した。** `azd up` 14 分 46 秒 / 検証 約 7 分 /
`azd down --purge` 26 分 56 秒。**撤収は副作用で確認した**（`az group exists` が
`false`、Key Vault と Cognitive Services の論理削除も残っていない）。

| # | 確認したこと | タスク | 結果 |
|---|---|---|---|
| 1 | アプリロールの定義（Graph への PATCH） | `P2A-09` | **通った** |
| 2 | ロールの割り当て | `P2A-09` | **通った** |
| 3 | 実トークンの `roles` に `platform-admin` | `P2A-09` | **乗った** |
| 4 | デプロイ済み API で `platform-admin` が実際に効く | `P2A-09` | **効いた**（`postdeploy` が名前空間を作成 → `approved` まで通過） |
| 5 | `idtyp: "user"` が v2.0 のアクセストークンに乗るか | `P2A-18` | **乗った**（[ADR-0035 補記1](adr/0035-actor-type.md)） |
| 6 | ACA Job が起動して `Succeeded` で終わるか | `P2A-19` | **成功**（33 秒） |
| 7 | `postdeploy` がジョブのイメージを差し替えるか | `P2A-19` | **差し替わった**（プレースホルダではなく API のイメージ） |
| 8 | マネージド ID で PostgreSQL とソース DB に届くか | `P2A-19` / `P2A-01` | **届いた**（14 テーブル） |
| 9 | **実モデルが検証を通る Turtle を返すか** | `P2A-02` | **1 回目で通った**（`attempts: 1`） |

### 設計の判断が実機で成立したこと

**`SCAN_JOB_TRIGGER_TYPE="Manual"`**（[ADR-0042](adr/0042-scan-job.md) 決定1）。
デプロイしても**自動では 1 度も走らない**状態が、出力とジョブのリソース定義の
両方で確認できた。

**`MODEL_ENDPOINT="https://oai-<token>.openai.azure.com/"`**（ADR-0043 決定8）。
`kind: 'AIServices'` ではなく `kind: 'OpenAI'` を「1 回の窓で確かめきるために
確実さを取る」として選んだ判断が当たり、`{endpoint}/openai/deployments/...` が
そのまま成立した。

**候補は `draft` のまま射影されなかった**（ADR-0043 決定5）。
`status=draft` / **`projected_at=None`** = エージェントから見えない。

**`scan_runs` が人間と機械に分かれた**（ADR-0042 決定2）。
API から実行した run は `started_by` が私の `oid`、ジョブが実行した run は
`AZURE_CLIENT_ID`（マネージド ID）だった。

**監査に出自が残った**（ADR-0043 決定10）:

```
実機確認: カタログから候補を生成する
LLM による生成(model=gpt-4.1、deployment=ontology-proposer、
api-version=2024-10-21、試行 1 回)。**人間のレビューを経ていない候補である**
```

### 生成されたオントロジーの中身（`P2A-02` の質）

**検証を通るだけのゴミではなかった。** 自分自身の DB の 3 テーブル
（`namespaces` / `ontology_versions` / `term_owners`）から 356 行。

| 何が出たか | 数 |
|---|---|
| `owl:Class` | 3（テーブルごとに 1 つ） |
| `owl:DatatypeProperty` | 24 |
| **`owl:ObjectProperty`** | **1**（外部キー `ontology_versions.namespace → namespaces.name` を関係にした） |
| `sh:NodeShape` | 3（`NOT NULL` を `sh:minCount 1`、型を `sh:datatype` に） |
| `base_iri` の外の主語 | **0** |

**外部キーを関係に変えたことが、スキーマからオントロジーへの帰納が
起きている証拠である。** 列を機械的にプロパティへ写しただけなら
`owl:ObjectProperty` は出ない。

### 窓の中で見つけて直した不具合（4 件）

**どれもローカルのテストでは出ない。**

| 何が起きたか | どこ |
|---|---|
| `subprocess(..., text=True, encoding="utf-8")` が `az` の cp932 警告で落ち、`proc.stdout` が `None` になって **`AttributeError` という原因を指さない例外**になった | `scripts/setup-app-role.py` |
| `--body '{...}'` が **Windows の `az.cmd` に再解析されて壊れ**、`"..." の使い方が誤っています` という az でも Graph でもないエラーになった | 同上 |
| **`--dry-run` が `az ad sp create` を実行していた**（実際にサービスプリンシパルが作られた） | 同上 |
| `MSYS_NO_PATHCONV=1` が `az storage blob download --file` の POSIX パスも変換しなくして落ちた | 検証手順（CLAUDE.md の既知の罠そのもの） |

### 残った未確認

**`platform-admin` を持たない主体が 403 になること**は確かめていない。
手元のトークンにはロールが付いているので、**別の主体を用意しない限り
実機では確かめられない**。ローカルのテストでは確認済みである
（`packages/api/tests/` の RBAC のテスト）。**「確かめた」と書かないために
ここに残す。**

---

### `P2A-18` `idtyp: "user"` が実トークンに乗るかの実機確認（**完了。2026-09-13**）

- **状態**: **完了。乗る**
- **優先**: 低
- **結果**: [ADR-0035 補記1](adr/0035-actor-type.md)
- **出典**: `P2A-16`（ADR-0035 決定7）が「実機で確かめていない」として残した

デプロイ窓（`P2A-09` / `P2A-19` / `P2A-02` と同時）で実測した。

```
{"idtyp": "user", "roles": ["platform-admin"], "ver": "2.0", "appid": null}
```

**`scripts/setup-app-role.py` が設定する組み合わせ**（`optionalClaims.accessToken`
に `idtyp`、`additionalProperties` に `include_user_token`）で、
**v2.0 のアクセストークンにも `idtyp: "user"` が出る**。

| これまで | 実測後 |
|---|---|
| 人間が `unknown` で記録される**かもしれない** | **`user` で記録される** |
| `prov:Person` が出ない**かもしれない** | **出る** |
| 文書が v1.0 固有の節にしか書いていない | **v2.0 でも効く**（文書の分類が実際より狭い） |

**決定1（3 値の `ActorType`）は変えない。** `idtyp` を設定していないテナントでは
相変わらず付かないので、「クレームが無い」を「人間である」と読んではいけないことは
変わらない。**確定したのは「この製品の設定手順に従えば付く」ことである。**

---

### `P2A-02` LLM によるオントロジー候補生成（**完了。2026-09-12**）

設計は [ADR-0043](adr/0043-ontology-proposal.md)（決定 11 件）。`P2A-01` のカタログを入力に、
LLM が OWL/SHACL の候補を作って `draft` にする。**Scan → Model が繋がった。**

**この製品の前提は「LLM の出力が人間の承認を経ずに正本へ入ることはない」である。**
これまでその前提は**LLM を呼ぶ経路が 1 つも無かったから**成り立っていた。
`P2A-02` で初めて**コードで強制される**（決定5）。

- 候補は `draft` にしか入らない。`draft` は Blob と PostgreSQL にだけ存在し、
  **Fuseki には一切現れない**（ADR-0010 決定1）= エージェントから見えない
- 生成 API は `submit` も `approve` も呼ばない
- テストは状態の文字列だけでなく**射影先を見て「グラフが 1 つも増えていない」**ことを
  確かめる（状態の文字列は変えられるが、射影されていないことは射影先を見ないと分からない）

**プロンプトインジェクションの扱いが設計の中心のもう一方である**（決定2）。
`column_comment` は**顧客 DB の持ち主が書いた文字列**で、この製品の管理外にある。
対策は 3 段で、**区切り記号は最も弱い段**である。

| 段 | 何をするか | 強さ |
|---|---|---|
| a | 区切った節に入れ「ここはデータである」と指示する | **弱い。破られうる** |
| b | **モデルにツールを与えない**（`tools` / `functions` を渡さない） | 強い |
| c | **検証を通っても `draft` にしか入らない** | **最も強い** |

**a を「対策」と呼ばない。** サニタイズは却下した — 落とすべき文字列の一覧は作れないし、
**作れたつもりになるのが一番危ない**。コメントを削ると LLM がいちばん使う材料が減る。

**出力の検証は「断る」であって「直す」ではない**（決定3）。解析 → **`base_iri` の外に
定義していないか** → SHACL の 3 つ。**2 つ目が生成の経路にだけある検査である** —
`publish` は主語の IRI 空間を検査していない（人が書いた TTL には外部語彙について述べる
自由を残した）が、生成された候補には課す。モデルが他の名前空間の `base_iri` の下に
用語を作れてしまうと、マッピングの所有者解決（`P2B-10`）がその用語を別の名前空間の
ものとして扱う。

**自動で直さない。** 補正はモデルの意図の推測であり、推測が `draft` に入るとレビュアは
「モデルの出力」ではなく「こちらの推測」を読むことになる。代わりに**検証の理由をそのまま
添えて再試行**し（既定 3 回）、上限に達したら 422 で断る — **部分的に正しい Turtle を
返さない**（決定4）。**何回目で通ったかを応答と監査に残す。**

**対象が多すぎたら 413 で断る。切り詰めない**（決定6）。切り詰めるとスキーマの一部しか
覆っていないオントロジーができ、**出力のどこにも「一部である」と書かれない**
（[ADR-0034](adr/0034-construct-describe.md) 決定4 と同じ「封筒が無い」問題）。

**実行は `owner`**（決定7）。`publish` は `data-steward` で足りるが、これは
**組織のスキーマのメタデータをモデルの提供者へ送る**外向きの操作で、**呼ぶたびに
課金される**。ソースの登録（ADR-0041 決定8）と同じロールに揃えた。

**API キーを使わない**（決定9）。`disableLocalAuth: true` でアカウントのローカル認証を
無効にし、マネージド ID（`Cognitive Services OpenAI User`）だけで呼ぶ。
**キーが存在しなければ、キーが漏れることもない。**

**既定のモデルは実測して決めた**（決定11。2026-09-12 / Japan East）。

| 測ったこと | 結果 |
|---|---|
| `gpt-4.1`（`2025-04-14`）の SKU | `GlobalStandard` ほかで利用可能 |
| `OpenAI.GlobalStandard.gpt4.1` の割り当て | **9,000（使用 0）** |

既定は `gpt-4.1` / `GlobalStandard` / 容量 10（測った割り当ての約 0.1%）。

**`kind: 'AIServices'`（Foundry の新しい形）ではなく `kind: 'OpenAI'` を選んだ。**
`properties.endpoint` がそのまま推論の基底になるのがこの kind で最も確実で、
**1 回のデプロイ窓で確かめきるために確実さを取った**。実機で確認できたら寄せてよい。

**実機で確かめること**（デプロイ窓）:

| 何を | なぜローカルで確かめられないか |
|---|---|
| モデルのデプロイが作られる（割り当て・SKU） | ARM と割り当ての実際 |
| マネージド ID で推論が呼べる（キー認証は無効） | Entra 認証の実際 |
| 実モデルが**検証を通る Turtle を返すか**（試行回数） | プロンプトの品質はモデルでしか測れない |
| `MODEL_ENDPOINT` の形が `{endpoint}/openai/deployments/...` で合っているか | kind ごとの実際 |

### `P2A-19` スキャンの定期実行（ACA Job）

- **状態**: **実装は完了（2026-09-12）。実機確認はデプロイ窓で行う**
- **優先**: 中
- **設計**: [ADR-0042](adr/0042-scan-job.md)（決定 8 件）
- **出典**: `P2A-01` の設計（ADR-0041 決定10）で意図的に範囲外にした

**中心の判断は「既定で動かない」である**（ADR-0042 決定1）。`SCAN_JOB_CRON` が
空なら `Manual` トリガで、**自動では 1 度も走らない**。定期実行は他人の DB へ
繰り返し接続を試み、実行ごとに課金され、運用者が気づかないうちに始まる。
頻度は「そのソースがどれだけ変わるか」と「どれだけ負荷をかけてよいか」で
決まる — **こちらが知らないこと**である。`SCAN_ALLOWED_HOSTS` を既定で
空にしたのと同じ向きの判断。

**掃引の対象は登録済みの全ソース**で、名前空間で絞らない（決定2）。
`reconcile` と同じ**システムの保守処理**の位置にある。**トリガに引数が無いのは
意図** — 対象を選べる口を作ると「誰がどの DB をスキャンできるか」が名前空間の
権限の外に出る（ADR-0041 決定8 が避けたこと）。

**終了コードは「掃引が走ったか」しか語らない**（決定3）。1 つの顧客 DB が
落ちていることをジョブの失敗にすると、ACA の再試行が健全なソースを何度も
叩く。届かなかったことは `scan_runs` に `failed` として残る。**ただし
「0」を「全部うまくいった」と読ませない** — 失敗が 1 件でもあれば警告と
件数を出し、読むべき場所（`scan_runs`）を言う。

**ジョブは Core API と同じイメージを別のコマンドで動かす**（決定5）。
**Fuseki と Blob の資格情報は渡していない**（決定6）— スキャンが触るのは
PostgreSQL とソース DB だけで、**イメージが同じである以上、渡せば使えて
しまう**。`packages/api/tests/test_scan_job_infra.py` がこれをテキストで
固定する（`FUSEKI_ADMIN_PASSWORD` を env に足すと落ちる。実際に落ちることを
確認した）。

**`P2A-01` が残していた穴が 1 つ見つかった。** `SCAN_ALLOWED_HOSTS` と
`SCAN_VAULT_URL` を **Bicep に配線していなかった** — 実装もテストも揃って
いたのに、**デプロイ環境では allowlist が空のままで、ソースの登録が必ず
403 になる**状態だった。ローカルの `.env` では設定できていたので、
ローカルのテストでは気づけない。ADR-0042 を書いていて気づいた。

**azd がジョブのイメージを更新するかは確認できなかった。** `azd show` は
`host: not-a-real-host` すら黙って受け付ける（実測）ので、**受け付けたことは
対応の証拠にならない**。未確認の挙動に依存せず、`postdeploy` が
`az containerapp job update` で差し替えて**読み戻して確認する**（決定5）。

**実機で確かめること**（デプロイ窓）:

| 何を | なぜローカルで確かめられないか |
|---|---|
| ジョブが起動し、`Succeeded` で終わる | ACA の実行環境が要る |
| `postdeploy` がイメージを差し替える | `SERVICE_API_IMAGE_NAME` は azd が deploy 後に設定する |
| マネージド ID で PostgreSQL に届く | Entra 認証の PostgreSQL が要る |
| `SCAN_JOB_CRON` を設定すると `Schedule` になる | ARM の適用結果を見る必要がある |

---

`P2A-07` の補足（**完了。2026-09-12**）: 設計は [ADR-0026](adr/0026-provenance-export.md)。ADR-0006 に補記 3 を追加した。

**W3C 標準忠実を掲げる製品が、自身のメタデータだけ独自スキーマで出していた。** [ADR-0006](adr/0006-ontology-versioning-and-audit.md) 決定3 は「監査証跡を PostgreSQL に記録し、**PROV-O で表現する**」と決め、根拠の節で「監査だけ独自スキーマ、という不整合を避けられる」と書いていた。記録は実装されていたが**表現の側が未実装**で、ADR-0006 自身が却下した案（独自スキーマ）と実質同じ状態だった。

`GET /namespaces/{ns}/provenance` が `text/turtle` を返す。絞り込みと権限は `GET .../audit` と同じ（`data-analyst`）。

**PROV-O へ写そうとして、記録していない事実が 1 つ見つかった。**

`audit_events` には**「どの版から編集したか」が無い**。`publish` は `base_version` を受け取るが、lost update の検出にだけ使って保存していない（`P1-13`）。[ADR-0016](adr/0016-semantic-diff.md) 決定2 が差分の基準を「この承認によって `superseded` になる版」と決めたのは**実務上の基準**であって、著者が実際に何から編集したかではない。

つまり「2.0.0 は 1.0.0 の次に承認された」は記録されているが、「2.0.0 は 1.0.0 から派生した」は記録されていない。

**設計上の要点**:

- **ADR-0006 が名前を挙げていた `prov:wasDerivedFrom` / `prov:wasRevisionOf` を意図的に出さない**（決定2）。承認の順序から派生を出すのは、測っていないことを標準語彙で主張することである。しかも**相互運用性があるぶん害が大きい** — 外部の PROV ツールは派生の系譜として表示し、誰も疑わない。「相互運用性がある」という ADR-0006 の根拠は、嘘を書いたときの害も同じだけ大きくする（`P2A-15` で `base_version` を保存すれば出せる）
- ~~**主体を `prov:Person` / `prov:SoftwareAgent` に分けない**~~（決定3）。**`P2A-16` で条件付きで出すようになった**（2026-09-12、[ADR-0035](adr/0035-actor-type.md)）。判断は変わっていない — **記録していないものは主張しない**。変わったのは「記録するようにした」ことである。**四眼原則を記録する監査証跡で、人間の承認を自動化された行為として見せるのは最悪の誤りである**
- **行為の種類を独自の下位クラスで保つ**（決定4）。`ont:Publish` 等を `rdfs:subClassOf prov:Activity` として併記する。`prov:Activity` だけにすると「何をしたか」が消える。**対応表に無い `action` は種類を名乗らせない** — 知らない行為を既知のどれかに丸めると、未知の行為が既知の行為として集計される。生の文字列は `ont:action` / `ont:subject` に必ず残す
- **`published` だけが `prov:generated`**（決定4）。全部を `generated` にすると「1 つの実体が 5 回生成された」という読めない記録になる
- **切り詰めを RDF の中に書く**（決定5）。ADR-0016 決定5 / ADR-0020 決定3 / ADR-0021 決定1 / ADR-0022 決定5 / ADR-0025 決定3 と**同じ原則の 6 例目**。`ont:truncated` は**偽でも明示的に**出す（RDF は「無い」と「返していない」を区別できない）。`ont:includes` で束と行為を結ぶのは、旗だけでは「どの行為がその束の中身か」が辿れず使えないため
- **トリプルストアには射影しない**（決定6）。ADR-0023 決定7 と同じ理由（出自の記録はどの版にも属さないので版の名前付きグラフに混ぜられない）
- **IRI の空間を分ける**（決定7）。版は `urn:ontology:revision/<ns>/<version>`。**版のグラフ IRI（`urn:ontology:graph/...`）を流用しない** — あれは「その版のトリプルが載るグラフ」の識別子で、版そのものではない

**外部由来の文字列で Turtle を壊せないようにした。** `actor` は `AUTH_MODE=disabled` では任意の文字列になりうる。符号化しないと IRI が途中で閉じ、**書き出し全体がパースできなくなる**か、最悪トリプルが注入される。テストは書き出しを**パースし直して**検査する（文字列一致だと壊れた Turtle を「それらしい文字列が入っている」で通してしまう）。

**却下したもの**: `Accept: text/turtle` で `/audit` に内容交渉させる（JSON には `cursor` が要るが RDF では意味が薄く、**同じ URL が表現によって違うパラメータを取る**形になる）/ `prov:wasRevisionOf` を「版の連番」として出す（外部ツールは派生として読む。説明は機械に届かない）/ ~~JSON-LD で返す~~（`@context` の公開先という新しい問題が生まれる → **`P2A-17` で「公開しない」ことで消した**。2026-09-12、[ADR-0036](adr/0036-jsonld-serialization.md)）/ 監査イベントを PROV-O のまま PostgreSQL に保存する（ADR-0006 が既に答えている）。

**未解決**: **カーソルページングが無い**（大きな名前空間は `since` / `until` で期間を区切る）/ **IRI が `urn:` なので dereferenceable ではない**（外部ツールから「この版の詳細を引く」ことはできない）/ 派生関係は `P2A-15` で、主体の種別は `P2A-16` で、JSON-LD は `P2A-17` で解決した（いずれも 2026-09-12）。

テストは 655 → **709 件**。16 種類の変異で検出力を確認し、**すべて検出された**（`prov:used` を `wasDerivedFrom` にする・承認も版を生むことにする・主体を `SoftwareAgent` にする・切り詰めていないとき `truncated` を書かない・IRI の符号化をやめる・バージョンの検証をやめる・対象の前置きの検査をやめる・生の `subject` を出さない・未知の `action` に既定のクラスを当てる・束と行為の結び付きをやめる・理由が空でも `comment` を出す・名前空間名を検証しない・差分が無くても `diffSummary` を出す・切り詰めを件数と上限の比較で判定する・権限を確かめない・MIME 型を `application/json` にする）。

`P2A-14` の補足（**完了。2026-09-12**）: 設計は [ADR-0034](adr/0034-construct-describe.md)。ADR-0025 に補記を追加した。

ADR-0025 決定8 が **400 で断っていた**のを解除した。断っていた理由は「実装していないから」ではなく**通すと 502 になっていた**からである。

**実測して原因の所在を訂正した。**

```
Accept=text/turtle                     -> 200 text/turtle  len=254
Accept=application/sparql-results+json -> 200 text/turtle  len=254
Accept=*/*                             -> 200 text/turtle  len=254
```

**Fuseki は `CONSTRUCT` に対して `Accept` に関わらず Turtle を返す。** 502 の原因は「`Accept` の食い違い」ではなく **`query` が `_send_json`（`response.json()`）を通っていたこと**だった。ADR-0025 が挙げた「内容交渉が要る」は**必要条件ではなかった** — 要ったのは **JSON として解析しない経路**である。それでも `Accept: text/turtle` を送るのは**プロトコルとしての正しさ**で、持ち込みストアが `Accept` を尊重するかもしれない（**Fuseki だけを見て「不要」と結論しない**）。

**設計上の要点**:

- **クエリの形の判定を 1 か所に置く**（決定1）。`query_form` をガードとルータの両方が使う。**判定が 2 か所にあると、ガードが通した形と扱う形が食い違う** — ADR-0025 決定8 が直したのと同じ形の不具合になる。**未知の形は通さない**（推測して扱わない）
- **`SparqlStore.construct` を足す**（決定2）。`query` の `dict` 契約は変えない（ADR-0025 がストリーミングを却下した根拠である）。**抽象メソッドにする** — 既定実装で例外を投げると持ち込みストアで黙って 500 になる
- **同じエンドポイントで返す**（決定3）。それが SPARQL 1.1 Protocol の振る舞いで、ADR-0001 はそれをハード境界にすると決めている。**URL を分けるとクライアントがクエリを送る前に形を判定しなければならない**（ADR-0026 / ADR-0031 が別 URL を選んだのとは事情が違う — あちらは同じデータの 2 表現でパラメータも違った）
- **上限を超えたら切り詰めずに 413**（決定4）。**ADR-0025 決定5 とは意図的に違う判断**で、理由は 1 つで十分に強い — **RDF には封筒が無い**。`SELECT` の結果は JSON の封筒に「切り詰めた」と書けるが Turtle には書けず、トリプルを足せば利用者のグラフにこちらの主張を混ぜる。ヘッダに書いても**エージェントは見ない**（ADR-0017 決定3）。つまり**切り詰めた RDF は、切り詰めたと言えないまま完全な RDF として届く**
- **解析する費用を認める**（決定5）。バイト数はトリプル数の代理にならない（接頭辞と IRI の長さで 10 倍変わる）。**ADR-0025 が既に受け入れている未解決と同じもの**で、新しい未解決を作ったのではない。CPU バウンドなので `asyncio.to_thread` に逃がす
- **応答は解析し直した Turtle**（決定6）。どうせ解析するので形を 1 つに決める
- **行とトリプルを混ぜない**（決定7）。`returned_row_count` を NULL 可にし、`returned_triple_count` を足した。**`0` を書かない**。~~`ASK` の既存の振る舞いは変えていない~~（**`P2B-22` で解決した**。2026-09-12、[ADR-0039](adr/0039-ask-row-count.md)）
- **MCP は `head` / `results` を偽造しない**（決定8）。`turtle` / `triple_count` / `form` を返す。空の `results` を付けるとエージェントは「0 行だった」と読む

**実物の Fuseki に対して検証した**（`test_construct_fuseki.py`）。**フェイクでは検証できない問題**だったので、`Accept: text/turtle` で実際に Turtle を受け取れること、既定グラフだけを見ること、上限の計数が実際の書き方に対して働くことを固定した。

**却下したもの**: 切り詰めて旗を立てる（**旗を立てる場所が無い**。加えて空白ノードの構造が割れる — RDF は単調なので偽にはならないが、`owl:Restriction` から `owl:onProperty` が落ちた断片は**無意味**である）/ 専用 URL / `query` の戻り値を `dict | str` に広げる（呼び出し側が毎回型を判定することになる）/ 応答をそのまま転送する（トリプル数を数えられない = 上限が無い状態に戻る）/ バイト数で上限をかける。

**未解決**: 応答全体を解析する（`arq:queryTimeout` が事実上の防波堤）/ 上限を超えると結果が得られない / 空白ノードのラベルが保たれない / ~~**`CONSTRUCT` の結果に廃止済み用語の警告を出していない**~~（**`P2B-23` で解決した**。2026-09-12、[ADR-0038](adr/0038-rdf-deprecation-warning.md)）/ `DESCRIBE` の内容はストア依存（SPARQL 1.1 が規定していない）。

**副産物**: FastAPI は戻り値の注釈が `dict[str, Any] | Response` になると応答モデルを組み立てられず、**収集時に `FastAPIError` で全テストが落ちた**（実測）。`response_model=None` を付け、応答の形を `responses` で明示した。

テストは 829 → **883 件**。18 種類の変異で検出力を確認した。**うち 2 件が最初「生き残った / 当たらなかった」** — (1) `Accept` を JSON に変える変異が**実物の Fuseki では検出できなかった**（Fuseki が `Accept` を無視するため。これが上記の原因の訂正につながった）ので、`httpx.MockTransport` でヘッダを固定するテストを足した。(2) 413 の変異は整形後の文字列と食い違って適用できていなかったので、パターンを直して再実行した。最終的に 18/18 を検出した。

`P2A-15` の補足（**完了。2026-09-12**）: 設計は [ADR-0027](adr/0027-revision-lineage.md)。ADR-0026 に補記を追加した。

`publish` は `base_version` を受け取っていたが、**lost update の検出にだけ使って捨てていた**（`P1-13`）。検査が通れば「編集の基準は当時の最新版だった」と分かっているのに、その事実をどこにも書いていなかった。`ontology_versions` に保存し、`prov:wasDerivedFrom` を**測った事実として**出せるようにした。

**素直に 1 列足すだけでは足りなかった。** `NULL` に 2 つの意味が同居する。

| `edited_from_recorded` | `edited_from` | 意味 |
|---|---|---|
| `false` | `NULL` | **分からない**（宣言されなかった）。**既存の全行がこれ** |
| `true` | `NULL` | この名前空間に先行する版が無かった（最初の版） |
| `true` | `'1.0.0'` | 1.0.0 から編集した |

3 つ目を 2 つ目と同じ `NULL` にすると、**「宣言されなかった」が「派生していない」として読める**。

**設計上の要点**:

- **列を 2 本にする**（決定1）。文字列の番兵（`''` / `'-'`）で 3 状態を表す案は、**バージョン文字列として妥当な値と区別がつかなくなる**ので採らない（`_VERSION_PATTERN` は英数字 1 文字を許す）
- **最初の版は「先行版なし」として記録する**（決定2）。`publish` の時点で名前空間の行ロックを持っているので、`latest is None` は推測ではなく**測った事実**である
- **基準を渡さなかった版に「当時の最新版」を書かない**（決定2）。それは ADR-0026 決定2 が API の手前で拒否したもの（承認の順序を派生として主張する）を、**正本に書き込む**形である。**正本に書いた推測は、後から事実と区別できない**
- **名前は `edited_from`。`base_version` を使い回さない**（決定3）。API には既に `base_version` があり、**`diff` / `deprecation` の応答では「差分を取る相手」という別の意味**を持つ。名前の共有は概念の同一視として読まれる（ADR-0026 決定7 で「版のグラフ IRI を版そのものに流用しない」と決めたのと同じ話）
- **backfill しない**（決定4）。版の `id` 順に並べて直前の版を親とすればそれらしい系譜が作れるが、それは決定2 が拒否したものと同じである
- **PROV-O には「記録されているか」も出す**（決定5）。`ont:editedFromRecorded` は真偽どちらでも出す。ADR-0025 決定3 / ADR-0026 決定5 と**同じ原則の 7 例目**
- **版の行が引けなかったときは旗すら出さない**（決定5）。`false` は「行を見て、記録されていなかった」であり、**行を見られなかった**ことと混ぜない（`audit_events` には名前空間への外部キーが無いので、名前空間を削除して同名で作り直すと版の行が無い監査イベントが残りうる）
- **書き出しで引く版は、監査イベントが参照しているものだけにする**（決定6）。対象（`<名前空間>@<バージョン>`）の解析規則を `ontology_core.prov.referenced_versions` に閉じる — 2 か所にあると「実体は出るが系譜が出ない」という静かな不整合になる

**却下したもの**: `audit_events` に列を足す（`prov:wasDerivedFrom` は実体と実体の関係であり行為の属性ではない。そして `GET .../versions/{v}` が系譜を返せなくなる）/ 単一の nullable 列で「根または不明」とする（この作業が直している問題そのもの）/ `base_version` を必須にする（既存のクライアントを壊すうえ、**最初の版には渡せる値が無い**ので問題は解けない）/ 既存の行を版の順序から backfill する。

**未解決**: **`base_version` を渡さないクライアントには系譜が付かない**（最初の版を除いて `false` になる。README で渡すことを勧めた）/ 既存の版には系譜が無い / `edited_from` に外部キーを張っていない（書き込み時に検査しているので宙に浮く参照は生まれないが、制約としては表現していない）。

テストは 709 → **733 件**。14 種類の変異で検出力を確認し、**13 件を検出した**（最初の版も「分からない」にする・基準を渡さなければ当時の最新版を親として書く・系譜を `record` に渡さない・旗を無視して辺を出す・版の行が無いときも `false` を出す・旗を出さない・他の名前空間の行も系譜に使う・`wasDerivedFrom` を `wasRevisionOf` にする・親の実体を型付けしない・`referenced_versions` の行為の門を外す・対象の形を見ない・`get_many` が名前空間で絞らない・書き出しが系譜を引かない）。**1 件は等価変異だった** — `get_many` の空集合の早期 return を外しても、SQLAlchemy の空の `IN` が「常に偽」として同じ結果を返す（往復を 1 回省くためのものなので、出力からは観測できない）。

`P2A-16` の補足（**完了。2026-09-12**）: 設計は [ADR-0035](adr/0035-actor-type.md)。ADR-0026 決定3 と ADR-0006 補記 3 に補記を追加した。

**既存の実装は既に推測していて、その推測は成り立たなかった。** `Principal.is_service_principal` は `claims.get("idtyp") == "app" or "oid" not in claims` で導出されていた（どこからも読まれていなかった）。`idtyp` は**任意クレーム**で、リソース側のアプリ登録に設定しないと発行されない。設定していないテナントではサービスプリンシパルのトークンにも付かず、そのとき最後の砦になる `"oid" not in claims` は**アプリ専用トークンにも `oid` が付くため成り立たない**。結果としてこの式は、`idtyp` 未設定のテナントのサービスプリンシパルを**人間として判定する** — ADR-0026 決定3 が「最悪の誤り」と呼んだものの逆向きである。

**3 値にした**（決定1）。`user` / `service-principal` / `unknown`。真偽値にすると「クレームが無い」が「人間である」に潰れる。`AUTH_MODE=disabled` の `Principal.local_dev()` も `unknown` である（検証したトークンが無いので人間だと名乗る根拠が無い。副作用としてローカル開発の書き出しが「`idtyp` 未設定のテナント」と同じ見た目になり、運用者が設定漏れの状態を手元で見られる）。

**列は 1 本で足りた**（決定3）。`NULL` = 問うていない（この機能より前の行）、`'unknown'` = 問うて、分からなかった。[ADR-0027](adr/0027-revision-lineage.md) 決定1 が2 本必要だったのは `edited_from` が「親の版」という値の列で `NULL` に 2 つの意味が同居したためで、こちらは最初から列挙型なので `unknown` を語彙の中に持てる。

**種別は行為ごとに記録し、主体のクラスは矛盾しないときだけ出す**（決定4）。主体の IRI は主体ごとなので、種別を主体に付けると `idtyp` を設定する前と後の行為が同じ書き出しに混ざったときに 1 つの IRI へ複数の値がぶら下がる。行為ごとの記録は**測った事実**、主体のクラスは**主体についての主張**であり、主張には一致が要る。

**`AuditRepository.record` だけ `actor_type` を必須にした**（決定6）。「署名の狭さが強制である」（`P2B-20` の教訓）を正本の表に書く 1 箇所に効かせる。**実際に mypy が `retire` の記録漏れを 1 件捕まえた。** サービス層とルータには `unknown` の既定値を置いた（安全な向き — 渡し忘れは情報を落とすだけで偽の主張はしない）ので、ルータの渡し忘れは `packages/api/tests/test_actor_type_api.py` が記録経路の**網羅**で塞いでいる。

**`idtyp` の設定手順を製品に持った**（決定7）。`just setup-app-role` が `optionalClaims` を合成する（`appRoles` と同じ複合プロパティで、部分更新すると既存の定義が丸ごと消える。`P1-09` の罠1）。**設定しなければこの機能は永久に `unknown` を記録する。**

**未解決**: ~~`idtyp: "user"` が v2.0 のアクセストークンに乗るかを実機で確かめていない~~（**`P2A-18` で確認した。2026-09-13。乗る** — [ADR-0035 補記1](adr/0035-actor-type.md)。Entra の文書は `include_user_token` を「v1.0 固有の任意クレーム」節に載せているが、**実際には v2.0 でも効く**。したがって人間の行為は `user` として記録され `prov:Person` が出る）。**`device` を `unknown` に畳んでいる**ので、デバイストークンと設定漏れは区別できない（決定2。答えたい問いは「人間が説明責任を負うか」であり、どちらも「負う人がいない」）。**主体のクラスが書き出しの範囲に依存する**（決定4。期間で切った書き出しと全件の書き出しで `prov:Person` が付くかどうかが変わりうる。行為ごとの `ont:actorType` は変わらない）。

`P2A-17` の補足（**完了。2026-09-12**）: 設計は [ADR-0036](adr/0036-jsonld-serialization.md)。ADR-0026 決定1 と ADR-0031 に補記を追加した。

**保留の理由だった「`@context` をどこで公開するか」は、公開しないことで消えた。**文書に埋め込む（JSON-LD 1.1 の正規の形）。外に置く案はいずれも**「解決できる URL を名乗っているのに解決できない」**形になる — この API のコンテキスト URL は認証が要り（JSON-LD プロセッサは Bearer トークンを持たない）、デプロイごとに違い、`production` プロファイルは内部 ingress なので最初から解決できない。リポジトリの raw URL に置けば、文書の意味が GitHub の可用性とリポジトリ名に依存する。

**同じ URL の内容交渉で返す**（決定1）。`Accept: application/ld+json`。**ADR-0026 決定1 が却下した内容交渉とは別物である** — あちらは `/audit`（JSON のページ）と RDF の交渉で、理由は「同じ URL が表現によって違うパラメータを取る」ことだった。同じグラフの 2 つの直列化はパラメータが同じなので当たらない。

**内容交渉は足すだけにした**（決定5）。既定は Turtle で、`application/json` では切り替えず、解釈できない `Accept` でも 406 にしない。`q=0`（明示的な拒否）は尊重する — 部分文字列一致で判定すると**拒否を肯定として読む**。

**用語の別名を作らなかった**（決定3）。キーは `ont:action` のまま。別名は**2 つ目の語彙**であり、Turtle の述語名と同期させ続ける義務が生まれて情報は1 つも増えない。

**2 つの直列化が同じグラフから出ることを構造で保証した**（決定6）。`provenance_graph()` / `mapping_graph()` を切り出し、同型であることを`rdflib.compare.isomorphic` で固定した。

**RDF を返す口はすべて同じ規則にした**（決定8）。`/provenance` と `/mappings/export` の両方。片方だけにすると「なぜマッピングは JSON-LD で取れないのか」に技術的な答えが無い（どちらも同じ `Graph` である）。

**変異テストで 3 つの穴が出た**（20 件中 16 件を即座に kill）。(1) `graph.serialize` の `ensure_ascii` は最後の `json.dumps` に上書きされる**死んだ設定**だった（消した）。(2) 空のグラフには rdflib 自身が `"@graph": []` を出すので「空なら空配列」という**到達しない分岐**を書いていた（消して、依存している実測をテストで固定した）。(3) **コンテキストを取り違えても同型性は壊れない**（圧縮しか変わらない）ので、ルータが渡すコンテキストを別に固定する必要があった。

**未解決**: **`urn:` の IRI は dereferenceable でないままである**（`P2A-07` の未解決のまま）。コンテキストの埋め込みが解くのは「語彙の意味をどこで引くか」であって「主体や版の詳細をどこで引くか」ではない。**コンテキストが応答ごとに繰り返される**（1 応答あたり数百バイト。解決できないコンテキストはキャッシュもできない）。**`@graph` の配列である**ので、単一のオブジェクトを期待する JSONクライアントは `@graph` を辿る必要がある（平らにはできない — 1 つの書き出しに束・行為・主体・版という複数の主語が出る）。**`Accept` の解析は RFC 9110 の完全な実装ではない**（見るのは 2 つの型だけ）。

`P2A-08` の補足（**完了。2026-09-11**）: 設計は [ADR-0025](adr/0025-result-limit-enforcement.md)。

**「効いている」ように見えて効いていない設定だった。** `SPARQL_MAX_RESULTS`（既定 10,000）は `Settings` が保持し `infra/modules/api.bicep` が注入していたが、**どこも強制していなかった**。**不変条件11 が名指しした形そのもの**である（「強制していない」を「強制している」と誤認させる）。`config.py` のコメントと README は正直にそう書いてあったが、**正直な注記は強制の代わりにならない**。

**ストア側では止められないことを実測した。**

| 調べたもの | 結果 |
|---|---|
| ARQ のコンテキスト記号 | `queryTimeout` / `updateTimeout` / `httpQueryTimeout` のみ。**行数の上限は無い** |
| `fuseki:queryLimit`（語彙に**存在する**） | **効かない**。サーバ階層とサービス階層の両方、`xsd:integer` と `xsd:long` の両方で `queryLimit 5` を設定し、12 行のデータに `SELECT` を投げて **12 行返った** |
| `fuseki:queryLimit` の読み手 | `fuseki-server.jar` 内で `pQueryLimit` を参照するのは `FusekiVocab` / `FusekiVocabG`（語彙の定義）**だけ**。実装に読み手がいない |

**Fuseki 自身の語彙にも「定義はあるが効かない設定」があった。** 皮肉だが、この作業が直した問題とまったく同じ形である。`arq:queryTimeout` は効いているので**時間は止められるが行数は止められない**。

**設計上の要点**:

- **クエリに `LIMIT` を後付けしない**（決定1）。既存の `LIMIT` / `OFFSET`・副問い合わせ・集約との相互作用で意味が変わり、**`CONSTRUCT` の `LIMIT` は解の数であってトリプル数ではない**。任意の SPARQL を書き換える実装は ADR-0001 が名前空間の隔離で避けた形と同じ
- **API の境界で応答の行数を切る**（決定2）。`ontology_core.sparql.limits.cap_bindings`。**元の辞書を壊さない** — 呼び出し側が切り詰める前の行数を記録する必要があり、破壊的に書き換えると順序の制約が生まれる
- **切り詰めたことを必ず見せる**（決定3）。ADR-0016 決定5 / ADR-0020 決定3 / ADR-0021 決定1 / ADR-0022 決定5 と**同じ原則の 5 例目**
- **伝え方は層で分ける**（決定4）。Core API はヘッダ、MCP は本文。**エージェントはヘッダを見ない**（ADR-0017 決定3 の形を再利用。新しい流儀を増やさない）
- **エラーにしない**（決定5）。エージェントは「全部は取れなかった」ことを知って続けられるべきで、413 / 422 で拒否すると回答が作れない
- **アクセスログには切り詰める前の行数を記録する**（決定6）。「何行渡したか」を記録すると**上限に張り付いているクエリが上限ちょうどの行数として並ぶだけ**になり見つけられない
- **`SPARQL_MAX_RESULTS` は 1 以上に限る**（決定7）。「0 なら無制限」という解釈を作らない — それはこの作業が直した問題の別の形である

**副産物として別の問題を 1 つ直した。** 行数の上限を設計するために「何が返るのか」を実測したところ、**ガードは `CONSTRUCT` / `DESCRIBE` を許すのに経路は 502 で落ちる**ことが分かった（`FusekiStore.query` が `Accept: application/sparql-results+json` を送るのに Fuseki は Turtle を返すため JSON の解析に失敗する）。**エージェントから見るとクエリの誤りとサーバの障害が区別できない。** ガードで 400 にし、理由を添えた（決定8）。対応そのものは `P2A-14` に分離した（内容交渉・戻り値の型・トリプル数の上限という 3 つの設計が要る）。

**既存の間欠的な失敗を 1 つ直した。** 全テストを回したところ `test_audit_query.py::test_期間で絞り込める` が **3 回に 1 回落ちた**。原因は **Python の時計と PostgreSQL の時計を比べていた**こと（`occurred_at` はサーバ側の `now()`）。docker の中と外で時計が一致しないため、境界が 2 件の間に落ちないことがある。**境界を DB から読み戻した 2 件の中点にした**（隣のテストが既にその形だった）。6 回連続で安定を確認した。CLAUDE.md に記録した。

**却下したもの**: `LIMIT` を注入する / 413・422 で拒否する（エージェントが回答を作れない）/ ストア側で止める（**できない**。将来 Fuseki が対応したら多層防御として足す）/ 応答をストリーミングして途中で切る（**API のメモリも守れる唯一の案**だが、`SparqlStore.query` が `dict` を返す契約=不変条件4 を変える必要がある。上限の主目的はエージェントに渡す量を抑えることなので、境界の切り詰めで達成する）/ `CONSTRUCT` に対応する（`P2A-14`）。

**未解決**: **ストアの応答全体は一度メモリに載る**（上限は API のメモリを守らない。時間の上限が事実上の防波堤）/ ストアの仕事は減らない / `CONSTRUCT` / `DESCRIBE`（`P2A-14`）。

テストは 633 → **655 件**。8 種類の変異で検出力を確認した（切り詰めない・ヘッダを出さない・アクセスログに切り詰め後の行数を記録する・上限ちょうどで切る・`boolean` の早期 return を外す・判定できない応答を 0 行とする・`CONSTRUCT` を許す・元の辞書を破壊的に書き換える）。**うち 1 つは最初「生き残った」** — `boolean` の早期 return を外しても後続の判定が同じ結果を返すため。`boolean` と `results` の両方を持つ応答で優先順位を固定するテストを足して意味のある分岐にした。

`P2A-14` の補足（**完了。2026-09-12**。`P2A-08` の実測で発見された）: 当時 `CONSTRUCT` / `DESCRIBE` はガードで 400 で断っており、対応には 3 つの設計が必要だった — (1) `FusekiStore.query` の内容交渉、(2) 戻り値の型、(3) **トリプル数の上限**（行数の上限とは別の量である）。いずれも [ADR-0034](adr/0034-construct-describe.md) で決めて実装した（上限超過は切り詰めずに 413 で断る — **「RDF には封筒が無い」**ため、切り詰めたグラフは切り詰めたと名乗れない）。

`P2A-06` の補足（**完了。2026-09-09**）: 設計原則「名前空間 x ロールは PostgreSQL で管理し API で強制する」の実装。根拠は [ADR-0014](adr/0014-namespace-rbac.md)。

**Phase 1 の「記録は正しく、強制が無い」状態を終わらせた。** ADR-0010 は「機構を先に作り、権限を後から締めるのは順序として妥当（逆はできない）」としてこれを意図的に受け入れていた。その後半をここで実行した。

| 操作 | 必要なロール |
|---|---|
| SPARQL 読み取り / 版の一覧 / 決定記録 / SHACL 検証 | `data-analyst` |
| `publish` / `submit` | `data-steward` |
| `approve` / `reject` | `maintainer` |
| 名前空間の削除 / ロールの付与・取り消し | `owner` |
| 名前空間の作成 / `POST /admin/reconcile` | `platform-admin`（Entra アプリロール） |

**設計上の要点**:

- **付与が 1 件も無い名前空間は「誰も権限を持たない」。** 「付与が無ければ全員に許可」のような暗黙のフォールバックは作らない。それは**「強制していない」を「強制している」と誤認させる**、この製品で最も避けたい形である（ADR-0014 決定6）。既存デプロイの移行はマイグレーション `0002_namespace_rbac` が `namespaces.created_by` から `owner` を 1 件付与する。**実 PostgreSQL で backfill を確認した**（旧スキーマで作った行に `owner` が付き、`require_two_person_approval` が `false` になる。`downgrade base` → `upgrade head` の往復も確認）
- **`reject` は `maintainer`。** 却下は「この提案を現行にしない」という決定であり、承認と同じ重みの判断である。提案者が取り下げたいなら新しい版を出せばよい（オントロジーは不変リビジョン）
- **四眼原則は名前空間ごとの設定。既定は有効。** 有効なら**その版を `publish` した主体は `approve` できない**。提案者を `publish` 側で判定したのは、`submit` が「レビューに出す」という事務的な操作でありうる（他人の draft を代わりに submit する）ため
- **`platform-admin` は名前空間の権限を飛び越えるが、四眼原則は飛び越えない**（決定5）。管理者が自分の提案を自分で承認できてしまうと、四眼原則が「管理者以外への制約」に成り下がり、規制対応の文脈で意味を失う
- **`PermissionDeniedError`（403）と `TwoPersonApprovalError`（409）を分けた。** 運用者が取るべき対処が違う。権限不足はロールを付与すれば解決するが、四眼原則違反は「別の人に承認してもらう」しかない。同じ 403 に混ぜると、ロールを足して解決しようとして解決しない
- **`principal_id` は Entra のオブジェクト ID。** UPN や表示名は変わりうるし、ゲストの `#EXT#` 形式は書き換えの罠がある（`P1-11` で実際に踏んだ）
- **DB に未知のロール文字列が入っていたら権限なしとして扱う。** 「読めない付与」を「上位ロール」と誤解すると権限が広がる
- **最後の `owner` は取り消せない**（409）。取り消せると誰もその名前空間を管理できなくなる
- **同梱サンプルの名前空間だけ `require_two_person_approval: false` で作る。** `postdeploy` が明示的にそう指定する。**「デモのために既定を緩める」のではなく「デモの名前空間だけを緩める」**（`azd up` は 1 主体で publish → submit → approve するため、既定のままでは Phase 1 の完了条件が壊れる）

**実装中に踏んだこと**: RBAC と四眼原則を入れた瞬間に既存のルータテスト 5 件が `TwoPersonApprovalError` で落ちた（**機能が設計どおり動いた結果**）。承認者用の主体を分けて `created_by != approved_by` を検証する形に直した。mypy strict では `session.execute()` の戻り値に `rowcount` が無い（`CursorResult` にしか無い）ので、`revoke` は存在確認してから削除する形にした。

**見つけたが直していない（`P2A-09` に分離）**: `platform-admin` は Entra アプリ登録の `appRoles` で定義してトークンの `roles` クレームで届くが、**その定義と割り当てが自動化されていない。** アプリ登録は `azd` の管理外（`azd down` でも消えない永続的な成果物、`P1-09`）であり、Bicep からは作れない。そのため **`azd up` の `postdeploy` は、運用者に `platform-admin` が割り当てられていないと名前空間の作成で 403 になって止まる。** README に手順（`az ad app update` と `appRoleAssignments`）を書き、`postdeploy` が 403 のときに原因を言い切るようにしたが、**設定そのものは手作業のままである。**

**実環境での確認は未実施。** ローカルでは 243 件のテストで検証しているが、Entra の実トークンに `roles` クレームが乗ること、`platform-admin` を持たない主体が実際に 403 になることは実機で確認していない。費用の出るデプロイ窓が必要（`P2A-09` の完了条件に含める）。

テストは 218 → **243 件**。

`P2A-05` の補足（**完了。2026-09-09**）: ADR-0005 決定1「SHACL 検証は pyshacl で完結させる」の実装。Java 依存は Phase 4 まで発生しない。

**2 段階で検証する。段階 1 の価値は実測で確かめた。**

| 壊し方 | 段階1（SHACL-SHACL） | 段階2（データ検証） |
|---|---|---|
| `sh:minCount "いち"`（型違い） | 違反として報告 | pyshacl が読み込み時に例外 |
| `sh:property` に `sh:path` が無い | 違反として報告 | pyshacl が実行時に例外 |
| **`sh:targetClass "C"`（リテラル）** | **違反として報告** | **適合（何も検出しない）** |
| `sh:minCoun 1`（制約名のタイプミス） | 適合 | 適合 |

**段階 1 だけが捕まえるのは 3 行目である。** 対象クラスがリテラルを指している shape はどのノードにも当たらないので、データ検証は「違反ゼロ」を返す。制約を書いたつもりが何も検査していない状態で、このリポジトリが繰り返し戦っている「静かに間違う」型の問題そのもの。1・2 行目は段階 2 では**例外**になり（「違反が見つかった」ではなく「検証できなかった」）違反箇所が失われるので、**段階 1 が落ちたら段階 2 は実行しない**。

**4 行目は両方とも検出できない（既知の限界）。** SHACL の処理系は知らない述語を単に無視する仕様なので、制約名のタイプミスは「制約が 1 つも書かれていない shape」と区別がつかない。**検出できないことをテストとして固定した**（将来 SHACL 側に仕組みが入ったらそのテストが落ちて気づける）。

**どこで止めるか**:

- `publish` では止めない。`draft` は編集途中でありうる（ADR-0010 決定1 が publish と approve を分離したのはこのため）
- `approve` で止める（**422**）。ADR-0009 決定1「形式的に決定可能なものはブロッキング」。SHACL 適合性は形式的に決定可能。**検証は状態遷移より前**に置いた（承認後の検証は意味が無い。TTL の構文検証を Blob 書き込みの前に置いているのと同じ理由）
- `POST /namespaces/{ns}/versions/{v}/validate` は**状態を変えずに報告する**。ADR-0005 の「専門家がレビューする画面で『この提案は制約に違反しています』と即座に示す」ための口
- **「検証できなかった」を違反として扱わない。** Blob へ到達できない・pyshacl が実行時エラーの場合は **502** にする。「制約を満たしている」と「確かめられなかった」を混同すると壊れた定義を承認してしまう

**実装中に自分で作った不具合**: エンドポイント関数を `validate_version` と命名したところ、同じモジュールが入口検証に使っている `ontology_core.graphs.validate_version` を**上書きして**しまい、他のハンドラの版検証が黙って効かなくなった（既存テスト 4 件が落ちて発覚）。`validate_version_shacl` に改名し、**同じ間違いを機械的に防ぐテスト**を追加した。

**何を検証しないか**: 外部の実データへの適用は Phase 3（ADR-0009 の未解決事項「Ontop 経由の連邦クエリが前提」）。オントロジーの構造規約（「すべてのクラスにラベルがあるか」等）は想定質問の `expect: empty`（`P2B-07`）が担う。**同じ役割の仕組みを 2 つ持たない。SHACL はデータの形、想定質問は語彙と規約。**

テストは 207 → **218 件**（`P2A-05` 時点）。

`P2A-09` の補足（**自動化は完了。2026-09-09。実機確認は未了**）: `P2A-06` の副作用として発生した前提を閉じた。

- **何が問題だったか**: `P2A-06` 以降、名前空間の作成には `platform-admin` が必要である。`azd up` の `postdeploy` は同梱サンプルの名前空間を作るため、**割り当てが無いと `azd up` が 403 で止まる**。しかも止まるのは約 11 分のプロビジョニングと課金を使い切った**後**である
- **なぜ Bicep で作れないか**: Entra のアプリ登録は ARM のリソースではなく `azd` の管理外にある（`azd down` でも消えない。`P1-09` に記録）。Bicep からアプリロールは定義できない
- **やったこと**:
  1. `scripts/setup-app-role.py`（`just setup-app-role`）でアプリロールの定義と割り当てを行う。**冪等**で、`--dry-run` で何をするかだけ見られる。`--principal-id` でエージェントのサービスプリンシパルにも割り当てられる
  2. `preprovision` が**プロビジョニングの前に**確認して止める。`scripts/preprovision.test.sh` で両方向の分岐を固定した
  3. `postdeploy` が 403 のときに原因を言い切る（トークンは取れているので「認証の失敗」と読み違えやすい）
- **設計上の要点**:
  - **判定はトークンの `roles` クレームで行う。** Microsoft Graph の `appRoleAssignments` を読む方法は却下した。(1) **グループ経由の割り当てを見落として偽のブロッカーになる**（ユーザーの `appRoleAssignments` は直接の割り当てしか返さない） (2) Graph の読み取り権限を要求する (3) API が見るのは `roles` クレームなので、同じものを見れば食い違いが起きない
  - **「確認できなかった」ときは止めない。** `check-platform-admin.py` の終了コードを 1（読めなかった）と 2（読めたが無い）に分け、2 だけで止める。**通すべきときに止めると、確認の仕組み自体が新しいブロッカーになる**（`az login` が切れている、スコープが違う等は起こりうる）。止めるべきときに通すと 11 分と課金を捨てるが、こちらのほうが害が小さい
  - **`appRoles` は複合プロパティなので既存の定義を落とさない。** 同じ罠を `api`（スコープと `preAuthorizedApplications`）で踏んでいる（`P1-09` の罠1）。合成は純粋関数 `merge_app_role` に切り出して、既存を落とさないこと・**同名ロールの ID を再利用すること**（作り直すと既存の割り当てが全部無効になり運用者が自分の権限を失う）を自動テストで固定した
- **残っているもの（実機確認。費用が発生するのでユーザーの確認が必要）**:
  1. 実トークンに `roles` クレームが乗ること
  2. `platform-admin` を持たない主体が名前空間の作成で 403 になること
  3. `platform-admin` が四眼原則を飛び越えられないこと（ADR-0014 決定5）
  4. `setup-app-role.py` が実テナントで通ること（**Graph への PATCH / POST は未実行**。スタブで配線を確認しただけである）
- **出典**: `P2A-06` の実装（2026-09-09）で、名前空間の作成に `platform-admin` を要求した結果として発生

`P2A-12` の補足（**完了**。2026-09-10。`P2B-03` で発見）: **緑のチェックが何も検証していない状態を作れる。**

- **何が起きるか**: `ci.yml` は `concurrency: cancel-in-progress: true` を持つ。コードを push して CI が走っている最中にドキュメントだけの push をすると、**走っていた run がキャンセルされる**。新しい run は paths-filter でコードのジョブを全部スキップし（`CLAUDE.md` しか変わっていないため）、**`success` で終わる**。結果として「最新のコミットは緑」なのに、**コードは一度も検証されていない**
- **実際に踏んだ**: `P2B-03` のコミットの CI が `cancelled` になり、次のドキュメントコミットの CI が `changes: success / python: skipped / shell: skipped / ...` で成功した（2026-09-10）。手動で `gh run rerun` して検証した
- **なぜ問題か**: このリポジトリが繰り返し避けている「見せかけの X」そのものである。ブランチ保護や「最新のコミットが緑か」で判断する運用に入ると、静かにすり抜ける
- **やったこと**: `cancel-in-progress` を `${{ github.ref != 'refs/heads/main' }}` にした。**PR のブランチでは最新のコミットだけが問題なので打ち消してよいが、main は 1 コミットずつ検証されるべきなので打ち消さない。**
- **却下した対処**:
  - **`concurrency` の `group` にジョブの種類を含める**: paths-filter の結果は run が始まるまで分からないので、group を分けられない
  - **`cancel-in-progress` を無条件に外す**: PR で連続 push したときに古い run が走り続け、CI 時間を無駄に使う
  - **スキップを「成功」として報告しない集約ジョブを置く**: paths-filter でスキップするのは**意図した設計**（ドキュメントだけの変更でコンテナをビルドしない）。スキップを失敗にすると、その設計を壊す
- **残っている限界**: ドキュメントだけの push の run は依然として「全部スキップして成功」である。**それ自体は正しい**（その push はコードを変えていない）。問題だったのは、それが**別の run を打ち消していた**ことである
- **出典**: `P2B-03` の push 後に CI の内訳を確認して発見（2026-09-10）

`P2A-11` の補足（**完了。2026-09-11**。`P2B-11` で発見）: OpenAPI のパスパラメータ名が揺れていた。`namespaces.py` だけが `/namespaces/{name}`、他のルータは `/namespaces/{namespace}` を使っていた。

**直した**: `namespaces.py` の 5 つのハンドラ（取得・削除・ロールの一覧・付与・取り消し）を `{namespace}` に統一した。**OpenAPI のパスパラメータが `namespace` 31 / `version` 8 / `principal_id` 1 になり、`name` は 0 件**であることを確認した（`app.openapi()` を実際に読んで数えた）。TS 型を再生成して Web のビルドも通した。

**`POST /namespaces` の本文の `name` は変えていない。** パスパラメータではないし、名前空間そのものの属性名である。

**踏んだこと**: 機械的な置換で `get_namespace` のローカル変数（既に `namespace` という名前だった）とパスパラメータが衝突し、**404 のメッセージが `Namespace` オブジェクトの repr になる**状態を作った。mypy が `Incompatible types in assignment` で捕まえた。取得結果の変数を `found` に改名した。

- **なぜ問題か**: 生成される TypeScript の型（`just gen-api`）でパラメータ名が経路ごとに違い、呼び出し側が混乱する。ドキュメントの説明も一貫しない
- **なぜ直していないか**: **パスパラメータ名の変更は URL を変えないので後方互換だが、生成される型の名前が変わる**。Web（`P2A-03`）が型を使い始める前に揃えるのが安い。今揃えると、まだ誰も使っていない型を変えるだけで済む
- **どちらに揃えるか**: `{namespace}` が多数（5 経路 対 3 経路）で、意味も明確
- **出典**: `P2B-11` の実装後に OpenAPI の経路一覧を確認して発見（2026-09-10）

`P2A-13` の補足（**完了。2026-09-11**。`P2B-14` の検証中に発見）: **ポート衝突の回避手段が CLI に届いていない。**

CLAUDE.md は「ポート 3030 が別プロジェクトと衝突する場合は `FUSEKI_PORT=3131` を指定する。テストも同じ変数を読む」と書いているが、**`scripts/check-questions.py` は `FUSEKI_PORT` を読まない**。`Settings.sparql_query_endpoint`（`SPARQL_QUERY_ENDPOINT`、既定 `http://localhost:3030/{dataset}/sparql`）という完全な URL を使うためである。

**症状が分かりにくい。** 3030 を別プロジェクトの Fuseki が握っていると、そちらへクエリが飛んで **HTTP 405** になり、`0/11 が満たされていません` と表示される（実測。**質問が落ちたように見えるが、実際は違うサーバに当たっている**）。`SPARQL_QUERY_ENDPOINT` を明示すれば 11/11 になる。

**直した**（2026-09-11）: `Settings` に `fuseki_port`（`FUSEKI_PORT`）を足し、`model_validator(mode="after")` が **4 つのエンドポイント**（query / update / GSP / admin）の既定値の `:3030/` を差し替える。

- **4 つ全部に効かせる。** 1 つだけ直すと「一部だけ動く」という分かりにくい状態になる
- **明示的に渡されたエンドポイントは書き換えない。** `model_fields_set` で判定する。デプロイ環境では Bicep が内部 ingress の FQDN を注入するので、そちらが常に勝つ
- **既定値の文字列から `:3030/` を差し替える形にした。** URL の形を 2 か所に書くと片方だけ直す事故が起きる。代わりに「既定値に `:3030/` が入っていること」をテストで固定した（`_DEFAULT_FUSEKI_PORT` と既定値が揺れると `FUSEKI_PORT` が黙って効かなくなる）

**テストで踏んだこと**: 既定値のテストが**環境依存だった**。このリポジトリでは 3030 が衝突するとき `FUSEKI_PORT=3131` を設定して pytest を回すので、それが「既定は 3030」を壊した。`monkeypatch.delenv` で関連する 5 つの環境変数を消す `autouse` フィクスチャを置いた。

**出典**: `P2B-14` の最終検証で `just check-questions` 相当を回したときに踏んだ。

`P2A-10` の補足（**完了。2026-09-11**。`P2A-09` で発見）: `scripts/bootstrap-db.py` と `scripts/check-questions.py` が `print` で日本語を出しており、**Windows では cp932 のバイト列になる**。周りのシェルスクリプトの `echo` は UTF-8 を出すため、azd のフックのログに 2 つのエンコーディングが混ざる。cp932 に無い文字（絵文字・ダッシュ）を出そうとすると `UnicodeEncodeError` で**スクリプトごと落ちる**。`P2A-09` で作った `ontology_core.console` の `say` / `warn` に置き換えれば済む。**害は「ログが読みにくい」に留まる**ため優先度は低いが、`bootstrap-db.py` は権限分離の失敗を運用者に説明する経路なので、読めないと困る場面がある。

**直した**（2026-09-11）: `scripts/bootstrap-db.py` / `scripts/check-questions.py` / `scripts/init-local-storage.py` の `print` をすべて `say` / `warn` に置き換えた（`file=sys.stderr` の直書きも `warn` に寄せた）。

**戻ってこないように機械的な検査を足した。** `scripts/lint-shell.sh` が `scripts/*.py` の行頭の `print(` を検出する（検査に歯があることは変異で確認した）。同じ間違いを人の目で守り続けるのは無理である。

`P2A-08` の補足: 現在は値が保持され Bicep が注入しているが強制されていない。任意の SPARQL に LIMIT を後付けするのは副問い合わせや CONSTRUCT で壊れるため、安価で正しい手段が無い。README と `config.py` に未強制であることを明記済み。

---

## Phase 2 柱 B — 運用し続けられる

すべて [ADR-0009](adr/0009-ontology-operations.md) が根拠。決定番号を併記する。

| ID | 内容 | ADR-0009 | 優先 | 状態 |
|---|---|---|---|---|
| `P2B-01` | OWL 推論器（ELK）を CI へ前倒し | 決定 1 | 高 | **完了**（2026-09-11） |
| `P2B-02` | 保持ポリシーの実装（ストアに載せる版の制御） | 決定 2 | 高 | **完了**（2026-09-10） |
| `P2B-03` | 廃止のライフサイクル（`owl:deprecated` + 後継） | 決定 3 | 高 | **完了**（2026-09-10） |
| `P2B-04` | 名前空間と用語の責任者 | 決定 4 | 高 | **完了**（2026-09-10） |
| `P2B-05` | アクセスログの実装（ADR-0006 §4、健全性指標の原資料） | 決定 5 | 高 | **完了**（2026-09-10） |
| `P2B-06` | 健全性指標の集計と提示 | 決定 5 | 中 | **完了**（2026-09-10） |
| `P2B-07` | 想定質問を SPARQL テストとして CI で実行 | 決定 6 | 高 | **完了**（2026-09-09） |
| `P2B-08` | `reason` / `diff` を書き、参照時に返す | 決定 7 | 中 | **完了**（2026-09-09） |
| `P2B-09` | 意味的差分の計算と差分レビュー | 決定 7 | 中 | **完了**（計算は 2026-09-10、**画面は 2026-09-13 の `P2A-03`**） |
| `P2B-10` | 領域間マッピング（SKOS `closeMatch` 等） | 決定 8 | 中 | **完了**（2026-09-11） |
| `P2B-11` | 監査を読み出す API | 決定 7 | 中 | **完了**（2026-09-10） |
| `P2B-12` | 削除と公開の競合を閉じる（行ロック） | — | 中 | **完了**（2026-09-11） |
| `P2B-14` | 想定質問をデプロイ済みの名前空間に紐づける | 決定 6 | 中 | **完了**（2026-09-11） |
| `P2B-15` | 推論で導出された含意をストアに射影するか決める | 決定 1 | 低 | **完了**（2026-09-12。**射影しない**) |
| `P2B-16` | 質問集合にも四眼原則を掛けるか決める | 決定 6 | 低 | **完了**（2026-09-12。**質問集合には掛けず、`approve` が基準の出自を見る**） |
| `P2B-17` | 領域間マッピングをストアに射影するか決める | 決定 8 | 低 | **完了**（2026-09-12。**射影せず Turtle で書き出す**） |
| `P2B-18` | マッピングの先が廃止されたときに気づく | 決定 3・8 | 中 | **完了**（2026-09-12） |
| `P2B-19` | 公開済みオントロジーを含む名前空間をどう退役させるか | — | 中 | **完了**（2026-09-12） |
| `P2B-20` | 孤児の `_state.json` を検出する | — | 低 | **完了**（2026-09-12） |
| `P2B-21` | 廃止された先を指すマッピングの数を健全性指標に出す | — | 低 | **完了**（2026-09-12） |
| `P2B-22` | `ASK` のアクセスログが `returned_row_count = 0` を記録する | — | 低 | **完了**（2026-09-12） |
| `P2B-23` | `CONSTRUCT` / `DESCRIBE` の結果にも廃止済み用語の警告を出す | — | 低 | **完了**（2026-09-12） |

`P2B-20` の補足（**完了。2026-09-12**）: 設計は [ADR-0033](adr/0033-orphan-manifests.md)。ADR-0013 に報告の欄を 2 つ増やした（退役の分を含む）。

`reconcile` の `orphan_blobs` は **`.ttl` だけ**を列挙するので（`list_versions` が `.endswith(".ttl")` で絞っている）、`versions/<ns>/_state.json` は視界に入っていなかった。害は小さい（誰も読まないファイルが 1 つ残る）が、**「検出できていない」ことは検出できていないままだった**。

**設計上の要点**:

- **報告して削除する**（決定1）。`orphan_blobs`（TTL）と扱いを分けるのは、**判断できる根拠が違う**から — TTL は**正本**（不変条件7）だが、マニフェストは PostgreSQL の状態の射影であって正本ではない（ADR-0010 決定7）。`graphs_removed` と同じ側である。**正本ではないものに対して保守的である理由が無い**
- **削除の口はマニフェストしか指せない形にする**（決定2）。`OntologyBlobStore` にはこれまで削除のメソッドが 1 つも無かった。足したのは `delete_manifest(namespace)` だけで、**引数は名前空間名でありパスではない** — パスは `manifest_path_for` が組み立てるので、**このメソッドで `.ttl` を消すことは構造的にできない**。**署名の狭さが強制である**（規約やレビューで守るより、呼べない形にするほうが強い）
- **消しても報告から消さない**（決定3、ADR-0013 決定5 と同じ判断）。毎回出るなら削除経路に取りこぼしがある
- **判定は PostgreSQL に置く**（決定4）。「マニフェストがあるのに名前空間が無い」。`.ttl` の有無は見ない
- **名前空間名として使えない段は自動削除しない。** `delete_manifest` は名前空間名を検証する契約なので、そこを回避して消しに行かない（不変条件5）。報告に残して運用者に委ねる

**却下したもの**: 報告するだけにする（`orphan_blobs` と揃える理由が無い — **性質の違うものを扱いが同じという理由だけで揃えると、「なぜ消さないのか」の答えが「他と同じだから」になる**）/ `list_versions` の `.ttl` の絞り込みを外して一般化する（**`orphan_blobs` の意味が変わる**。報告を読んだ運用者が「消してはいけない TTL」と「消してよいマニフェスト」を手で選別することになる）/ 一般的な `delete_blob(path)` を追加する（**TTL を消せる口を開ける**）。

テストは 818 → **829 件**。9 種類の変異で検出力を確認した。**うち 1 件は最初「生き残った」** — `list_manifests` が `.ttl` も返す変異が、TTL の無い名前空間しか作らないテストでは観測できなかった。**孤児の TTL とマニフェストが別の欄に出ること**（決定1 の本題）を固定するテストを足して 9/9 になった。

`P2B-19` の補足（**完了。2026-09-12**）: 設計は [ADR-0032](adr/0032-namespace-retirement.md)。ADR-0024 決定4 の約束を果たし、ADR-0013 に補記を追加した。

`DELETE /namespaces/{name}` の 409 が「公開済みオントロジーを含む名前空間の削除は Phase 2（監査経路）で対応します」と約束していた中身である。ADR-0024 決定4 が挙げた 3 つの選択肢のうち「**正本を残し、射影だけ止める**」を採った（同決定も「2 が筋が通っている」と書いていた）。

`POST /namespaces/{ns}/retire`（`owner`、`reason` 必須）と `POST .../unretire`。**どちらも監査に残る。**

**`P2B-C1` が設計を決めた。** この作業のためにローダを読んでいてマニフェストの schema の食い違いが見つかり、そこから得た規則が退役の表現を決めた — **安全に関わる指示を新しい schema にだけ載せてはいけない**（古いローダが無視すると事故になる）。

**設計上の要点**:

- **退役は状態であって削除ではない**（決定1）。`retired_at` が NULL かどうかが唯一の判定。文字列の状態機械にしない（名前空間の状態が他に無く、値を足すたびに移行が要る形を作らない）
- **射影の停止は、古いローダが既に従う欄で表現する**（決定2）。マニフェストの `current` を `null` にし、全版の `projection` を **`skip:retired`** にする。`projection` は schema 2 のローダがそのまま従う欄で `skip:*` も既に実装済みなので、**ローダを 1 行も変えずに退役が効く**。`retired: true` も載せるが**観測のためだけ**で、無視されても安全は崩れない
- **退役したらそのときに射影を止める**（決定3）。データセットを消し、全版の `projected_at` を `NULL` に戻す（`unretire` で `reconcile` が拾えるようにするため。不変条件10）。**データセット削除の失敗で退役は失敗させない**（不変条件3）— マニフェストが既に `skip:retired` なので次の再構築で必ず止まる
- **`reconcile` は退役した名前空間を再射影せず、残骸を消す**（決定4）。`projected_at` を NULL にした結果、**何もしないと即座に再射影してしまう**。残骸の削除は ADR-0013 の「観測された乖離を直す」そのものである
- **退役が止めるのは「内容を増やすこと」と「射影を通じて提供すること」だけ**（決定5）。publish / submit / approve / reject / SPARQL / 想定質問の改訂 / マッピングの宣言は **409**。版の一覧・決定記録・監査・PROV-O・健全性・差分は通る（**それを残すために退役している**）。ロール・用語の責任者・マッピングの取り消しも通る（**片付けはできるべき**）
- **SPARQL を 409 にするのが決定5 の要点である。** データセットを消した後にクエリを通すと**0 行が静かに返り**、エージェントは「該当なし」と読んで回答を作る。ADR-0025 決定3 以来ずっと避けている形である
- **`DELETE` の 409 は残し、メッセージを退役へ向ける**（決定6）。不変条件7 は変わっていない。**公開済み TTL が無い名前空間の `DELETE` はこれまでどおり通る**（作ってすぐ消す経路を塞がない）
- **一覧から隠さない**（決定7）。隠すと `unretire` できない
- **戻せる**（決定1）。**正本が無傷なのに回復手段が無いのは不合理である** — 誤操作の回復に DB を直接触らせるのは運用手順として最悪である

**却下したもの**: 恒久的に拒否する（409 のメッセージを直せば筋は通るが、使われない名前空間が一覧と射影に残り続ける）/ Blob も消す（不変条件7 に正面から反する）/ **`.ttl` を別の接頭辞へ移す**（ローダを変えずに済み古いローダにも確実に効くが、**移動は copy + delete で原子的ではなく**、途中で落ちると正本を失う。`blob_path` の書き換えも不変リビジョンの周辺を侵す）/ **`schema` を 3 に上げて `retired` を必須にする**（`P2B-C1` で踏んだ罠そのもの。古いローダは未知の schema を拒否して名前空間を丸ごとスキップする — 退役では偶然「安全」に見えるが、**逆向きの変更（解除）では解除が効かない**）/ 不可逆にする / 退役中も SPARQL を通す。

**未解決**: **`unretire` の直後はストアが空である**（`reconcile` を回すか次のレプリカ再作成を待つ。応答の `note` で伝えている）/ **退役した名前空間の名前は再利用できない**（意図した振る舞い — 同名で作り直せると監査証跡が別のオントロジーの記録と混ざる）/ 一覧の絞り込みは無い（要求が出てから）。

テストは 795 → **818 件**。20 種類の変異で検出力を確認した。**うち 1 件は最初「生き残った」** — `set_retired` の「`at=None` なら他の引数を無視して列を消す」という契約は、**呼び出し側（`unretire`）が `actor=None` を渡すのでサービス経由では観測できなかった**。リポジトリの契約として直接検査するテストを足して 20/20 になった。

`P2B-17` の補足（**完了。2026-09-12。射影せず書き出す**）: 設計は [ADR-0031](adr/0031-mapping-export.md)。ADR-0023 決定7 に決着を付けた。

**`P2B-15` と同じ問題ではなかった。** ADR-0028（含意を射影しない）の理由の 1 つは「ELK の結論が不完全なので載るのは中途半端な部分閉包になる」だったが、**マッピングは正本（PostgreSQL）にあり完全で、`owner` が `reason` 付きで宣言した確定した事実**である。同じ結論になるとは限らなかった。

**射影しない理由は 4 つで、うち 2 つは `P2B-18` を実装した後に見えた。**

| # | 理由 |
|---|---|
| a | **ローダは PostgreSQL を読まない。** 射影したマッピングはレプリカ再作成で消える。`reconcile` を拡張する道はある（マッピングは正本にあるので**再計算ではなく再射影**で足りる）が、**ローダに DB 依存を入れる**のは ADR-0002 の「ストアは Blob だけから作り直せる」を変える |
| b | **どの版にも属さないので置き場所が無い**（決定7 の元の理由）。専用グラフは**エージェントに `GRAPH` 句の知識を要求する** |
| c | **`P2B-18` で作った区別が射影の経路では全部消える。** 射影したグラフを引いた側には終点の生死が分からない。**「少しだけ正しい」情報を静かに置くことになる**（ADR-0028 決定2 が「少しだけ推論する」を拒否したのと同じ形） |
| d | **権限の粒度が合わない。** ADR-0030 決定1 は「相手を読めなければ生死を返さない」と決めたが、射影したグラフは名前空間のデータセット単位でしか権限を持てない |

**代わりに `GET /namespaces/{ns}/mappings/export` が `text/turtle` を返す**（決定2）。ADR-0026 の PROV-O 書き出しと同じ形で、**表現ごとに別の URL を持つ流儀も揃えた**（内容交渉にしない）。これで「SPARQL だけを使うクライアントからは見えない」が **「自分のストアへ読み込める」**に変わる。

**素の SKOS トリプルと記述ノードの両方を出す**（決定3）。素のトリプルはそのまま引ける（ADR-0023 決定1 が述語を SKOS に限ったのは論理的帰結を持たないからで、載せても推論器が制約を流し込まない）。記述ノードに `reason` と終点の生死を載せる — **標準に写すために情報を落とさない**（ADR-0026 決定4 と同じ判断）。

**記述ノードに IRI を与える（空白ノードにしない）。** 再取得したときに同じノードだと分からず、2 回の書き出しを差分比較できないためである。用語 IRI は百分率符号化する — このプロジェクトの用語 IRI はほぼ必ず `#` を含むので、**そのまま連結すると 1 つの IRI に `#` が 3 つ並び、RFC 3986 の意味で妥当な IRI ではなくなる**（rdflib は緩いので黙って通し、受け取った側で初めて壊れる）。

**`ont:targetStatus` は `unknown` でも出す**（決定4）。ADR-0016 決定5 / ADR-0020 決定3 / ADR-0021 決定1 / ADR-0022 決定5 / ADR-0025 決定3 / ADR-0026 決定5 / ADR-0027 決定5 / ADR-0030 決定1 と**同じ原則の 9 例目**。

**書き出しは「読んだ人の行為」であって、静かな事実ではない**（決定5）。素の SKOS トリプルだけを読む消費者は終点の生死を見落とすが、**書き出しは運用者が明示的に取得して自分のストアへ読み込む行為**で、射影は**エージェントが知らないまま引く静かな事実**になる。同じ情報の欠落でも**誰がそれを引き受けるかが違う**。

**却下したもの**: 専用の名前付きグラフへ射影する / 既定グラフへ混ぜる（**ADR-0010 決定6 を壊す**。`P1-C1` の Critical はまさにこれだった）/ 内容交渉にする（ADR-0026 が別の URL を選んでいる。流儀を 2 つ持たない）/ 素の SKOS トリプルだけを書き出す（**`reason` が落ちる**。ADR-0023 決定5 は `reason` を必須にした）/ 何もしない（**ADR-0023 が挙げた問題が 1 ミリも動かない**。決定だけ書いて問題を残すのは「宣言はあるが強制されていない」の裏返しである）。

**開け直す条件を 3 つとも満たしたときに限る**（決定6）。(1) ローダがマッピングを再射影できる、(2) 終点の生死が射影したグラフでも伝わる、(3) 権限の粒度が合う。

**副産物**: `TURTLE_MEDIA_TYPE` を `ontology_core.turtle` に移した。PROV-O とマッピングの 2 か所で値が割れないようにするためで、ルータからルータを import する形も避けられた。

テストは 769 → **792 件**。13 種類の変異で検出力を確認した。**うち 1 件は最初「生き残った」** — 用語 IRI の符号化をやめる変異が、**衝突を題材にしたテストでは検出できなかった**（全 IRI がスキームから始まるので、現実的な用語では衝突が作れない）。検査すべき性質は衝突ではなく**「ノード IRI が素片を持たずちょうど 3 段になる」**だったので、そちらを固定するテストに差し替えて 13/13 になった。**最初に書いた根拠（衝突）が実際には成り立たないことを、変異テストが教えた。**

`P2B-18` の補足（**完了。2026-09-12**）: 設計は [ADR-0030](adr/0030-mapping-target-lifecycle.md)。ADR-0023 の「受け入れるコスト」に決着を付け、ADR-0017 に補記を追加した。

**放置すると、エージェントが廃止された用語を根拠に回答を作る。** 経理が `finance:PremiumCustomer` を正しく縮めても（削除ではなく廃止 + 後継）、営業の `sales:GoldCustomer → finance:PremiumCustomer` はそのまま残る。ADR-0017 決定3 が `sparql_query` に廃止警告を付けて塞いだ穴が、**マッピングの経路では開いていた**。

**本当の論点は権限だった。** `sales` の分析者に `finance` の用語の生死を教えてよいか。教えないと営業は死んだ用語を指したままになるが、教えると `finance` を読めない主体に `finance` の内容が漏れる。

**設計上の要点**:

- **相手の名前空間を読む権限が無ければ `unknown` を返す**（決定1）。**`active` とは言わない。** 不変条件11（権限の既定は拒否）の素直な適用であり、同時に「調べられなかった」を「問題なし」と書かないという判断でもある（ADR-0021 決定1 / ADR-0025 決定3 / ADR-0026 決定5 / ADR-0027 決定5 と**同じ原則の 8 例目**）
- **状態は 4 つ。`active` と `absent` と `unknown` を混ぜない**（決定2）。`absent`（相手の現行版にその IRI が無い）は「何も指していないマッピング」であり、廃止された先を指すのと同じくらい直すべきものである。**そして `unknown` にも丸めない** — 調べた結果として「無い」と分かったことと、調べていないことは違う。`unknown` の理由は 5 つに分けて返す（外部語彙 / 権限が無い / 承認済みの版が無い / 読めなかった / 上限）
- **外部語彙を `absent` にしない**（決定2）。SKOS の用語は「存在しない」のではなく「**このシステムの管理外**」である
- **宣言のときには検査しない**（決定3、ADR-0023 決定6 を維持）。宣言が Blob と他の名前空間の可用性に依存するし（不変条件2・3）、外部語彙には効かないし、**肝心の事象（宣言の後に廃止される）には効かない**
- **名前空間の数に上限を置く**（決定4、`MAX_TARGET_NAMESPACES = 10`）。マッピングは任意の IRI を指せるので**対象の数に上界が無い**。超えた分は理由付きの `unknown`。**コストを決めるのはマッピングの件数ではなく対象の名前空間の数**なので、名前空間ごとに 1 回だけ TTL を読む
- **廃止する側にも見せる**（決定5）。`ProblemKind.MAPPED_BY_OTHERS`。`term_mappings` は PostgreSQL にあり、**自分の用語に対する `incoming`** なので権限の論点が生じない
- **しかし `approve` はブロックしない**（決定6）。**ブロックすると `N` が `M` を人質に取れる** — マッピングを張るだけで相手の廃止を封じられ、張られた側は相手の行を消せない（ADR-0023 決定3 により逆向きの書き込み口が無い）。ADR-0017 決定2 の「ブロックが妥当なのは従う正当な手段が常にあるときだけ」に反する
- **廃止された先を指すことは異常ではない**（決定7）。旧用語を指すマッピングを保持したまま後継を指す新しいマッピングを足すのが正しい移行である（ADR-0017 決定2 が同じ理由で報告のみに留めている）

**却下したもの**: 権限に関わらず生死を返す（**`active` と `absent` を区別すると存在の oracle になる**。区別を捨てれば oracle は狭まるが、今度は決定2 が禁じた丸めになる。**権限で切るのが、どちらも犠牲にしない唯一の線**）/ 廃止された先を指すマッピングを自動で取り消す（ADR-0023 決定3 の裏返しをこちらが行うことになる。そして決定7 のとおり正当にありうる）/ 廃止済みの先への宣言を拒否する（決定3 の理由）/ `M` の承認をブロックする（人質）/ ~~健全性指標に足す~~（**指標が他の名前空間の Blob の可用性に依存する** → **`P2B-21` で「項目を `null` にせず、調べられなかった分を `unknown` として数える」形で解決した**。2026-09-12、[ADR-0037](adr/0037-deprecated-target-metric.md)）。

テストは 751 → **769 件**。12 種類の変異で検出力を確認し、**すべて検出された**。ただし**変異テストの運用で 1 つ失敗した** — 復元表を「ファイルの基底名」で作ったため `routers/mappings.py` と `repositories/mappings.py` のキーが衝突し、**片方が復元されないまま残った**（commit 直前に `diff` で気づいた）。CLAUDE.md に記録した。

`P2B-16` の補足（**完了。2026-09-12**）: 設計は [ADR-0029](adr/0029-criteria-authorship.md)。ADR-0022 に補記を追加し、CLAUDE.md の不変条件14 を更新した。

**不変条件14 は宣言されていたが強制されていなかった。** 「受け入れ基準を、その基準で審査される側が書き換えられてはならない」と書いてあるのに、ADR-0022 決定6 は「防止ではなく可視化」に留めていた。**不変条件11 が名指しした形**（「強制していない」を「強制している」と誤認させる）そのものである。

**四眼原則が塞いでいなかった穴を数えた。**

| # | 経路 | 四眼原則 | 新しい検査 |
|---|---|---|---|
| 1 | 著者が版を書き、基準を緩め、自分で承認 | **止める** | — |
| 2 | **著者が版を書き、基準を緩め、同僚が承認** | 止めない | **止める** |
| 3 | 基準を先に定めた責任者が、他人の版を承認 | 止めない | 止めない（**正常な統制**） |

**塞がっていないのは 2 だけ**で、しかも「一人が全部やる」形ではないので四眼原則の考え方では捉えられない — 問題は**「審査される成果物の著者が、その合格条件を書いた」**ことにある。そして **3 は止めてはいけない**（責任者が基準を定め、他人の成果物を審査するのは統制のあるべき姿）。**時刻の境界がこの 2 つを分ける。**

**設計上の要点**:

- **四眼原則を質問集合そのものには掛けない**（決定1）。publish → submit → approve のライフサイクルを付けると機構が 2 倍になり、最初の改訂を誰が承認するかが決まらず、**そして経路 2 を塞がない**（著者が改訂を出し同僚が承認し、そのあと同僚が版も承認すれば条件は満たされるのに実態は同じ）
- **境界は版の `created_at`（publish した時刻）**（決定2）。版の内容は publish で固定されるので（不変条件7）、著者はそこで合否を知っている。submit の時刻にすると publish から submit までの間の書き換えを見逃す
- **「緩くなったか」は判定しない**（決定2）。改訂前後で同じ版を評価して比べる実装は書けるが、(a) 評価は予算付きで未評価になりうる、(b) 「質問が減った」と「質問が緩くなった」は別物、(c) 判定できなかった場合の扱いを決めるとまた同じ問題に戻る。**測れないものを条件に入れない**
- **`require_two_person_approval` に従う**（決定3）。**新しいスイッチを作らない** — 別に作ると片方だけ切って「四眼原則を有効にしたつもり」になれる。ADR-0014 決定4 が四眼原則を名前空間ごとにした理由（運用者 1 人のデプロイが動かなくなる）がそのまま当てはまる
- **`platform-admin` も飛び越えられない**（決定4、不変条件12）
- **逃げ道は「別の主体が基準を再確認すること」**（決定5）。内容が同じ改訂でよい。**基準を消させるのではなく、基準に別の主体の署名を付けさせる**
- **事実の検出と、止めるかの判断を分ける**（決定6）。レビュー用の口（`POST .../versions/{v}/questions/run`）は `criteria_self_revised` を返し、**四眼原則が無効な名前空間でも埋まる**

**却下したもの**: 現状維持（**見えていることと、承認者が見ることは違う**。承認者は「全部合格」という結果を見るが、その基準がこの版のために書き換えられたことは監査を別に引かなければ分からない）/ 承認者側で判定する（経路 1 は四眼原則が既に塞いでいて、**塞ぐべき経路 2 に効かない**）/ 緩くなった改訂だけを止める/ `submitted` 時刻を境界にする/ 質問集合を版ごとに持たせる（ADR-0022 決定2 が既に却下）。

テストは 737 → **751 件**。8 種類の変異で検出力を確認した。**うち 1 件は最初「生き残った」** — 時刻の境界を `<` から `<=` に変えると**版と同時刻の改訂が通る**。`created_at` は `now()`（トランザクション開始時刻）なので、版と改訂を同一トランザクションで作ると同じ値になる。そのとき著者は両方を書いているので止めるのが正しい。境界を固定するテストを足して 8/8 になった。

`P2B-15` の補足（**完了。2026-09-12。射影しない**）: 設計は [ADR-0028](adr/0028-no-entailment-projection.md)。

**「やる/やらない」を決める項目だったので、決定と、決定によって失われるものの埋め合わせを実装した。**

**射影しない理由は 4 つあり、どれか 1 つでも致命的である**（決定1）。

| # | 理由 |
|---|---|
| a | **ELK の結論は実用的なオントロジーではほぼ常に不完全**（ADR-0021 の実測）。載るのは主張でも完全な演繹閉包でもない**中途半端な部分閉包**で、エージェントには「導出されなかった」と「計算されなかった」を区別する手段が無い |
| b | **射影は再構築可能でなければならない**（不変条件1）。ローダは Blob の `.ttl` だけを読み推論器を走らせないので、**導出トリプルはレプリカ再作成で静かに消える**。`reconcile`（ADR-0013）も含意は見ていないので気づけない |
| c | **主張と導出が区別できなくなる。** ADR-0006 の中核価値「誰が承認した定義に基づく答えかを説明できること」を直接壊す |
| d | **不変リビジョンの中身が推論器の版で変わる**（不変条件7）。ELK 0.6.0 → 0.7.0 で同じ版の意味が変わる |

**クエリ時推論（Jena の `ja:InfModel`）も有効にしない**（決定2）。最大の理由は **「少しだけ推論する」は「推論しない」より危険**だから — 一部の含意が返ると、エージェントは「このエンドポイントは推論する」と結論し、返らなかった含意を「成り立たない」と読む。何もしなければ少なくとも一貫して何もしない。

**代わりにプロパティパスを案内した**（決定3）。`rdfs:subClassOf+` / `rdf:type/rdfs:subClassOf*` / `skos:broader+`。パスは推論ではなく**グラフの到達可能性**なので、返ってきた経路はすべて誰かが承認した公理である（(c) の問題が無い）。MCP の `sparql_query` のツール説明・Core API の docstring・README に書いた（**エージェントはヘッダも ADR も読まない**ので、ツール説明に書かなければ届かない。ADR-0017 決定3 と同じ判断）。**パスで届かない含意があることも書いた** — 書かないと「パスを使えば推論と同じ」と読まれる。

**勧めた手段が実際に動くことを実物の Fuseki で確かめた**（`test_no_inference.py`）。`Premium ⊑ Customer ⊑ Party` を承認したうえで、(1) 直接の `?s rdfs:subClassOf ex:Party` が `Customer` しか返さないこと、(2) `rdfs:subClassOf+` が両方返すこと、(3) 個体の型も同様であることを固定した。**将来 `ja:InfModel` を入れると (1) が落ちる** ので、ADR-0028 決定5 の 3 条件を確認する手掛かりになる。

**却下したもの**: 導出トリプルを別の名前付きグラフに射影する（(c) は解けるが (a) と (b) が残り、「取りに行ったら空だった」が「含意が無い」と読める状態を作るだけ）/ `approve` のときに含意を計算して TTL に焼き込む（**不変条件15 に反する** — 承認時の検査は正本の TTL に対して行うと決めているが、これは検査ではなく正本の書き換えである。加えて ADR-0005 決定3 と (a)(c)）/ エージェント向けの推論用エンドポイント（ADR-0005 が既に却下、新しい事実は無い）/ プロパティパスを案内せず「推論しない」とだけ書く（**正確だが役に立たない**。エージェントは直接の `rdfs:subClassOf` で満足して不完全な答えを自信を持って返す）。

**開け直す条件を 3 つとも満たしたときに限る**（決定5）。(1) 完全な OWL 2 DL 推論器が配布物に入る、(2) ローダが起動時に含意を再計算できる、(3) 導出トリプルが別グラフに載り不完全性の印が付く。**1 つだけでは足りない** — 1 つを満たしただけで進めると残り 2 つの問題がそのまま本番に出る。

テストは 733 → **737 件**。

`P2B-10` の補足（**完了。2026-09-11**）: ADR-0009 決定8 の実装。設計は [ADR-0023](adr/0023-cross-domain-mappings.md)。

`PUT / GET / DELETE /namespaces/{ns}/mappings`（宣言と取り消しは `owner`、参照は `data-analyst`）+ MCP の `term_mappings` ツール。

**実測で ADR-0009 決定8 の選択肢を 1 つ却下した。** 同決定は SKOS の `*Match` と並べて `owl:equivalentClass` も候補に挙げていたが、**この 2 つは同じものではない**。`P2B-01` で入れた ELK で確かめた — 営業と経理の「優良顧客」を、互いに素なクラスの下に置いたまま結ぶ。

| 結んだ述語 | ELK の結論 |
|---|---|
| `owl:equivalentClass` | **充足不能クラス 2 件**（`a:GoodCustomer` と `b:GoodCustomer` の**両方**） |
| `skos:exactMatch` | 充足不能クラスなし |

**`equivalentClass` で結んだ瞬間に、両方のクラスがインスタンスを持てなくなった。** 片方が壊れるのではなく両方である。しかも**この壊れ方は承認では止まらない**（推論器は CI にしかいない。ADR-0021 決定5）。マッピングは領域が違うから張るもので、領域が違えば制約が食い違うのが普通なので、**論理的帰結を持つ述語は構造的に危ない**。

**設計上の要点**:

- **述語は SKOS の 5 つに限る**（`exactMatch` / `closeMatch` / `broadMatch` / `narrowMatch` / `relatedMatch`）。`owl:equivalentClass` と `owl:sameAs` は 422 で拒否し、**理由を添える**（ADR-0009 が候補に挙げていたので、使おうとする人が必ず現れる）
- **PostgreSQL に持ち、TTL には書かない**（決定2）。理由が 3 つある — (a) TTL に書くとマッピングが不変リビジョンに閉じ込められる、(b) レビューのライフサイクルがオントロジーの承認とは別、(c) **TTL に入れなければ推論器の視界に入らないので、論理的帰結を持つマッピングが物理的に作れない**
- **逆向きは自動で作らない**（決定3）。「A が B に exactMatch と言っている」と「B が A に exactMatch と言っている」は**別の事実**で、自動生成は**相手が宣言していない主張を相手の名前空間に作る**。代わりに `?direction=incoming` で両方向から見えるようにした
- **片側だけの主張は異常ではない**（`reciprocal=False`）。初期状態では片側だけが正常なので、警告にしない
- **述語が食い違ったら両方残して `disputed` で見せる**（決定4）。自動で片方に寄せる実装は、**相違を消す実装**である。ADR-0009 決定8 が守ろうとしているのは相違の記録そのもの
- **`broadMatch` の逆は `narrowMatch`。** 争いの判定を「同じ述語か」で書くと、**正しく宣言された非対称な対応がすべて争いになる**（変異テストで固定した）
- **取り消せるのは自分が張ったものだけ**（決定3）。消せてしまうと「相違が消されずに記録される」が成立しない
- **ターゲット用語の実在は検査しない**（決定6、ADR-0015 決定4 と同じ理由）。**外部語彙（SKOS、schema.org）へのマッピングが正当な主用途**なので、実在を要求するといちばん使いたい形が使えなくなる
- **健全性指標に `disputed_mapping_count` を足した**（8 項目目）。自動で寄せない代わりにここで可視化する
- **相手側の宣言は 1 クエリで引く。** 一覧の件数だけクエリが飛ぶと、マッピングが増えたときに一覧が使えなくなる

**却下したもの**: `owl:equivalentClass` を許す（上記の実測）/ マッピングを TTL に書く（不変リビジョンに閉じ込められる。推論器の視界に入る）/ 逆向きを自動生成する（相手が宣言していない主張を作る）/ **両側の `owner` の承認を要求する**（合意を強制すると、合意できない相違が記録されなくなる。ただし将来 `agreed` フラグとして足す価値がある）/ マッピング専用の名前空間を作る（名前空間は RBAC とデータセットの境界なので権限の設計が二重になる）/ 推移的閉包を計算する（`exactMatch` は推移的だが `closeMatch` は推移的でない。混ぜると誤った同一視を作る）。

**未解決**: **`P2B-17`**（ストアに射影するか。SPARQL だけのクライアントからは見えない）/ **`P2B-18`**（マッピングの先が廃止されても気づけない）/ 推移的閉包 / 片側だけの主張の集計（初期状態では正常なので雑音になる）。

テストは 575 → **618 件**。10 種類の変異で検出力を確認した（`equivalentClass` を受け付ける・逆向きを自動生成する・争いを「同じ述語か」で判定する・宣言なしでも `reciprocal` を真にする・宣言を `maintainer` に緩める・`incoming` に自分の宣言を混ぜる・取り消しで名前空間を見ない・無いマッピングの取り消しを成功にする・争い件数を常に 0 にする・始点と終点が同じマッピングを許す）。

`P2B-01` の補足（**完了。2026-09-11**）: ADR-0009 決定1 の「決定可能なものを機械が判定する層」の最後の 1 つ。設計は [ADR-0021](adr/0021-owl-reasoning-in-ci.md)。

`containers/reasoner`（Java / ELK 0.6.0 + OWL API 5.1.20）を CI で回す。`just check-reasoning` / `just test-reasoner`。

**実装して測ったら、ADR-0009 の前提が間違っていた。** 同 ADR は「推論器は充足不能クラスと矛盾を exact に検出する」と書いていたが、**ELK 0.6.0 はデータプロパティを扱えない**（`DataProperty` / `DataPropertyDomain` / `DataPropertyRange` / `FunctionalDataProperty`）。これらがあると整合性の判定そのものを諦める。**属性を 1 つも持たない業務用オントロジーは無い**ので、**結論が不完全になるのは例外ではなく通常の状態**である。同梱サンプル `samples/retail-core.ttl` も該当した（データプロパティ 2 個・ドメイン 2 個・レンジ 2 個・関数的 1 個）。ADR-0005 と ADR-0009 に補記を追加した。

| 入力 | OWL 2 EL の逸脱 | ELK の結論 | 結論は完全か |
|---|---|---|---|
| EL の中で整合 | 0 件 | 矛盾は検出されず | **完全** |
| **データプロパティ 1 個だけ** | **0 件** | 矛盾は検出されず | **不完全** |
| `rdfs:subClassOf` の左辺に `owl:unionOf` | **1 件** | 矛盾は検出されず | **完全** |
| `samples/retail-core.ttl`（公理 56 件） | 宣言漏れ 25 件 / 表現力 0 件 | 矛盾は検出されず | **不完全** |
| 互いに素な 2 クラスの共通部分 | 0 件 | **充足不能クラス 1 件** | 完全 |
| 個体が互いに素な 2 クラスに属する | 0 件 | **矛盾を検出** | 完全 |

**設計上の要点**:

- **「矛盾は検出されなかった」と「矛盾がない」を区別する。** フィールド名を `inconsistency_found` にし、`consistency_conclusive` と `incompleteness_reasons` を必ず併せて返す。要約も「矛盾は検出されませんでした（見逃しがありえます）」と書く。**ここで「矛盾なし」と書いたら、この作業は目的を失う**
- **OWLAPI の `isConsistent()` を使わない。** ELK の `IncompleteResult` を剥がして `boolean` だけを返すので、「完全に検査できた `false`」と「見逃しがあるかもしれない `false`」が区別できなくなる。ELK 拡張の `checkIsConsistent()` / `computeUnsatisfiableClasses()` を使う
- **プロファイル適合から不完全性は推測できない。両方向にずれる**（上の表）。データプロパティは OWL 2 EL に**含まれる**のに ELK は扱えず、`subClassOf` の左辺の `owl:unionOf` は逸脱なのに ELK は完全に扱える。両方向を `testdata/incomplete-datatype.ttl` と `beyond-el.ttl` で固定した
- **不完全さでは止めない。** データプロパティ 1 個で該当するため、止める設計にすると実用的なオントロジーが全部落ちる。止めるのは**読み込み失敗・矛盾・充足不能クラス**だけ。ELK は扱えない公理を無視するだけなので**誤検出しない**（見逃すだけ）。CI のゲートとしては偽陽性が無い方が価値が高い
- **`unsatisfiable_classes` は測っていないとき `null`**（`[]` は「測ったが 0 件」）。ADR-0020 の健全性指標と同じ扱い
- **プロファイル逸脱を「宣言漏れ」と「表現力」に分ける。** 同梱サンプルの 25 件はすべて `UseOfUndeclared*`（SKOS / SHACL の語彙を宣言せずに使っている）で、分けないと意味のある逸脱が埋もれる
- **`approve` の同期パスには入れない**（ADR-0005 決定3 を維持）。CI が検査するのはこのリポジトリの同梱物

**ライセンス**: ELK は Apache-2.0（`io.github.liveontologies:elk-owlapi:0.6.0`）。OWL API は Apache-2.0 / LGPL-3.0 のデュアルで **Apache-2.0 を選択**。shade jar の 67 個の依存を機械的に集計し、**コピーレフトが 1 つも無いこと**を確認した（`docs/third-party-licenses.md`）。**ROBOT は却下** — 配布 jar（82 MB）に `org/semanticweb/HermiT/` と `jfact` が入っていることを実際に確認したため（ADR-0005 決定4 に反する）。**HermiT / JFact が同梱されていないことは `reasoner-check.test.sh` が jar の中身を見て機械的に検査する**（依存を 1 つ足すと推移的に入りうるので、目視では守れない）。

**実装中に踏んだこと**:

1. **`owlapi-distribution:5.5.1` を足したら Turtle が読めなくなった。** ELK が引く `owlapi-rio:5.1.20` と uber-jar の rdf4j 5.0.2 が食い違い `NoSuchFieldError`。**OWL API は ELK が対応している版に揃える**（ADR-0021 決定4）
2. **`NoSuchFieldError` は `LinkageError` で `catch (Exception)` を素通りする。** プロセスが落ちて JSON が出なかった。依存の不整合は実際に起きる故障モードなので `Exception | LinkageError` を捕まえる。`OutOfMemoryError` はあえて捕まえない（JVM が壊れた後の結論は信用できない。落ちれば終了コードで CI が止まる）
3. **`json.load(sys.stdin)` は Windows で cp932 として読む。** 日本語ラベルを含む JSON が壊れた（CLAUDE.md の cp932 の罠の**入力側**）。`sys.stdin.buffer.read().decode("utf-8")` にした
4. **Git Bash の `-v "$(pwd):/work"` と `-w /work` は docker に届く前に壊れる。** `/work` が `W:/` に変換される。`MSYS_NO_PATHCONV=1` / `MSYS2_ARG_CONV_EXCL='*'` と `cygpath -m` が必要（CLAUDE.md に既にある罠だが、**同 ファイルの jq のコマンド例がその罠を踏んでいた**ので直した）
5. **シェルの単一引用符に囲まれた埋め込み Python のコメントにバッククォートを書くと shellcheck が SC2016 で落ちる**（コマンド置換と誤認する）
6. **shade は同名リソースを衝突させる。** `META-INF/NOTICE` がどれか 1 つで上書きされ、**Apache-2.0 §4d の NOTICE 継承が壊れていた**。`ApacheNoticeResourceTransformer` を入れたが、**既定のままだと「Copyright ... The Apache Software Foundation」が生成され、この成果物の著作権が ASF にあるかのように読める**。帰属表示を明示的に上書きした
7. **`getReasonerName()` が `null` を返す**（ELK 0.6.0）。jar 内の `pom.properties` から版を読む

**却下したもの**: ROBOT を使う（HermiT 同梱）/ OWL API を 5.5.1 に上げる（テストされていない組み合わせに結論の正しさを依存させる）/ プロファイル逸脱から不完全性を推測する（両方向にずれる）/ 不完全さでビルドを止める（実用的なオントロジーが全部落ちる）/ HermiT を既定にする（ADR-0005 決定4）/ `approve` に組み込む（ADR-0005 決定3）/ 導出された含意を射影する（`P2B-15` として分離）。

**未解決**: 利用者のオントロジーは CI の対象外（承認時は SHACL と廃止検査だけ）/ **結論がほぼ常に「不完全」なので運用者が読み流すようになりうる**（文言以外の対策は打っていない）/ ELK 0.6.0 と OWL API 5.1.20 に固定 / 依存全体のライセンス自動スキャンは Phase 4 のまま。

`P2B-06` の補足（**完了。2026-09-10**）: ADR-0009 決定5 の実装。設計は [ADR-0020](adr/0020-health-metrics.md)。同 ADR の言葉で言えば「**測っていないものは、致命的になるまで見えない**」。

`GET /namespaces/{ns}/health`（`data-analyst`）が 6 項目を返す。

| # | 項目 | 原資料 |
|---|---|---|
| 1 | `term_count` | **正本の TTL** |
| 2 | `unreferenced_count` / `unreferenced_ratio` | `term_access`（`P2B-05`） |
| 3 | `without_owner_count` | `term_owners`（`P2B-04`） |
| 4 | `approval_age_days` | `ontology_versions.approved_at` |
| 5 | `shacl_violation_count` | `ontology_core.shacl`（`P2A-05`） |
| 6 | `unprojected_version_count` | `ontology_versions.projected_at` |

**設計上の要点**:

- **用語の一覧は正本（Blob の TTL）から取る。ストアから取らない。** トリプルストアは再構築可能な射影であって正本ではないので（不変条件1）、**ストアが空のときにストアを数えると「用語数 0、未参照 0 件、責任者未設定 0 件」= 完全に健全という報告になる**。健全性指標として最悪の壊れ方であり、障害が起きているときに「健全」と言う
- **測れなかった項目は `null` にし、`0` にしない。** 加えて `unavailable` に理由を並べる。`P2A-05` で「検証できなかった」を「違反ゼロ」と混同しないと決めたのと、ADR-0016 決定5 で「計算できなかった」を「差分が無い」と混同しないと決めたのと、同じ形の判断である
- **「全部か無か」にもしない。** Blob へ到達できなくても、PostgreSQL だけで測れる項目（承認の古さ、未射影の版）はそのまま返す。**Blob の一時的な不調で未射影の版の数まで見えなくなってはいけない**
- **「一定期間再承認されていない用語」は版単位と解釈した。** このシステムの承認は版単位（ADR-0010 決定2）なので、用語単位の「再承認の古さ」は計算できない。**存在しない粒度をあるように見せない**（用語単位で測るには差分の連鎖を辿る必要があり、空白ノードの上限で穴があく。ADR-0016 決定5）
- **承認済み版が無ければ「用語 0」で正しい。** その名前空間はまだエージェントに何も渡していない。障害ではなく事実なので `unavailable` には入れず、`current_version` が `null` になることで区別できる
- **`data-analyst` で読める。** 件数だけを返すので個人を特定しない。**指標に強い権限を要求すると、指標が使われなくなる**（「測っていないものは見えない」という趣旨は、見られることが前提である）。用語 IRI の一覧は `include_terms=true` のオプトイン（応答を小さく保つためで、権限の話ではない）
- **総合スコアは出さない。** ADR-0009 が既に却下している（点数が下がった理由が行動に結びつかない）
- **SHACL 違反は構造上ほぼ常に 0 である**（`approve` がブロックするため）。`P2A-05` より前に承認された版と shape 自身の問題を拾うために残している

**却下したもの**: ストアから用語を数える（最悪の壊れ方）/ 指標を定期計算して保存する（まず「今の値が見える」ことが要る。古い値を今の値と誤解する危険が増える）/ 測れなかったら全体を 502 にする（DB だけで測れる項目まで見えなくなる）。

**変異テストで自分のテストの穴を 3 件見つけた。**

1. **外部語彙の除外を検証できていなかった。** `owl:Thing` を**目的語**にしか置いていなかったので、`iri_subjects` の側で落ちて `base_iri` の絞り込みが効いているか分からなかった。**主語に置く行**を足して固定した
2. **`term_iris_with_prefix` の単体テストが無かった。** `prefix` が空のときに全 IRI を返す変異が通ってしまった
3. **`draft` を未射影に数えない**ことを検証していなかった（テストに draft が無かった）

**実装中に踏んだこと**: `packages/core/tests/test_health.py` を作ったところ、既存の `packages/api/tests/test_health.py` と基底名が衝突し、**pytest の収集時に全体が止まった**（`import file mismatch`）。`tests/` に `__init__.py` が無いため基底名は 3 つのテストディレクトリ全体で一意でなければならない。`test_health_metrics.py` に改名し、CLAUDE.md に記録した。

**未解決**: 用語単位の「再承認の古さ」、指標の時系列（スナップショット）、しきい値と警告、名前空間をまたぐ集計。

テストは 477 → **531 件**。10 種類の変異（測れなかったとき 0 を返す・窓の境界を排他にする・ゼロ除算を防がない・切り捨てを黙って行う・一覧を既定で返す 等）と、上記の穴を埋めた後の 4 種類で検出力を確認した。

`P2B-05` の補足（**完了。2026-09-10**）: ADR-0006 決定4 の実装。設計は [ADR-0018](adr/0018-context-access-log.md)。

**ここには他の機能に無い制約があった。読み取りのホットパスに乗る。** 承認や公開は低頻度（人が判断する操作）だが、SPARQL クエリはエージェントが繰り返し叩く。`audit_events` と同じ「1 操作 1 行を永久に残す」設計をそのまま持ち込むと、テーブルが非有界に育つ。

**2 つのテーブルに分けた。分けた理由は保持期間である。**

| テーブル | 粒度 | 用途 | 性質 |
|---|---|---|---|
| `access_events` | クエリ 1 回 = 1 行 | 監査（ADR-0006 決定4） | **保持期間がある** |
| `term_access` | 用語 1 件 = 1 行（更新） | 健全性指標（ADR-0009 決定5） | **イベントより長生きする** |

**兼ねられない。** 指標は「90 日参照されていない用語」を知りたいので、保持期間を過ぎたイベントを消してもこの事実は残らなければならない。イベントだけを持つと、保持期間を 30 日にした瞬間に計算不能になる。集約だけを持つと監査が成立しない。

**設計上の要点**:

- **`access_events` には `DELETE` を与えた**（`audit_events` は ADR-0011 決定2 で剥奪している）。性質が違う — 人の決定の記録は緩やかに増えて消す理由が無いが、機械の参照の記録は無限に伸びる。**ただし「消せる」を「黙って消える」にしない**: 自動の削除ジョブは置かず、運用者が `before` と `reason` を明示して呼ぶ。そして**削除したこと自体を `audit_events` に記録する**ので、消えた事実は消せない場所に残る
- **記録の失敗はクエリを失敗させない。** 不変条件3（射影の失敗は正本への書き込みを失敗させない）と同じ向きの判断である。アクセスログは読み取りの副産物であって前提条件ではない。ただし**「記録できなかった」を黙って無かったことにはしない**（警告としてログに残す）
- **記録するのは SPARQL の経路だけ。** ADR-0006 決定4 の「コンテキスト」はエージェントが答えの材料として受け取る定義そのものである。`decisions` や `audit` の参照は記録しない（**`audit_events` を読む操作を `audit_events` に書くと再帰的になる**）。運用者がレビュー画面で眺めたことを参照に数えると「使われている用語」の意味がぼやける
- **イベントは `owner`、集約は `data-analyst`。** **`P2B-11` の「足し合わせれば見えるものを集約したときだけ隠すのは見せかけの制限」という論法はここには当てはまらない** — 監査照会は版単位の `decisions` が既に分析者に開いていたが、「誰がいつ何を問い合わせたか」は他のどの口からも導出できない。そしてこれは**同僚の行動の記録**である。集約は個人を特定しないので分析者に開く（指標に `owner` を要求すると使われなくなる）
- **「返した用語」はその名前空間が発行した IRI に限る。** 指標が答えたいのは「自分のオントロジーのどの用語が使われていないか」であり、`rdf:type` の参照回数は指標にならない。**責任者（ADR-0015 決定3）とは逆の判断で、理由も逆である** — 責任者は外部 IRI にも置けるが（マッピングの説明責任）、**使われていない外部 IRI を「縮める」ことはできない**。副作用として集約テーブルの行数に**その名前空間の用語数で上限が付く**
- **参照回数はクエリ 1 回で 1 回。** 同じ用語が結果に何行現れても 1 回とする（行数を数えると `LIMIT` の違いで指標が動く）
- **`GRAPH` 句の有無を記録する。** 明示したクエリは他の版を読みうるので、版の記録が不完全であることを `used_graph_clause` で伝える。**解析器を持ち込むより「不完全であることを記録する」ほうが正直である**
- **クエリは切り詰めて保存し、全文のハッシュを別に持つ。** 切り詰めた文字列が一致しても元のクエリが同じとは限らないので、同じクエリをまとめるにはハッシュが要る。**切り詰めたことは `query_truncated` で明示する**

**却下したもの**: Log Analytics に出す（健全性指標が SQL で結合できなくなる。正本は PostgreSQL という方針に反する）/ 非同期タスクに投げる（セッションがリクエストスコープ）/ 設定で無効化できるようにする（「いつのまにか無効」で指標が空のまま誰も気づかない状態を作る）/ イベントに返した用語の一覧を載せる（行が非有界に育つ。オントロジーは不変リビジョンなので再実行できる）。

**実装中に踏んだこと**: `server_default` は挿入時にしか効かない。`INSERT ... ON CONFLICT DO UPDATE` の更新側で `last_accessed_at` に触らないと、「最後の参照」が最初の参照のまま止まる。**しかも最初に書いたテストは `>=` を使っていたため、変異テストでこれを見逃した**（等号を許すと更新していない実装でも通る）。`>` に直して固定した。CLAUDE.md に記録した。

**未解決**: 保持期間の既定値と運用ガイド、`GRAPH` 句を使ったクエリの版の解決、`term_access` の再構築の口、名前空間をまたぐアクセスの照会。

テストは 416 → **459 件**。9 種類の変異（記録しない・`last_accessed_at` を更新しない・削除で集約も消す・削除を監査に残さない・要求ロールの取り違え・記録の失敗を伝播させる 等）で検出力を確認した。

`P2B-02` の補足（**完了。2026-09-10**）: ADR-0006 の補記が「Phase 2 の必須項目」としていたもの。設計は [ADR-0019](adr/0019-retention-policy.md)。

**実装を読んで、具体的な問題が 2 つ見つかった。**

1. **`SUPERSEDED_RETAIN` は名前が「N 版保持」なのに、実装は真偽値だった。** ローダは `0` 以外なら**全部載せていた**。`SUPERSEDED_RETAIN=2` と書いた運用者は「直近 2 版を残す」と読むので、**エラーにならず静かに期待と違う結果**になっていた
2. **「ストアに載せるか」の決定がローダと API で食い違いうる状態だった。** `approve` は前の版の名前付きグラフを外さないが、ローダは再構築時に（既定では）`superseded` を読み込まない。そのため**ストアの内容が「再構築したかどうか」で変わっていた**。`reconcile` はこの食い違いを避けるため `superseded` の在否を**どちらも不問**にしており、結果として**保持ポリシーを誰も強制していなかった**

**判断を正本側（Python）に集め、マニフェストで運ぶことで両方を直した。**

```json
{ "schema": 2, "current": "3.0.0", "retain_superseded": 1,
  "versions": [
    { "version": "3.0.0", "status": "approved",   "projection": "named default" },
    { "version": "2.0.0", "status": "superseded", "projection": "named" },
    { "version": "1.0.0", "status": "superseded", "projection": "skip:superseded-beyond-retain" } ] }
```

**設計上の要点**:

- **ローダは判断しない。** マニフェストの `projection` をそのまま解釈する。既存のコメント「**判断が二箇所に存在すると、片方だけ直して食い違う**」（`validate.sh`）を素直に適用した。`reconcile` が在否を不問にしたのは、その原則を守るために**判断を持たない側に降りた**結果だった。**判断を 1 箇所に集めれば、降りる必要が無くなる**
- **正本側に置く理由は「ポリシーの入力が正本にしかない」こと。** 「直近 N 版」の順序は `approved_at`（PostgreSQL）で決まり、マニフェストには載っていない
- **順序はバージョン文字列で決めない。** `validate_version` は英字と記号を広く許す（`1.0.0-rc1`、`2026-09`）ので、文字列順は「直近」を意味しない。**`approved_at` が NULL の版は最も古いものとして扱う** — NULL を「新しい」と解釈すると、**古い版が残って新しい版が落ちる**という最も分かりにくい壊れ方になる
- **負の `retain` は 0 として扱う。** 設定の誤りで「全部載る」に倒れない。**安全側は載せない側**である
- **ポリシーの外に出た版を外すのは `reconcile`。`approve` はやらない。** 不変条件3 により、正本への書き込みの成否を射影の操作に依存させない。回収する仕組みがあるなら最初からそこに任せる（[ADR-0013](adr/0013-reconcile-repairs-observed-divergence.md) が決めた形そのもの）
- **`reconcile` の報告に `retention_removed` を分けた。** 既存の `graphs_removed`（正本に無い残留）とは意味が違う — 前者は「正本にあるが載せない版」、後者は「正本に無い版」である
- **古いマニフェスト（schema 1）でも動く。** `projection` が無ければ従来の状態ベースの判断に落ち、**そのことを警告としてログに出す**（黙って落ちない）。`reconcile` を 1 回回せば全名前空間のマニフェストが更新される
- **`SUPERSEDED_RETAIN` は API 側の設定にした。** マニフェストを作るのは API なので、値を知る必要があるのは API だけである。Bicep から注入するのも API だけ（**値を 2 箇所に置くと食い違う**）。ローダ側の同名の環境変数は後方互換のためだけに残る

**既存のテストを 6 件更新した**（仕様変更の帰結）。うち 1 件（`test_reconcile_keeps_a_present_superseded_graph`）は**期待を逆にした** — ADR-0019 が変えた挙動そのものなので、「保持ポリシーの外なら削除する」テストと「保持範囲内なら残す」テストに分けた。後者は**以前の実装では区別が付かなかった**（0 以外なら全部載っていたため）。

**実装中に踏んだこと**: Bicep のパラメータを `int` で宣言したが、azd の `main.parameters.json` の置換は**文字列**を渡すので ARM が型エラーになる。既存のパラメータが全て `string` なのはこの理由だった（`fusekiCpu` が `'0.5'` なのも同じ）。CLAUDE.md に記録した。

**未解決**: `SUPERSEDED_RETAIN` の既定値をいくつにすべきか（ADR-0010 が未決のまま。この ADR は「N が正しく効く」ことだけを決めた）、「参照中のバージョン」の保持（アクセスログが `GRAPH` 句の版を解決できるようになってから）、名前空間ごとにポリシーを変えられるようにするか。

テストは 459 → **477 件**（保持ポリシーの純粋関数 17 件 + シェル側 6 件、既存の更新を含む）。8 種類の変異（retain を真偽値として扱う・バージョン文字列で並べる・NULL を最新として扱う・負の値をそのまま使う・昇順で残す 等）と、シェル側 2 種類で検出力を確認した。

`P2B-03` の補足（**完了。2026-09-10**）: ADR-0009 決定3 の 3 項目すべてを実装した。設計は [ADR-0017](adr/0017-deprecation-lifecycle.md)。**同 ADR-0009 が未解決のまま残した「廃止された用語を参照するクエリへの警告をどの層でどう返すか」も閉じた。**

**廃止は TTL に書く。** `owl:deprecated true` と後継（`dcterms:isReplacedBy`）は**オントロジーの内容そのもの**であり、W3C の語彙がそれを表現するために存在する。**責任者（`P2B-04`）を TTL に書かなかったのと逆の判断で、理由も逆である** — 責任者は現在の状態で変わるたびに新しい版を公開することになるので TTL には置けなかったが、廃止は定義の一部であり版に固定されるのが正しい（不変条件7）。副産物として `?s owl:deprecated true` で SPARQL からそのまま引ける。

**決定可能であることは、ブロックすべきであることを意味しない。** ブロックが妥当なのは、規則が一義的で**かつ従う正当な手段が常にある**ときだけである。

| 検査 | 決定可能 | 扱い |
|---|---|---|
| **IRI の削除**（現行版にあった用語が消えた） | はい | **ブロック**（422） |
| **廃止された用語に後継も理由も無い** | はい | **ブロック**（422） |
| 生きている用語が廃止された用語を参照している | はい | **報告のみ** |

**最後をブロックしないのは、SHACL の形状やマッピングが廃止された用語を正当に参照するから**である。旧データを検証する形状、旧→新のマッピング（`dcterms:replaces`）はどちらも書けなければならない。ブロックすると移行のための記述が禁止される。なお `dcterms:replaces` と `rdfs:seeAlso` による参照は**歴史的参照**として最初から問題に数えない。

**後継の指定を必須にしなかった。** 後継が存在しない廃止は正当にある（間違って作った用語、統合されずに消える概念）。必須にすると存在しない後継を捏造させることになる。後継**または**理由（`rdfs:comment` / `skos:historyNote`）のどちらかを要求する。**空文字列や空白だけの理由は理由として数えない**（すり抜けを塞ぐ）。

**クエリの警告は層ごとに置き場所が違う**（ADR-0017 決定3）。

| 層 | 置き場所 | 理由 |
|---|---|---|
| Core API (`POST .../sparql`) | **ヘッダ** `X-Ontology-Deprecated-Terms` | 本文は標準の SPARQL Results JSON のまま。ADR-0001 の「SPARQL 1.1 Protocol をハード境界にする」を守る |
| MCP (`sparql_query`) | **本文**（`deprecation_warnings`） | ツール結果の形はこの製品が定義するもの。**エージェントはヘッダを見ない** |

**MCP だけ本文に載せるのがこの決定の要点である。** 「AI エージェントに正しいコンテキストを渡す」ことが目的なので、エージェント経路で警告が届かないなら警告を作る意味がない。一方で Core API の SPARQL 応答は標準であり続けなければならない。

**削除のブロックは廃止の経路と同じ変更で入れた**（ADR-0016 決定6 が送った判断）。順序を逆にすると、縮める手段が無い状態で削除だけが禁止される期間ができる。

**既存のテストを 4 件更新した**（仕様変更の帰結であり、回避ではない）。

- `test_state_projection.py` の `P1-C1` の実証: V1 が `ex:A`、V2 が `ex:B` だけを持つ形は**IRI の削除**なので承認できなくなった。廃止して残す形に変え、判別を「主語の数」から**「同じ用語に新旧の定義が同居するか」**に変えた。これは `P1-C1` で実際に報告された不具合そのものなので、**判別力は上がった**
- `test_version_diff.py` の削除のテスト: 「報告するだけ」から「422 で拒否」に変え、**正しい縮め方（廃止して残す）が通ることのテストを足した**
- 差分の失敗のテスト: Blob の読み出し回数が 3 → 4 回に増えた（廃止の検査が 2 回読む）
- MCP のテスト: 応答から `headers` を読むようになった

**未解決**: 名前空間をまたぐ参照（別の名前空間で廃止された用語は検出しない）、廃止された用語の責任者（残すか外すか）、クエリ本文に書かれた廃止済み IRI（結果が空でも警告に値する）、推移的な後継の解決。

テストは 371 → **416 件**。11 種類の変異（参照もブロックする・削除をブロックしない・理由を認めない・空の理由を認める・歴史的参照を問題に数える・上限超過で空を返す 等）で検出力を確認した。

`P2B-04` の補足（**完了。2026-09-10**）: ADR-0009 決定4 の実装。**ADR-0009 が未解決のまま残した「責任者の粒度」を [ADR-0015](adr/0015-term-owners.md) で閉じた。**

**答えは「両方」だが、名前空間単位は新しい仕組みを作らなかった。** `namespace_roles` の `owner` ロールがその名前空間の責任者である（ADR-0014 が既にそう決めていた）。用語単位（`term_owners`）だけが新設である。**同じ役割の仕組みを 2 つ持たない** — 名前空間単位で権限と責任者を分けても、ほぼ一致する 2 つの一覧を同期させる手間だけが残る。用語単位こそが、権限では表現できない粒度である。

| 操作 | 必要なロール |
|---|---|
| 責任者の一覧・解決 | `data-analyst` |
| 責任者の付与・取り消し | `maintainer` |

**読み取りを `data-analyst` に開いたのは意図的**である。`namespace_roles` の一覧は `owner` を要求する（誰がどの権限を持っているかは管理する立場の人が知るべき情報）。責任者は逆で、**「この用語について誰に聞けばよいか」を知ることが主目的**なので、分析者が引けなければ存在する意味がない。

**設計上の要点**:

- **1 つの用語に責任者は 1 人。** 説明責任が分散するとその意味を失う（尋ねて 3 人返ってくるなら誰も答えない）。付け替えは置き換えで冪等
- **ルーティングにはフォールバックを作った。** 用語の責任者 → 名前空間の `owner` → 解決不能。**ADR-0014 決定6（権限に暗黙のフォールバックを作らない）に反しない** — 安全側の向きが逆である

  | | 無いときの安全側 | 理由 |
  |---|---|---|
  | 権限 | **拒否**する | 「付与が無ければ全員に許可」は「強制していない」を「強制している」と誤認させる |
  | ルーティング | **上位に回す** | 誰にも届かない問い合わせは放置され、**放置されたことも分からない** |

- **ただし暗黙にはしない。** 解決結果の `source`（`term-owner` / `namespace-owners` / `unresolved`）で、代替で解決したことを必ず見せる。見えなければ `P2B-06` が「責任者が未設定の用語」を数えられない
- **用語の実在を検査しない。** ストアは再構築可能な射影であって正本ではない（ADR-0002）。存在確認は**正本への書き込みを射影の可用性に依存させる**（不変条件2・3 が禁じている向き）。未承認の版で定義される用語に先に責任者を決めることも自然に起こる
- **責任者がその名前空間のロールを持っているかも検査しない。** 退職して RBAC から外れた人が責任者のまま残る状態は起こる。それは書き込みを拒否して防ぐものではなく、健全性指標が可視化するもの。拒否すると「責任者を決めてからロールを付ける」順序が動かなくなる
- **用語 IRI は絶対 IRI であればよく、`base_iri` 配下に限らない。** ADR-0009 決定8（領域間マッピング）で外部語彙への `skos:closeMatch` を張るとき、そのマッピングの妥当性について説明責任を負うのは張った側である。外部 IRI に責任者を置けなければ記録できない
- **責任者を外すとき、設定が無ければ 404 を返す。** 「外した」と「もともと無かった」を同じ 204 にすると、**IRI のタイプミスに気づけない**（実在を検査しない設計なので、割り当て時には分からない）

**マイグレーション `0003_term_owners` に backfill は無い。** `0002` は「更新した瞬間に誰も何もできなくなる」ため backfill が必須だったが、責任者は権限ではないので無くても操作は止まらない。加えて用語単位の責任者は既存のどの列からも導出できない（`created_by` は「その版を publish した主体」であって、個々の用語について答えるべき人ではない）。**推測で埋めると「責任者がいる」と誤認させる。** 実 PostgreSQL で `upgrade` → `downgrade` → `upgrade` の往復と `alembic check`（差分なし）を確認した。

**エージェント（MCP）への露出は `P2B-11` で入れた**（2026-09-10）。`term_owner` ツールで「この用語は誰に聞けばよいか」を引ける。ADR-0015 はこれを範囲外として `P2B-11` に送っていた。

テストは 268 → **311 件**（用語 IRI の検証 23 件 + 責任者 20 件）。

`P2B-07` の補足（**完了。2026-09-09**）: 想定質問（Competency Questions）を YAML で書き、SPARQL として実行する仕組みを入れた。

**設計上の要点は「スキーマだけのオントロジーには行を返す質問が書けない」こと。** 同梱サンプルはクラス・プロパティ・SKOS・SHACL だけで、インスタンスデータを含まない（実データは Ontop 経由の連邦クエリ = Phase 3 で初めて現れる）。それまで想定質問が検査できるのは「**その問いに答えるための語彙と関係が存在するか**」である。そのため判定モードを 3 つに分けた。

| `expect` | 意味 | 主な用途 |
|---|---|---|
| `ask_true` | ASK が true | **語彙の表現力**。「注文から顧客へ辿る関係が定義されているか」 |
| `non_empty` | SELECT が 1 行以上 | **データ検索**。Phase 3 以降 |
| `empty` | SELECT が 0 行 | **規約の遵守**。「ラベルの無いクラスが無いこと」 |

`empty` は ADR-0009 **決定1** の「合意済みの規約（命名規則、必須項目）はテストとして機械が実行する」をそのまま満たす。想定質問と規約チェックが同じ仕組みで書けたのは設計上の収穫である。

実装した範囲:

- `ontology_core.competency`: 質問ファイルの読み込み・検証と実行。**壊れたファイルは黙って読み飛ばさず全体を失敗させる**（0 件も失敗。conftest の「静かにスキップしない」方針と同じ）
- **想定質問は読み取り専用に強制する。** `ensure_agent_safe_query` を通して SPARQL Update と `SERVICE` 句を弾く。テストがストアを書き換えてよい理由は無い
- **応答の形が `expect` と噛み合わないときは、偶然の合否で隠さず失敗させる。** ASK を書くつもりで SELECT を書いた間違いを通してしまわない
- `samples/retail-core.questions.yaml`: 同梱サンプルの質問 11 件（語彙 6 件・規約 5 件）。ADR-0009 決定6 の例「ロットのリコールで影響を受ける顧客」は、実データが無くても**商品 → 注文 → 顧客の経路が語彙として存在するか**を検査できる（`cq-03`）
- `packages/api/tests/test_competency_run.py`: **実 Fuseki に対して CI で回る本体**。承認・射影された既定グラフに対して実行する
- `scripts/check-questions.py` + `just check-questions`: オントロジーの作成者が自分の質問を自分の環境に対して回せる CLI。実行して 11/11 を確認済み
- `pyyaml` を core の依存に、`types-PyYAML` を dev に**明示した**（推移的に入っていることに頼らない）

**テストに歯があることを確認した**: サンプルが満たさない要求（`retail:Return` の存在）をわざと投げ、それだけが落ちることを実 Fuseki で確認している。

**取り込まなかったもの**: デプロイ済みの名前空間に質問を紐づける仕組み（`P2B-14`）。storage を勝手に発明しない。

テストは 181 → **207 件**。

`P2B-09` の補足（**計算は完了。2026-09-10。画面は `P2A-03`**）: ADR-0009 が未解決のまま残した「意味的差分の計算方法」を [ADR-0016](adr/0016-semantic-diff.md) で決めた。

**正規化は rdflib の `graph_diff` に任せ、用語単位の層を自作した。** 空白ノードの正規化は RDF Dataset Canonicalization の問題そのもので、**微妙に間違えても静かに間違う**。実測で必要な性質（接頭辞・トリプルの順序・**空白ノードのラベル**の違いを差分にしない）を満たすことを確認した。

| 分類 | 意味 |
|---|---|
| `added` | 新しい版で初めて主語として現れた IRI |
| `removed` | 旧版にあり、新しい版では主語として一切現れない IRI |
| `deprecated` | 新しい版で `owl:deprecated true` を得た IRI |
| `modified` | 両方にあり、記述が変わった IRI |

**設計上の要点**:

- **`deprecated` を `removed` と分けるのが分類の要点。** ADR-0009 決定3 は「廃止を追加と同格に扱い、IRI を削除も再利用もしない」と決めた。**廃止は正しい縮め方、削除は規律違反**であり、同じ「減った」に混ぜてはいけない
- **`added` / `removed` は正規化なしで厳密に求まる。** 「IRI が主語として現れるか」だけで決まり、空白ノードの同一性に依存しない。**差分の最も重要な部分（規律違反の検出）が最も安い**
- **正規化のコストは空白ノードの数だけで決まる**（実測。トリプル総数はほとんど効かない）。2 グラフの差分で 300 個 → 2〜4.5 秒、500 個 → 8 秒、**1,000 個 → 42 秒**。上限を 300 個にし、超えたら `triple_status` を `skipped-too-many-blank-nodes` にして**理由と個数を添える**。`modified` も `null` になる
- **「差分が無い」と「計算できなかった」を混同させない。** 混同すると IRI の削除を見落とす（`P2A-05` で「検証できなかった」を違反として扱わないと決めたのと同じ形）
- **基準は「この承認によって `superseded` になる版」。** publish 時ではなく approve 時に計算する — `draft` は数週間放置されうるので、publish 時点の「現行」は承認時点の「現行」と違う
- **保存するのは要約（JSON）。** 全トリプルは載せない。版は Blob に不変で残るので厳密な差分はいつでも再計算できる（不変条件7）。載せると監査行が非有界に育つ。用語の一覧は 50 件で切り、**切ったことを `truncated` で明示する**
- **差分は承認をブロックしない。** IRI の削除は形式的に決定可能でブロック対象に見えるが、**廃止の仕組み（`P2B-03`）が無い状態で削除をブロックすると、縮める正当な手段が 1 つも無くなる**。順序の問題であり、ブロックは `P2B-03` の一部として入れる
- **差分の計算に失敗しても承認は失敗させない。** 差分は記述的なメタデータであって承認の前提条件ではない。Blob 到達不能で承認が止まるのは不変条件3 と同じ向きの誤りである

**実装中に自分で作った不具合**: 用語の変更判定を「差分のトリプルの主語が IRI か」で行ったところ、**空白ノードの内部だけが変わった用語を検出できなかった**（`sh:property [ sh:minCount 1 ]` を `2` に変えても `modified` が空）。SHACL の制約はレビュアが最も見たい部分なので、これを落とすと差分が役に立たない。**自分で書いたテストが落ちて発覚した。** 空白ノードを参照している IRI へ**推移的に**遡る形に直し、入れ子（`sh:or` のリスト）と循環のテストを追加した。併せて `is_empty` の判定を用語の一覧からトリプル数に変えた（用語の一覧は導出物であり、トリプル数が原本である）。

**もう 1 つ**: `graph_diff` は引数を内部で `to_canonical_graph` に通すので、外から `to_isomorphic` を挟むのは冗長だった（rdflib の実装を読んで確認。実測でも所要時間は変わらない）。**変異テストで `to_isomorphic` を外しても落ちなかった**ことから気づいた。

**未解決**: `modified` の中身の分類（「制約が厳しくなった」と「緩んだ」の区別）、空白ノードの島ごとの正規化（上限が問題になったときの選択肢）、人が読む提示形式（`P2A-03`）。

テストは 333 → **371 件**。

`P2B-11` の補足（**完了。2026-09-10**）: `GET /namespaces/{ns}/audit`。ADR-0009 決定7 の読み出しを汎用化した。設計は [ADR-0006 補記 2](adr/0006-ontology-versioning-and-audit.md) に記録。

**読み出す口は 2 段構えになった。**

| 口 | 粒度 | 用途 | 権限 |
|---|---|---|---|
| `versions/{v}/decisions`（`P2B-08`） | 1 つの版。**起きた順** | エージェントが答えの根拠を示す（MCP の `version_decisions`） | `data-analyst` |
| `audit`（`P2B-11`） | 名前空間全体。**新しい順**・絞り込み・ページング | 運用者が「先週何が起きたか」「この人が何をしたか」を追う | `data-analyst` |

**設計上の要点**:

- **並び順とページングの鍵は `id`。`occurred_at` ではない。** `occurred_at` は `now()`（トランザクション開始時刻）なので、同一トランザクション内の複数イベントは**同じ値になる**。時刻を鍵にすると境界の同時刻の複数件を取りこぼすか二重に返す。`id` は追記専用テーブルの単調増加する主キーなので全順序で安定している
- **offset ではなく keyset（cursor）。** 照会中に追記されるのは普通に起こる。降順の offset だと新しい行が先頭に入るたびに窓が 1 件ずれ、**既読のページの末尾を取りこぼす**。`id < cursor` なら追記は必ず大きい `id` を持つので既読分は動かない
- **`next_cursor` が `None` なら最後のページ。** 件数が `limit` ちょうどでもそうなる（`limit + 1` 件取って判断している）。「返った件数が `limit` より少ないから最後」という判定を呼び出し側に押し付けない
- **集約した口に、より強い権限を要求しない。** 版単位の `decisions` が既に `data-analyst` で読めるので、版を列挙すれば同じ情報が集まる。**足し合わせれば見えるものを集約したときだけ隠すのは見せかけの制限**であり、「守られている」という誤解を作るぶん制限が無いより悪い
- **期間は半開区間 `[since, until)`。** 境界を両側とも含めると期間を並べて集計したときに二重に数える
- **タイムゾーンの無い日時は 422。** 素朴に UTC と解釈しない。**監査の照会で 9 時間ずれた結果を返すのは「何も返らない」よりたちが悪い**（誤った結論の根拠になる）
- **`limit` の上限は 500。** `audit_events` は追記専用で無限に伸びる（ADR-0011 決定2 で `DELETE` を剥奪している）ので、上限が無いと 1 リクエストで全件を読み出せる

**MCP に `term_owner` ツールを足した**（ADR-0015 がここへ送った分）。「この用語は誰に聞けばよいか」をエージェントが引ける。`version_decisions` が「誰が承認したか」（過去の行為者）を返すのに対し、こちらは**現在の責任者**を返す。ツールの説明に「`source` が `namespace-owners` なら、その用語には責任者がいない」ことを明記した — エージェントが「担当者はこの人です」と断定しないようにするため。

**名前空間全体の監査照会は MCP に出していない。** エージェントが必要とするのは「この定義の根拠」であって「名前空間の全履歴」ではない。運用者の視点の口をエージェントに渡すと、返す量ばかり増えて答えの質が上がらない。

**実装中に踏んだこと**: FastAPI の `Query(...)` を既定値の位置に書くと、**ハンドラを直接呼ぶテストで `Query` オブジェクトが値として流れ込む**（`limit: int = Query(default=50)` の既定値は `50` ではない）。FastAPI 経由なら解決されるので HTTP で叩くテストだけでは気づけない。`Annotated[int, Query(...)] = 50` に直した。CLAUDE.md に記録した。

**変異テストで 1 件取り逃していた。** `until` を `<` から `<=` に変えても落ちなかった — 境界を 2 つのイベントの「間」に置いていたため、含む・含まないを区別できていなかった。**記録されたイベントの `occurred_at` を読み戻して境界に使う**テストを足して固定した。

**未解決**: 名前空間をまたぐ照会（「この人が全名前空間で何をしたか」）。権限判定が名前空間単位で収まらないため、`platform-admin` に限るか見える名前空間だけを合成するかを決めていない。

テストは 311 → **333 件**。

`P2B-08` の補足（**完了。2026-09-09**）: `audit_events` の `reason` 列は最初から存在したが、`reject` 以外は誰も渡していなかった。「誰が承認した定義に基づく答えかを説明できること」が中核価値（ADR-0006）なのに、**理由が空の監査は説明にならない**。

実装した範囲:

- **書き込み**: `publish` / `submit` / `approve` が `reason` を受け取って記録する（`reject` は元から必須）。**任意にした** — 必須にすると `postdeploy` のような自動投入や既存のクライアントが動かなくなる。人が操作する経路（Web UI、`P2A-03`）では必ず書かせる
- **`superseded` の理由はシステムが書く。** 人が書けない自動遷移で理由が空だと「なぜこの版が現行でなくなったか」を辿れない（この分は元から実装されていた）
- **読み出し**: `GET /namespaces/{ns}/versions/{v}/decisions` が決定記録を**起きた順**に返す。存在しない版は空配列ではなく **404**（「記録が無い版」と「存在しない版」を区別するため）
- **MCP ツール `version_decisions`**: 決定 7 の目的は「用語を引いた人や**エージェント**が同時に得られる」ことなので、エージェント経路に口が無ければ達成されない。`sparql_query` が返すのは定義そのもので、その根拠は含まれない
- **同梱サンプルでも実演する**: `postdeploy.{sh,ps1}` が publish / submit / approve に意味のある理由を渡す

**並び順の罠**: `occurred_at` の既定値は `now()` で、PostgreSQL では**同一トランザクション内のイベントが同じ値になる**。`id` を第二キーにしないと「published のあとに submitted」という履歴が読めない。`list_for_subject` は両方で並べる。

**取り込まなかったもの**: `diff`（意味的差分）の計算は `P2B-09`（**2026-09-10 に完了**）。埋めたふりをせず `None` のまま返した。汎用の監査照会（名前空間全体・期間・実行者での絞り込み、ページング）は `P2B-11`（**2026-09-10 に完了**）。

テストは 172 → **181 件**（サービス層 5 件・ルータ層 3 件・MCP 1 件。すべて修正前に落ちることを確認済み）。

`P2B-14` の補足（**完了。2026-09-11**）: 設計は [ADR-0022](adr/0022-competency-question-sets.md)。`P2B-07` が意図的に残した 3 つの未決を全部決めた。

| 未決だったこと | 決めたこと |
|---|---|
| **どこに置くか** | PostgreSQL の `competency_question_sets`。**名前空間ごとの不変改訂**（決定1・2） |
| **`approve` をブロックするか** | **する**（422）。ただし**評価は正本の TTL に対して rdflib でインメモリに行い、ストアには問い合わせない**（決定3） |
| **誰が書くか** | **`owner`**。読み取りは `data-analyst`（決定6） |

`POST /namespaces/{ns}/questions`（`owner`）/ `GET .../questions` / `GET .../questions/revisions` / `POST .../versions/{v}/questions/run`（すべて `data-analyst`）。

**設計上の要点**:

- **受け入れ基準を書き換えられるなら、通ったことは保証にならない。** これが中心である。版ごとに持つと新しい版が自分の合格条件を自分で書き換えられる（四眼原則と同じ論点。ADR-0014 決定4）。だから**名前空間ごとに 1 系列で、改訂は不変**にした
- **承認時にストアへ問い合わせない**（決定3）。**その時点でその版はまだ射影されていない**し、承認をストアの可用性に依存させるのは不変条件3 が守ろうとしているものの逆である。評価対象がその版に閉じるという利点もある。`_NullStore`（`query` を呼ぶと `AssertionError`）でテストが通ることが、この性質の証拠になっている
- **行数は数えない**（決定4）。判定に必要なのは存在の有無だけである。実測で 216,000 行の直積を全部 materialize すると 9.68 秒、先頭 1 行なら 0.000 秒だった。報告の文言も「1 行以上」にして、**数えたふりをしない**
- **「評価していない」を合格に丸めない**（決定5）。予算（30 秒）を超えた質問は `not_evaluated` に入り、`conforms` は偽になる。承認は 502 で止まる（基準を満たしていない 422 とは別物）
- **質問集合が無い名前空間は承認をブロックしない**（決定7）。「基準を定めていない」は「基準を満たしていない」ではない。ブロックすると**この機能を入れた瞬間に既存の全名前空間が承認不能になる**。マイグレーションで既定の質問集合を発明することもできない（何を要求すべきかはその名前空間の持ち主しか知らない）
- **定めていないことは健全性指標に出す。** `competency_question_count` を足した（7 項目目）。**`0` に意味がある唯一の項目である**
- **どの改訂で通ったかを監査に残す**（決定8）。基準は改訂されうるので、版だけでは「何を満たして承認されたのか」を復元できない
- **`owner` は基準を書き換えて自分で承認できる**（ロールは階層なので）。**防止ではなく可視化**に留めた — 改訂は不変、`reason` は必須、**減った質問の id が監査に出る**。四眼原則を掛けるかは `P2B-16` に分離した

**実測**（ADR-0022 に表で残した）:

| 測ったもの | 結果 |
|---|---|
| 同梱サンプル 11 件を rdflib で評価 | **Fuseki と同じ 11/11** / 0.63 秒 |
| 質問 200 件（上限）の評価 | 1.24 秒 |
| 3 重の直積を全行取得 / 先頭 1 行 | 9.68 秒 / **0.000 秒** |
| 0 行になる直積（全走査が必要） | **7.69 秒**（打ち切れない） |

**実装中に踏んだこと**:

1. **`expect: empty` に ASK を書いた質問が「1 行以上」と判定されていた。** 自分のテストが捕まえた。`expect` を見て分岐していたのが原因で、**応答の種類（`rdflib.query.Result.type`）で分岐する**必要があった。ストア経路が JSON の `boolean` / `results.bindings` のどちらが来たかで分岐しているのと同じ形に揃えた
2. **変異テストで穴を 1 つ見つけた。** 「予算超過でも承認を通す」変異が生き残った（決定5 の中心なのに検査していなかった）。ゲートを直接固定するテストを足した
3. **`git checkout -- <ディレクトリ>` で未コミットの実装を消した。** 変異テストの復元に使ったところ、変異と無関係な変更まで巻き戻った（新規ファイルは untracked なので残り、既存ファイルの変更だけが消えるので**被害が分かりにくい**）。1 ファイル単位で退避・復元する手順に変えた。CLAUDE.md に記録した

**却下したもの**: 質問集合を Blob に置く（版ごとになる／孤児 Blob の故障モードを作る）/ 承認をブロックせず報告に留める（ADR-0009 決定1 が「合意済みの規約はブロッキング」と決めている）/ 承認時に Fuseki の一時グラフへ射影して評価する（不変条件5 に新しい入口を作る）/ `GRAPH` 句を禁じる（ストア経路と仕様が分岐する）/ 別プロセスで評価してタイムアウトで殺す（`owner` しか書けない前提に対してコストが見合わない。`P2B-16` を進めるなら見直す）/ MCP でエージェントに見せる（要求が出てから）。

**未解決**: `owner` の自己承認（`P2B-16`）/ **同じ質問を 2 つのエンジン（rdflib と Fuseki）で評価するので判定が食い違う余地が残る** / 1 件の病的なクエリは打ち切れない / `expect: empty` は空振りでも通る（SHACL の「制約名のタイプミスを検出できない」と同じ family の既知の限界）。

テストは 531 → **575 件**。13 種類の変異で検出力を確認した（承認時に検査しない・`conforms` が未評価を無視する・書き込みを `maintainer` に緩める・改訂の並び順を昇順にする・壊れた質問集合を「基準なし」に丸める・監査に改訂を常に書く・減った質問を書かない・件数を常に 0 にする・保存前の検証をしない・応答の種類の検査を外す・全行を数える・予算超過でも通す・422 を 502 にする）。**うち 1 つは等価変異だった**（`result.type == "ASK"` を `expect` 判定に置き換えても、後続の `type != "SELECT"` が同じ結果を出す）。

`P2B-12` の補足（**完了。2026-09-11**）: 設計は [ADR-0024](adr/0024-namespace-delete-locking.md)。

**競合の形**（`DELETE` の Blob 判定と PG 削除の間に並行 publish が入る）:

| 時刻 | DELETE | PUBLISH |
|---|---|---|
| t1 | Blob を確認 → **空** | |
| t2 | | **Blob に `.ttl` を書く** |
| t3 | | PostgreSQL に版を書く |
| t4 | PostgreSQL の名前空間を削除 → commit | |

結果は「Blob に TTL があって PostgreSQL には何も無い」。**ローダは PostgreSQL を一切見ず Blob だけを見て再構築する**ので、次のレプリカ再作成で**削除したはずの名前空間が復活し、認証済みの呼び出し元に返る**。手順 t1 の Blob 検査（`P1-C1` で入れたもの）が防ごうとしていた失敗そのものが、並行実行下で成立していた。

**直し方**: `publish` と `DELETE` の両方が、**名前空間の行を `SELECT ... FOR UPDATE` でロックする**（ADR-0024 決定1）。どちらが先にロックを取っても食い違いが残らない。

| 先にロックを取った側 | 結果 |
|---|---|
| DELETE | PUBLISH はロック解放後に**行が無い**ので 404。**Blob には何も書かれない** |
| PUBLISH | DELETE はロック解放後に**その TTL を見る**ので 409 |

**設計上の要点**:

- **位置が本質。** 削除側は **Blob の検査より前**に、publish 側は **Blob への書き込みより前**にロックを取る。`DELETE` 文が暗黙に取る行ロックでは**遅すぎる**（t4 で待っても t2 の Blob 書き込みは終わっている）
- **「後から Blob を再検査する」では閉じない**（決定2）。publish が Blob を書く前に削除が commit してしまう順序が残り、その場合 publish の版行は外部キー違反で入らないが Blob は残る。**検査の回数を増やしても窓は閉じない**
- **ロックを取るのは `.ttl` を書く経路だけ**（決定3）。`approve` の `_state.json` の書き込みには取らない（`_state.json` は名前空間を復活させない。ローダは `.ttl` だけを読む）。残る孤児 `_state.json` は `P2B-20`
- **公開済みオントロジーを含む名前空間の削除は切り離した**（決定4、`P2B-19`）。不変条件7 との関係を決める必要があり、競合の修正とは別の作業である

**却下したもの**: 削除の commit 直前に Blob を再検査する（窓が閉じない）/ アドバイザリロック（名前空間の行という自然な排他対象があるのに人工のロック空間を持ち込む理由が無い）/ `SERIALIZABLE` に上げる（すべての経路が直列化失敗の再試行を扱うことになり影響範囲が釣り合わない）/ Blob に「削除中」マーカーを置く（正本に排他制御の状態を置く。マーカーが残ったときの回復がもう 1 つの問題になる）/ 削除を非同期ジョブにする（ジョブキューを足した上で同じ排他の問題を解くことになる）。

**変異テストで穴を 1 つ見つけて埋めた。** 「削除側でロックを取らない」変異が最初は**生き残った** — `DELETE` 文が暗黙に行ロックを取るので「publish が先」の順序では結局待たされ、テストが通ってしまう。**危険な順序（Blob 確認の直後に publish が割り込む）を作れていなかった。** `list_versions` を包んでその中から publish を起動するテストを足して固定した。

**テストの設計で踏んだこと（既存の脆弱性を露出させた）**: 行ロックを外す変異を当てたところ、**スイート全体が固まった**。テストが失敗してトランザクションが開いたまま残ると、次のテストの `drop_all` の `DROP TABLE` が**無期限に待つ**。conftest に `SET lock_timeout = '15s'` を置き、両方のセッションのフィクスチャで必ず `rollback` するようにした。**「固まる」を「落ちる」に変えた**ので、次に同じことが起きても原因が分かる。

**未解決**: `P2B-19`（退役の設計）/ `P2B-20`（孤児 `_state.json`）/ ロック待ちのタイムアウトを本番の経路には設定していない（PostgreSQL の既定では待ち続ける）/ **SQLite では `FOR UPDATE` が出ないのでこの排他は成立しない**（テストも本番も PostgreSQL なので実害は無い）。

テストは 618 → **625 件**。4 種類の変異で検出力を確認した（publish 側のロックを外す・削除側のロックを外す・`FOR UPDATE` を外す・削除側のロックを Blob 確認の後に動かす）。

### `P1-25` reconcile が欠落した名前付きグラフを自動復旧するか

- **状態**: **完了**（2026-09-09。[ADR-0013](adr/0013-reconcile-repairs-observed-divergence.md)）
- **優先**: 低
- **Phase**: 1（`P1-19` の実装中に分離）
- **内容**: `P1-19` で `reconcile` が「射影されているべきなのにストアに無い
  名前付きグラフ」を `missing_graphs` として**報告**するようにしたが、
  復旧はしていない。Blob には TTL があるので技術的には再射影できる
- **判断が必要な点**（これがあるので `P1-19` から分離した）:
  1. **`projected_at` が非 NULL の版を再射影してよいか。** 現在の `reconcile` は
     `unprojected()`（`projected_at IS NULL`）だけを射影対象にしている。
     この境界を広げると「一度射影に成功した版」の意味が変わる
  2. **`SUPERSEDED_RETAIN` との関係。** 欠落の検出からは `superseded` を
     除いているが、復旧を入れるなら「ローダが意図的に読み込まなかった版を
     reconcile が読み込み直してしまう」問題に正面から答える必要がある
  3. **自動復旧が根本原因を隠さないか。** ローダがスキップした本当の理由
     （マニフェストの欠落・破損）に運用者が気づかなくなる恐れがある。
     報告と復旧の両方を行う形が妥当だと思われるが、決めていない
- **完了条件**: 上記3点を ADR で決め、決めた方針を実装する
- **決めたこと（[ADR-0013](adr/0013-reconcile-repairs-observed-divergence.md)、2026-09-09）**:
  1. **論点1 は問いの立て方が悪かった。** `projected_at` に「書き込み経路が完了した」と
     「ストアが今それを保持している」の 2 つの意味を混同させていた。分離すると
     問いは「**ストアが持っていないと観測された版を直してよいか**」に変わり、
     答えは自明に「よい」になる（ストアは再構築可能な派生物。ADR-0002）。
     `unprojected()` の境界は広げず、**観測を根拠にグラフ単位の突き合わせが修復する**。
     証拠は 2 種類、修復の実装は 1 つ（`_project_named_graph` / `_project_default_graph`）
  2. **論点2: `superseded` は reconcile の契約外にした。** 欠落を報告も修復もせず、
     存在していても残留として削除しない。**在否をどちらも不問**にすることで、
     ストアに載せるかの決定をローダ 1 箇所に保つ。reconcile 側に
     `SUPERSEDED_RETAIN` を持たせる案は、同一の決定を 2 箇所で設定することになり
     却下した（`P1-22` で一度解いた問題）
  3. **論点3: reconcile は背景で回っていない**（`POST /admin/reconcile` からのみ。
     今後も回さない）。運用者が明示的に叩いたときだけ動くので「勝手に直った」は
     起きない。その上で **`missing_graphs` は修復しても消さず**、修復できたものを
     `graphs_repaired` として別に報告する。**これが空でないことは成功報告ではなく
     上流に問題があるという信号**である
- **起草中に見つけた 4 つめの論点（同じ ADR で決めた）**: **既定グラフの欠落は
  `list_graphs` では見えない。** あれは名前付きグラフの IRI しか返さない
  （SPARQL に既定グラフを名前で列挙する仕組みが無い）。ところが**エージェントが
  読むのは既定グラフ**（`GRAPH` 句なしのクエリ。ADR-0010 決定6）なので、
  「名前付きグラフは揃っているのに既定グラフが空」は最も害が大きいのに検出に
  一切映っていなかった。`SparqlStore.has_default_graph_content` を追加して
  別に確認・修復するようにした。**内容の食い違い（別の版が載っている）は
  検出しない**（正規化を伴う比較が必要。ADR-0013 の未解決事項）
- **テスト**: 9 件追加（`uv run pytest` 163 → **172 件**）。FakeStore に対する
  8 件は修正前に落ちることを確認済み。うち 1 件（存在する `superseded` を
  削除しない）は既存挙動の回帰テストとして通ることを確認した。
  **実 Fuseki に対する 1 件**では、データセットを作り直して中身を失わせてから
  reconcile し、**`GRAPH` 句なしのクエリが再び答えを返す**ところまで確認した
- **既存テストを 1 件更新した**: `P1-19` のテストが `missing_graphs` の要素数 1 を
  期待していたが、決定4 で既定グラフも報告するようになったため 2 件になった。
  挙動の変更であり回帰ではない
- **出典**: 2026-09-06 の `P1-19` 実装時に分離
- **関連**: `P1-19`、`P1-17`、[ADR-0010 補記1](adr/0010-approval-and-projection.md)

### `P1-26` 同一内容の再 publish が 201 Created を返す

- **状態**: **完了**（2026-09-09）
- **優先**: 低
- **Phase**: 1（`P1-14` の検証中に発見）
- **内容**: `POST /namespaces/{ns}/versions` に同一内容（`content_hash` が一致）を
  再投入すると、`ProjectionService.publish` は既存の版をそのまま返す（冪等。
  意図した設計）。しかしルータの `status_code` が `201` に固定されているため、
  **新規作成していないのに 201 Created が返る**
- **なぜ気づいたか**: POSIX 経路で `postdeploy.sh` を 2 回目として実行したとき、
  名前空間は 409、submit / approve は 409 なのに publish だけ 201 だった
- **実害**: 小さい。クライアントが 201 を「新しい版ができた」と解釈すると、
  版番号を取り違える余地がある（応答本文には正しい既存の版が入っている）
- **完了条件**: 冪等な一致のときは 200 を返す（新規作成のときだけ 201）。
  FastAPI では `response.status_code` を動的に設定するか、`Response` を
  注入して書き換える。`postdeploy.{sh,ps1}` の期待コードも合わせる
- **実装した内容（2026-09-09）**: サービス層に `PublishOutcome`（`CREATED` /
  `REUSED`）と `publish_with_outcome` を追加し、ルータが結果に応じて
  200 / 201 を設定する
  - **`publish` の戻り値の型は変えなかった。** `publish` の呼び出しは
    テストを含め 58 箇所あり、HTTP のステータスコードを知る必要があるのは
    ルータだけなので、`publish` を `publish_with_outcome` の薄いラッパとして
    残した（既存の呼び出しを 1 つも壊していない）
  - **競合に負けた側も `REUSED` にした。** 一意制約の競合から回復した経路では
    自分はその版を作っていない。勝った側が 201、負けた側が 200 を受け取る
  - **ハンドラで 200 と 201 の両方を明示的に設定した。** ルートの
    `status_code=201` は OpenAPI の既定値として残すが、実際のコードはハンドラで
    決める。そうしないとハンドラの契約がフレームワークの既定に依存し、
    関数を直接呼ぶ既存のテスト方式で検証できない
  - `postdeploy.{sh,ps1}` の期待コードに 200 を追加し、README にも明記した
  - テスト2件（修正前に落ちることを確認済み）: 同一内容の再投入で 200 かつ
    版が増えないこと / 内容が変われば 201 のままであること
- **出典**: 2026-09-09 の `P1-14` 実機検証

### ADR-0009 が未決として残した問い

設計時に決める必要がある。

- 責任者の粒度（名前空間単位か、用語単位か、両方か）
- 廃止された用語を参照するクエリへの警告を、どの層でどう返すか
- 意味的差分の計算方法（既存ツールか rdflib で自作か）

---

## Phase 3

| ID | 内容 | 優先 | 状態 |
|---|---|---|---|
| `P3-01` | Ontop VKG（R2RML 管理 + 仮想グラフの照会） | 高 | **完了**（2026-09-13） |
| `P3-02` | 用語のベクトル検索（`search_context` ツール） | 高 | **完了**（2026-09-13。**AI Search は採らなかった**） |
| `P3-03` | Metric Service | 中 | 未着手 |
| `P3-04` | Context Manager のオーケストレーション | 高 | 未着手 |
| `P3-05` | 定義と実データの乖離検出 | 中 | **完了**（2026-09-13） |
| `P3-06` | （任意）Microsoft Purview コネクタ | 低 | 未着手 |
| `P3-07` | Ontop を Container Apps へ載せる | 高 | 未着手（**要デプロイ窓**） |
| `P3-08` | 仮想グラフの照会をアクセスログに残す | 中 | **完了**（2026-09-13） |
| `P3-09` | 乖離の定期実行と通知 | 低 | 未着手 |
| `P3-10` | 用語検索の規模と索引の実測 | 低 | 未着手 |
| `P3-11` | 埋め込みの作り直し漏れを検出する | 中 | 未着手 |
| `P3-12` | 識別子の並び順が照合順序に依存していた | 高 | **完了**（2026-09-13） |
| `P3-13` | Cognitive Services の作成が異常アクティビティ検知で拒否される | 高 | 未着手（**外部要因**） |

`P3-02` の補足（**完了時に書き換えた**）: **標題を変えた**（「Azure AI Search 統合」→「用語のベクトル検索」）。**ID は変えていない。** 実装の前に一次情報で測り直し、AI Search を採らない判断をした（[ADR-0050](adr/0050-vector-search-in-postgres.md)）。詳細は下の節。

`P3-05` の補足（**完了時に書き換えた**）: **定期実行は入れなかった**（`P3-09` に分けた）。報告を返す口を先に作った。詳細は下の節。

---

### `P3-01` Ontop VKG（**完了。2026-09-13**）

設計は [ADR-0046](adr/0046-virtual-knowledge-graph.md)（決定 16 件）。
**これが Phase 3 の起点で、[ADR-0002](adr/0002-triple-store-as-rebuildable-projection.md)
が成立する前提でもある** — 実データをグラフに載せないから EmptyDir の
4〜8 GiB で足りる、という判断がここに依存している。

**設計の前に実物を測った。推測で決めた項目は 1 つも無い。**

| 測ったこと | 結果 |
|---|---|
| 公式イメージの JDBC ドライバ | **1 つも無い**（`/opt/ontop/jdbc` すら無い）。`P1-S3` の結論を 5.3.0 で再確認 |
| TBox の推論 | **効く**（`Customer ⊑ Party` の上位クラスでインスタンスが返る） |
| TBox のトリプル自体 | **返らない**（`?s a owl:Class` は 0 件） |
| SPARQL Update | **受け付けない**（415。`/update` 系も 404） |
| 不正なマッピング | **コンテナが起動しない**（即時初期化のとき） |
| そのエラー本文 | **接続ユーザから見える全関係を列挙する**（制御平面の表も入っていた） |
| CA 証書 | **1 枚も無い**（イメージの中から TLS を検証できない） |

**いちばん重要な測定は「TBox のトリプルは返らない」である。** これは
**宛先を間違えると例外ではなく 0 件が返る**ことを意味し、0 件は
「該当する行が無い」と区別できない。だから

- 宛先を URL で分けた（語彙は Fuseki、実データは Ontop。決定1）
- **マッピングが無いソースへの照会は 404**（決定11）
- **エンドポイントが未設定なら 503**（決定11）

**2 つ目は「エラー本文が全関係を列挙する」である。** `VirtualGraphClient` は
本文をログにだけ出し、応答にはステータスまでしか載せない（決定10）。
`FusekiStore` が本文を 500 文字含めるのを直さないのは、**相手が違う**から
である（あちらは自分の射影先、こちらは顧客の DB）。

**主な決定**:

- **`rr:sqlQuery` を受け付けない**（決定4）。**パーサが無い。**
  `referenced_relations` は正規表現で、自身の docstring が「完全な SQL
  パーサではない」と書いている。任意の SQL に向けると**境界があるように
  見えて無い**状態を作る。本当の境界は DB ユーザの権限である
- **主語の IRI を名前空間のデータ接頭辞の下に閉じ込める**（決定5、不変条件5）。
  接頭辞は `base_iri` から導くので**新しい列を作らない**
- **自分の語彙だけ実在を検査する**（決定6）。外部語彙（`rdfs:label` 等）は
  検査しない。実在しない用語を通すと、**実データは流れているのに照会が
  0 件を返す**
- **マッピングは版に紐づけない**（決定12）。紐づけると**承認のたびに
  実データへの入口が止まる**。代わりに照合した版を記録し、`NULL` は
  「承認済み版が無かった」として残す
- **`rr:graph` / `rr:parentTriplesMap` / 空白ノードの主語 / 動的な述語を
  受け付けない**（決定6〜9）

**実機確認は `just test-vkg`（`containers/ontop/ontop-check.test.sh`）が行う。**
PostgreSQL を使い捨てで立て、**SPARQL の結合が SQL に書き換わって実データが
返ること**を確かめる。CI の `vkg` ジョブで毎回走る。

テストは Python が 1261 → **1343 件**（`test_r2rml.py` 31 /
`test_vkg_client.py` 12 / `test_vkg_api.py` 27 / `test_ontop_contract.py` 12）、
シェル側の検査が 6 項目。

**変異テストで 26 件の変異を当て、2 件が生き残った。** どちらも
テストの穴だった —
**「正本が読めなかった」を「用語は実在する」にしても落ちなかった**こと、
**退役した名前空間でマッピングを改訂できても落ちなかった**こと。
テストを 3 件足して両方を殺した。

**同梱したドライバは pgjdbc（BSD-2-Clause）と mssql-jdbc（MIT）だけ**で、
どちらも jar と POM の一次情報でライセンスを確認し、SHA-256 を Dockerfile に
固定した。

**確かめていないこと**:

- **デプロイ環境での動作は `P3-07`**
- **Entra トークン認証のソースで仮想グラフを立てられるか**（決定の帰結に
  「未検証」として記録した）。Ontop は起動時に資格情報を 1 度読む形で、
  トークンの期限切れに追従する仕組みが無い
- **SQL Server に対する動作。** ドライバは同梱したが、実機で確かめたのは
  PostgreSQL だけである
- **大きなテーブルに対する性能。** 題材は 5 行である

---

### `P3-02` 用語のベクトル検索（**完了。2026-09-13**）

設計は [ADR-0050](adr/0050-vector-search-in-postgres.md)（決定 11 件）。
**標題が「Azure AI Search 統合」から変わった。** ID は変えていない。

**当初の計画（[ADR-0008](adr/0008-independent-implementation.md) の対応表）は
AWS 版の OpenSearch Serverless に対して Azure AI Search を当てる前提だった。
実装の前にその前提を測り直し、覆した。**

| 測ったこと | 結果 |
|---|---|
| AI Search Basic の単価 | **月 $97 の固定費。スケールゼロが無い**（minimal の総額 $39〜49 の 2 倍以上） |
| **AI Search Free tier のマネージド ID による Entra 認証** | **非対応** — 使うと API キー運用に戻る |
| Free tier の容量 / 休止 | 50 MB・索引 3 つ。**使われないと削除されうる** |
| Serverless Developer | プレビュー |
| Azure PG 16 の `vector` / `pg_trgm` | **どちらもある**（0.8.2 / 1.6）。**拡張の有効化に課金は無い** |
| `pg_bigm` / `pgroonga` | **無い**（日本語の形態素解析が使えない） |
| pgvector の `hnsw` の次元の上限 | **2000**（2001 以上で `column cannot have more than 2000 dimensions`） |
| Japan East の `text-embedding-3-small` v1 | 利用可。`GlobalStandard` の割り当ては上限 4,000 / 使用 0 |
| Japan East の `text-embedding-3-large` | **GlobalStandard が既に 3,002/6,000 使用中** |

**ベクトル検索を正本の PostgreSQL（pgvector）に載せた。追加費用 $0 である。**
[ADR-0043 決定9](adr/0043-ontology-proposal.md) が「キーが存在しなければ、
キーが漏れることもない」として推論のローカル認証を無効にしたので、
**検索のためにキーを 1 本増やすのはその判断の逆**だという点も決め手になった。

**2 つの経路を持つ。片方では成立しないことを実測で確かめた。**

| 問い | `similarity`（既定 0.3） | `word_similarity` | 判定 |
|---|---|---|---|
| 「顧客ID」 | **0 件** | `customerId` に 1.000 | 表記は 3-gram で当たる |
| 「お客様」 | 0.000 | **0.000**（閾値 0 でも当たらない） | **ベクトルの経路でしか当たらない** |
| 「注文日」 | 0 件 | `orderedAt` に 0.750 | — |

**主な決定**:

- **`similarity` ではなく `word_similarity` を使う**（決定6）。閾値の既定は
  **0.6 — PostgreSQL 自身が `<%` に対して選んだ値**である（実測。
  `similarity_threshold` は 0.3、`strict_word_similarity_threshold` は 0.5）。
  **緩めない** — 0.3 にすると「顧客ID」で `Customer` まで当たり（0.400）、
  それは**概念の隣**であってベクトルの経路の担当である
- **演算子（`<%`）ではなく明示的な比較で絞る。** `<%` はセッション変数を
  見るので、**設定した閾値が効いているかを応答から確かめられない**
- **埋め込みは射影で、承認の経路から呼ばない**（決定4、不変条件1・3）。
  独立した口（`POST .../search/rebuild`、`maintainer`）にした。
  **名前空間の行を丸ごと入れ替える** — 縮めた版（不変条件8）を反映した
  ときに「検索に出るが版には無い用語」を作らない
- **`text-embedding-3-small`（1536 次元）に固定する**（決定5）。3-large は
  3072 次元で `hnsw` の上限を超え、`halfvec` の式索引が必要になる
- **「ベクトルが使えない」を「該当なし」にしない**（決定8）。3-gram だけで
  結果を返し、`vector_available` / `vector_note` / `embedded_term_count` /
  `conclusive` を必ず添える。**モデルが落ちても検索は失敗させない**
- **廃止済みの用語も返す**（決定9、ADR-0017 決定3 と同じ向き）
- **MCP に `search_context` を出す。作り直しは出さない**（決定11）。
  MCP は読み取り専用で、**費用が発生する行為をエージェントに開けない**

**実装で踏んだ罠（CLAUDE.md に追記した）**:

- **SQLAlchemy の `text()` で `%` を二重にしてはいけない。** asyncpg の
  プレースホルダは `$1` 形式なのでエスケープされず、`%%` と書くと
  `operator does not exist: text %% text` で落ちる
- **`Base.metadata.create_all` は `__table_args__` に書いた索引しか作らない。**
  マイグレーションの生の `CREATE INDEX` だけでは、**テストの DB（create_all）
  と本番の DB（alembic）で索引が違う**状態になる。索引の存在を確かめる
  テストが落ちて気づいた。ORM 側に `postgresql_using` / `postgresql_ops` で
  宣言して揃えた
- **`SHOW pg_trgm.*` は同じセッションで pg_trgm の関数を呼んでおかないと
  `unrecognized configuration parameter` になる**
- **`EmbeddingClient` の `__aenter__` / `__aexit__` が何もしない見せかけ
  だった。** `async with` を読んだ側は閉じたと思うが、実体は呼び出しごとに
  `httpx.AsyncClient` を作り捨てていた。`VirtualGraphClient` と同じ形
  （1 本持って `aclose` で閉じる）に直した — **作り直しは 64 件ずつ何十回も
  呼ぶので、毎回 TLS を握り直すのは実害である**

**測っていないこと（`P3-10` に分けた）**:

- **索引が planner に選ばれるか。** 212 行では `hnsw` も `gin` も選ばれず
  Seq Scan になる（実測）。**索引が「ある」ことは固定したが、「使われる」
  ことは固定していない**
- **実モデルでの検証。** 埋め込みの生成には Azure OpenAI のデプロイが必要で、
  デプロイ窓の対象である
- **hnsw の作り直しの所要時間**と、**B1ms を検索と正本で共有する影響**

---

### `P3-05` 定義と実データの乖離検出（**完了。2026-09-13**）

設計は [ADR-0047](adr/0047-definition-data-divergence.md)（決定 10 件）。
**`P3-01` が終わって初めて可能になった項目である。**

**何を見つけるものか。** 承認したオントロジーは「こういう形のデータがある」
という主張である。**その主張が実データと食い違っても、今までは誰も
気づかなかった** — SHACL 検証（`P2A-05`）が見るのは投入された TTL 自身で、
スキーマだけの TTL には対象ノードが無いので「適合」を返す。

**pyshacl を実データに当てない**（決定1）。当てるにはデータをメモリに載せる
必要があり、それは [ADR-0002](adr/0002-triple-store-as-rebuildable-projection.md)
と [ADR-0046](adr/0046-virtual-knowledge-graph.md) が守っているもの
（実データを実体化しない）を**検査のために壊す**ことになる。

代わりに **`sh:NodeShape` から SPARQL の探りを組み立てて仮想グラフに問う**。
返るのは `ASK` の真偽と `COUNT` の 1 行だけで、**実データは 1 行も
こちらに来ない**。

**いちばん重要な決定は「0 件を 4 状態に分ける」である**（決定2）。

| 何が起きたか | 状態 | 意味 |
|---|---|---|
| 実データが 1 件以上あった | `matched` | — |
| マッピングはあるのに 0 件 | `empty` | **これが乖離** |
| マッピングがそのクラスを作っていない | `unmapped` | **乖離ではない。** 入口が無い |
| 照会できなかった | `unknown` | **何も言えない** |

**3 つを 1 つの `0` に潰すと、マッピングの書き忘れも Ontop の停止も
「実データが無い」として報告される。** 運用者が取るべき対処（マッピングを
書く / Ontop を直す / 定義を狭める）がまったく違うのに、見分けがつかない。

**実装の途中で推測が 1 つ外れた。**

| 書き方 | Ontop 5.3.0 |
|---|---|
| `FILTER NOT EXISTS { ?s p ?v }` | **拒否される**（`OntopUnsupportedKGQueryException` で 500） |
| `OPTIONAL { ?s p ?v } FILTER(!BOUND(?v))` | **動く** |
| `MINUS { ?s p ?v }` | **動く** |

最初は `NOT EXISTS` で書いていて、**Python 側のテストは全部通っていた**
（探りの文字列を固定するだけなので）。**実物に当てて初めて分かった。**
`NOT EXISTS` のほうが素直に読めるので「読みやすくする」変更で戻されうる —
だから **Python のテストで `"NOT EXISTS" not in query` を固定し、シェルの
検査で実物が 500 を返すことも固定した**（後者が本体。Ontop が対応したら
そのテストが落ちて前提が変わったと分かる）。

**ほかの決定**:

- **測れないときは空の報告を返さない**（決定6）。承認済み版が無い・
  マッピングが無い・正本が読めないは 404、エンドポイント未設定は 503、
  退役済みは 409。**形が 1 つも無いときだけ 200 + `no_shapes`** —
  形が無いのは異常ではないが、「乖離が無い」とは区別する
- **探りの本数に上限を置き、超えた分を `unknown` として報告に入れる**
  （決定5）。欠落させると**「載っていないものは問題なし」と読まれる**
- **クラスに実データが無ければプロパティの探りを投げない**（決定5）。
  無駄な顧客 DB へのクエリを打たない。**投げなかった分は `issued_probes`
  から引く**
- **乖離を承認のゲートにしない**（決定10）。乖離は「定義が悪い」とは
  限らない（実データがまだ無い新しいクラスは正当な `empty`）。加えて
  **不変条件15 に触る** — 承認の可否を顧客 DB の可用性に依存させない
- **定期実行は入れなかった**（決定9、`P3-09`）。`scan_job` と同じ判断
  （既定で動かない）が必要で、**通知の宛先も決まっていない**

**変異テストで 22 件の変異を当て、全件殺した。**

Python のテストが 1343 → **1395 件**（`test_divergence.py` 38 /
`test_divergence_service.py` 14）。シェル側の検査は 6 → **7 項目**。

**確かめていないこと**:

- **大きなテーブルに対する探りのコスト。** `ASK` は 1 行で止まるが、
  `COUNT` は全件を走る。**インデックスの無い列で重くなるはずだが、
  測っていない**（題材は 5 行である）
- **`sh:path` がプロパティパスの形**（`sh:inversePath` 等）は必須プロパティ
  として拾わない
- **SHACL の制約のほとんどを見ていない**（`sh:pattern` / `sh:datatype` /
  `sh:maxCount` / `sh:class`）。**「乖離なし」は「SHACL に適合」ではない**

---

### `P3-09` 乖離の定期実行と通知

- **状態**: 未着手
- **優先**: 低
- **内容**: `P3-05` の乖離の測定を定期的に走らせ、結果を運用者に届ける
- **なぜ `P3-05` でやらなかったか**: 2 つ決まっていないことがある。
  - **既定で動かすかどうか。** `scan_job`（[ADR-0042](adr/0042-scan-job.md)
    決定1）は Manual トリガを既定にした。**探りは顧客 DB へのクエリなので、
    同じ判断が必要である**
  - **通知の宛先。** 誰に届けるのかが決まっていない。名前空間の `owner`？
    `term_owners`？ **宛先を決めずに定期実行だけ足すと、
    「動いているのに誰も見ていない」状態を作る**
- **出典**: `P3-05` の設計（ADR-0047 決定9）で意図的に範囲外にした

---

### `P3-08` 仮想グラフの照会をアクセスログに残す（**完了。2026-09-13**）

設計は [ADR-0048](adr/0048-vkg-access-log.md)（決定 7 件）。
**[ADR-0046](adr/0046-virtual-knowledge-graph.md) 決定13 を撤回した**
（あちらに補記1 を書いた）。

**この経路が返すのは顧客の実データである。** この製品でいちばん機密性の
高い経路が、監査証跡に残っていなかった。

ADR-0046 決定13 は理由を **`access_events` の形が合わないこと**（版の概念が
無い）としていた。**形が合わないことは記録しない理由にならない** — 形を
直せばよかった。

**列を 2 つ足した。既存の行の意味は変えていない**（決定1）。

| `vkg_source` | 何の照会か |
|---|---|
| `NULL` | **オントロジーへの照会**。**これは既存の全行と同じ意味である** |
| 非 `NULL` | そのソースの仮想グラフへの照会 |

**列を足すときに既存の行の読み方が変わってはいけない。** 変わると
**過去の記録が信用できなくなる**（「この行は新しい意味か古い意味か」を
後から判定できない）。

**この列があるから `default_graph_version` の `NULL` が曖昧でなくなった**
（決定2）。`NULL` かつ `vkg_source` が `NULL` なら「承認済み版が無かった」、
`vkg_source` が非 `NULL` なら「版の概念が無い」である。
`vkg_mapping_revision` が版の代わりになる（「どの定義の入口を通したか」）。

**主な決定**:

- **`term_access` は更新しない**（決定3）。あの表は**用語数で上限される**
  ことが設計の一部で、インスタンスの IRI を入れると
  **エージェントの稼働に比例して行が増える**。しかも `returned_terms` は
  前方一致なので、**`base_iri` がスラッシュ区切りならデータ IRI が用語として
  数えられる**。**`build_vkg_access_record` は `terms` 引数を持たない** —
  コメントで禁じるのではなく、渡せないようにした
- **絞り込みは 2 つの別の引数**（決定4）。`vkg_source=<名前>` と
  `ontology_only=true`。**`vkg_source=None` を「オントロジーだけ」と
  解釈すると、絞り込まない既定と区別できない**
- **切り詰める前の行数を記録する**（決定5、ADR-0025 決定6 と同じ）。
  `CONSTRUCT` はトリプル数を記録する — **ADR-0046 決定14 は上限を当てないと
  決めたが、数えないとは決めていない**（補記2 を書いた）
- **記録に失敗しても照会は失敗させない**（決定6）。ただし警告は残す
- **仮想グラフのクライアントを依存として注入した**（決定7）。
  **理由はテスト可能性である** — ハンドラの中で作ると**アクセスログを
  記録する経路を差し替えられない**

**変異テストで 13 件の変異を当て、全件殺した。**

テストは 1395 → **1403 件**。

**確かめていないこと**:

- **記録の量。** エージェントが仮想グラフを高頻度に叩くとイベントが増える。
  保持ポリシー（`P2B-02`）の既定値がその量に見合うかは測っていない

**受け入れたコスト**: **クエリ本文が残る。** 既存の行と同じ扱い（2,000 文字で
切り詰め + 全文のハッシュ）だが、**仮想グラフのクエリには顧客データの値が
入りうる**（`FILTER(?name = "田中 太郎")` のような形）。新しい問題では
ないが、**仮想グラフでは値が実データになるので影響は大きい**。保持ポリシーと
「`owner` だけが読める」で扱う。

---

### `P3-07` Ontop を Container Apps へ載せる

- **状態**: 未着手（**要デプロイ窓**）
- **優先**: 高
- **内容**: `containers/ontop` のイメージを ACA の内部 ingress に載せ、
  マッピングを API から取って起動する経路（init コンテナ）を作る
- **設計で決める必要があること**:
  - **Ontop の 1 インスタンスは 1 つの DB しか見ない**（`--db-url` が 1 つ）。
    ソースが増えるとコンテナが増える。「1 ソース = 1 Container App」を
    どう表現するかを決める必要がある
  - **Entra トークン認証のソースを扱えるか。** Ontop は起動時に資格情報を
    1 度読む形で、期限切れに追従する仕組みが無い。`ONTOP_DB_PASSWORD_FILE`
    を読み直すかは**確かめていない** — 読み直したとしても、プール内の
    既存接続は古い資格情報で作られたままである
  - `VKG_ENDPOINT_TEMPLATE` に何を入れるか（内部 ingress の FQDN）
- **なぜ今やらないか**: デプロイ窓が必要（`azd up` 約 15 分 +
  `azd down --purge` 約 27 分）。**ローカルで確かめられることは
  `P3-01` で全部確かめた**
- **出典**: `P3-01` の設計（ADR-0046）で意図的に範囲外にした

#### 2026-09-13 に測ったこと（着手前の調査。**実装はまだ無い**）

`P3-02` の作業中に、**設計を決めるために足りていなかった事実**を実測した。

| 測ったこと | 結果 |
|---|---|
| `ontop/ontop:5.3.0` の基盤 | **Ubuntu 22.04.5 LTS**。`apt-get` がある |
| HTTP クライアント | **`wget` はある**（`curl` は無い）。`nc` / `perl` もある |
| CA 証書 | **無い**（`P3-01` の実測どおり）。**ただし基盤が Ubuntu なので `apt-get install ca-certificates` で足せる** — ADR-0046 は「イメージの中から TLS を検証できない」という事実を記録しただけで、足せないとは書いていない。**足すという選択肢が検討されていなかった** |
| Java | **JRE 11**（Temurin 11.0.26）。`javac` / `jshell` は無い（`jrunscript` はある） |
| 実行ユーザ | `ontop`（uid 999） |
| API がソースの接続先を返すか | **返す**。`ScanSource` が host / port / database / username / auth_mode / **`vault_secret_name`（名前だけ）** を持つ。**パスワードは返さない**（ADR-0041 決定4） |

**これで設計の骨は決まる。**

1. **マッピングと接続先は起動時に Core API から取る。** `GET .../vkg-mapping.ttl`
   （`P3-01` でこの口を作った理由がここで効く）と `GET .../scan-sources/{name}`。
   **内部 ingress は http なので TLS は要らない**。トークンは IMDS（http）から取る
2. **パスワードだけが Key Vault にある。** 2 案:
   (a) Container Apps の `secrets` に `keyVaultUrl` で解決させる（`fuseki.bicep` の
   `fuseki-admin-password` と同じ形。**秘密名を provision 時に知る必要がある**）
   (b) 起動スクリプトが Key Vault の REST を叩く（**CA 証書を足す必要がある**）。
   **(b) を採る見込み** — (a) は「顧客 DB の在り処」を PostgreSQL と Bicep の
   2 か所に持つことになり、**食い違いうる**。(b) なら正本は PostgreSQL のままである
3. **`auth_mode: entra` のソースは扱えない。** Ontop は資格情報を起動時に 1 度
   読むだけで、期限切れに追従しない。**起動を拒否して理由を言う**のが正しい
   （起動して後のクエリで失敗すると、「実データが無い」と見分けがつかない）
4. **init コンテナは使わない。** `fuseki.bicep` が使っていない理由と同じ —
   **azd deploy はメインコンテナのイメージしか差し替えない**ので、init の
   タグが `azd up` 一回では揃わない
5. **Ontop は状態を持たないのでレプリカ 0 にできる。** Fuseki を 1 に固定して
   いるのは射影の書き込み経路のためで、Ontop は純粋なクエリ変換器である。
   **`minReplicas: 0` なら待機中は $0**（初回クエリが遅くなる代償）。
   「minimal で評価できる」を掲げているので既定は 0 が妥当

**未解決のまま残る論点**（ここが `P3-07` の本体である）:

- **azd は 1 サービス = 1 コンテナアプリである。** Bicep のループで
  インスタンスを増やせても、**`azd-service-name` は 1 つのアプリしか指せない**
  ため、動的な集合にイメージを配れない。**「1 つだけ deploy する」か
  「イメージの配布経路を azd の外に出す」かの判断が要る**
- Ontop の MI に**名前空間のロール（`data-analyst`）を付与する運用手順**が
  必要になる（不変条件11 のとおり既定は拒否なので、付与しないと読めない）。
  `azd up` だけで完結しないことを受け入れるか、postdeploy で付与するか

---

### `P3-12` 識別子の並び順が照合順序に依存していた（**完了。2026-09-13**）

- **状態**: **完了**（`P3-02` と同じコミット）
- **優先**: 高
- **出典**: `P3-02` でローカルの PostgreSQL のイメージを
  `postgres:16-alpine` から `pgvector/pgvector:pg16` へ替えたときに、
  **触っていない `test_term_owners.py` の並び順のテストが落ちた**

**イメージの差し替えが壊したのではない。既にあった食い違いを見えるように
しただけである。**

| どこ | `lc_collate` |
|---|---|
| かつてのローカル/CI（`postgres:16-alpine`、musl） | **`C`**（バイト順） |
| いまのローカル/CI（`pgvector/pgvector:pg16`、Debian） | `en_US.utf8` |
| **Azure Database for PostgreSQL Flexible Server** | **`en_US.utf8`**（読み取り専用。他の値を選べない。Microsoft Learn の「Preset Options」で確認） |
| `infra/modules/postgres.bicep` の宣言 | `en_US.utf8` |

**つまりデプロイ環境はずっと `en_US.utf8` で、ローカルと CI だけが `C`
だった。** 落ちたテストは**本番では成り立たない順序を主張していた** —
`GET /namespaces/{ns}/term-owners` は Azure 上では別の順序で返っていた。

**実測した差**（`en_US.utf8` は第一水準で句読点を無視する）:

```
en_US: https://e.example/#Customer , https://e.example/#Product , http://www.w3.org/…#Concept
C    : http://www.w3.org/…#Concept , https://e.example/#Customer , https://e.example/#Product
```

**IRI だけの問題ではない。** 名前空間名は `[a-z0-9-]` なので該当する。

```
en_US: aa , a-b , ab , a-c
C    : a-b , a-c , aa , ab
```

**直した内容**: `ontology_core.db.by_identifier()` を足し、**識別子の列を
並べるときに `COLLATE "C"` を指定する**ようにした（用語 IRI・名前空間名・
プリンシパル ID・マッピングの両端・ソース名・スキーマ名/表名）。

- **列の照合順序は変えない。** 変えると既存のデプロイをマイグレーションで
  触る必要があり、索引も作り直しになる。**並べ替えは読み取りの都合**なので、
  読むときに指定するほうが影響が小さい
- **人間が読むテキスト（ラベル・説明）には当てない。** バイト順に並べると
  **日本語の並びが壊れる**。当てていないことを
  `test_identifier_ordering.py` が機械的に検査する
- **`C` に寄せた理由**: 識別子は言語ではなく、**クライアントが自分で
  並べ替えた結果（Python の `sorted()`、JavaScript の `Array.sort()`。
  どちらもコードポイント順）と一致してほしい**

**イメージは戻さない。** `en_US.utf8` は Azure と同じであり、**ローカルが
本番と違う照合順序で通っていたことがこの見落としの原因**である。
`test_identifier_ordering.py` は**照合順序そのものを先に固定している** —
`C` に戻ると下のテストが「実装が壊れていても通る」状態になるためである。

---

### `P3-13` Cognitive Services の作成が異常アクティビティ検知で拒否される

- **状態**: 未着手（**外部要因。コードでは直せない**）
- **優先**: 高（**デプロイ窓が成立しない**）
- **出典**: 2026-09-13 のデプロイ窓（`P3-02` の実機検証のために開けた）

`azd up` が `provision` で失敗した（azd 自身の終了コード 1）。

```
InvalidTemplateDeployment: The template deployment 'model' is not valid ...
  'Microsoft.CognitiveServices/accounts (2024-10-01)' reported preflight
  validation errors.
715-123420: Our system has detected this request as unusual activity for
  your account. If you are confident this is in error, please contact support.
```

**テンプレートの誤りではない。** `preflight validation` の中身は Azure 側の
**異常アクティビティ検知**である。このサブスクリプションでは同日に
Cognitive Services アカウントの作成と削除を繰り返していた（`P2A-02` /
`P2A-09` / `P2A-19` の検証）。

**何が検証できなかったか**（**「検証した」と書いてはいけない**）:

| 検証したかったこと | 結果 |
|---|---|
| `P3-02` の実モデルでの埋め込みの生成と検索 | **未検証**（モデルのアカウントが作れない） |
| `azure.extensions` が動的な設定か静的か | **未検証** |
| `P2A-21` デプロイ済みオリジンでの Web のサインイン | **未検証**（Static Web Apps は作られたが API が無い） |

**作られてしまったリソース**（10 件。`azd down --purge` で全部消した）:
Static Web Apps / マネージド ID / Log Analytics / ストレージ / ACR /
Key Vault / Application Insights / **PostgreSQL Flexible Server** /
Container Apps 環境 / Fuseki のコンテナアプリ。

**片付けは確認済み**（終了コードだけを見ていない。CLAUDE.md の手順）:

```
az group exists -g rg-oaa-p302          → false
az keyvault list-deleted                → kv-<suffix> は無い
az cognitiveservices account list-deleted → 空
az resource list（接尾辞で検索）        → 空
```

`azd down --purge` は **25 分 52 秒**で `SUCCESS`（中断していない）。

**もう 1 つ出たエラー**:

```
AadAuthOperationCannotBePerformedWhenServerIsNotAccessible:
  Server 'psql-<suffix>' is not in an accessible state to perform a
  Microsoft Entra authentication principal operation.
```

**これが独立した不具合かは確かめていない。** `model` の失敗と同時に出たので、
デプロイ全体が中断された副作用である可能性が高い。**「PostgreSQL の Entra
管理者登録に競合がある」と結論してはいけない** — 同じ構成は
`P2A-09`（同日）で成功している。

- **次に何をすべきか**:
  - **時間をおいて再試行する。** この種の検知は一定期間で解除されるのが通例
    だが、**解除の条件も期間も公開されていない**（推測で書かない）
  - 解除されない場合は Azure サポートへの照会が必要（エラーの本文が
    `please contact support` と言っている）
  - **回避策を先に作らない。** 「モデルを別サブスクリプションに置く」
    「`modelLocation` を変える」は検知の対象が何かを確かめずに当てる対処で、
    **効いたかどうかも分からない**
- **この窓で分かった良いこと**: `azd up` は**失敗しても課金の大部分は
  避けられる**。provision が途中で止まったので、常時課金する Fuseki と
  PostgreSQL が動いていた時間は約 14 分だった

---

### `P3-10` 用語検索の規模と索引の実測

- **状態**: 未着手
- **優先**: 低
- **内容**: 用語数を増やしたときに `hnsw` と `gin` が planner に選ばれるか、
  作り直しの所要時間、B1ms を検索と正本で共有する影響を測る
- **なぜ必要か**: **`P3-02` は「索引がある」ことしか固定していない。**
  212 行では planner がどちらの索引も選ばず Seq Scan になる（実測）。
  行数が少ないからだが、**「索引が効いている」ことは確かめていない**。
  「測れなかった」を「問題なし」と書かないために記録する
- **測る対象**: 1 名前空間あたり 1,000 / 10,000 / 50,000 用語での
  ①検索の応答時間 ②`EXPLAIN ANALYZE` の索引の選択 ③作り直しの所要時間
  ④作り直し中の正本への書き込みの遅延
- **出典**: `P3-02` の実装（ADR-0050「失ったもの / 引き受けたリスク」）

---

### `P3-11` 埋め込みの作り直し漏れを検出する

- **状態**: 未着手
- **優先**: 中
- **内容**: 承認済み版と埋め込みの `built_from_version` が食い違っている
  名前空間を見つけて報告する。健全性指標か `reconcile` の報告に載せる
- **なぜ必要か**: **`P3-02` は明示的な作り直しの口しか持たない**
  （ADR-0050 決定4。承認の中で呼ぶと**埋め込みモデルの停止が承認を止める**）。
  つまり**版を承認して作り直しを忘れると、検索が古い版の用語を返し続ける**。
  `vector_available` は真のままなので、**「使えている」ように見える**のが
  この抜けの悪いところである
- **設計で決める必要があること**:
  - 報告の置き場所（`GET /namespaces/{ns}/health` の指標か、
    `POST /admin/reconcile` の報告か）。**射影の乖離を扱っているのは
    後者**（[ADR-0013](adr/0013-reconcile-repairs-observed-divergence.md)）
  - **自動で作り直すか。** 直すと費用が発生するので、**既定では報告だけ**が
    妥当と見ている（`reconcile` が Fuseki を直すのとは性質が違う）
- **出典**: `P3-02` の設計（ADR-0050 決定4 の却下した案）

---

## Phase 4

| ID | 内容 | 優先 | 状態 |
|---|---|---|---|
| `P4-01` | production プロファイル（VNet / Private Endpoint / AKS 昇格ガイド） | 高 | 未着手 |
| `P4-02` | 可観測性・負荷試験 | 高 | 未着手 |
| `P4-03` | ライセンス自動スキャンの CI 化 | 中 | **完了**（2026-09-13） |
| `P4-04` | GitHub Actions の依存更新（Node.js 20 対象のアクション） | 低 | **完了**（2026-09-13） |
| `P4-05` | 表示名の最終決定（商標の論点） | 中 | **完了**（2026-09-13、ADR-0051） |
| `P4-06` | `docs/superpowers/` を公開範囲に含めるかの決定 | 低 | **完了**（2026-09-13。**公開しない**） |
| `P4-07` | awesome-azd 申請 | 低 | 未着手 |
| `P4-08` | v0.1.0 リリース | 低 | 未着手 |
| `P4-09` | 公開文書の表現をリリース前にもう一度見直す | 低 | 未着手 |
| `P4-43` | 手元の SPARQL 評価から外部へ通信しないようにする | 高 | **完了**（2026-12-27、ADR-0005 / ADR-0022 の補記） |
| `P4-44` | 使用済みの版番号で publish しても、公開済みの TTL を書き換えない | 高 | **完了**（2026-12-27、ADR-0006 / ADR-0024 の補記） |

`P4-03` の補足（**完了。2026-09-13**）: 設計は
[ADR-0049](adr/0049-license-scanning-in-ci.md)（決定 6 件）。

`docs/third-party-licenses.md` が「**新しいコピーレフト依存が別の名前で
入ってきた場合は捕まえられません**」と書いていた穴を埋めた。
`scripts/check-licenses.py` が **Python 83 件 + Node 205 件 = 288 件**を
許諾リストと突き合わせる（`just check-licenses`、CI の `python` ジョブ）。

**いちばん重要な決定は「判定できなかったものを通さない」である**（決定1）。
実測でライセンスの綴りは揺れていた（同じ Apache-2.0 が 4 通り。
**`pyshacl` は `License` 欄に全文 11,491 文字**）。綴りを寄せる表に無いものは
`unknown` として**検査を落とす** — 「知らない綴りだから通す」を 1 度でも
許すと、**この検査は「緑なのに何も検証していない」状態になる**。

**その性質が実装中に効いた。** `Mozilla Public License 2.0 (MPL 2.0)` が
`unknown` になり、**それで自分のバグに気づいた**（`strip("()")` が末尾の
`)` だけを落として別名の照合を外していた）。回帰テストを置いた。

**ほかの決定**:

- **許諾リストを広げるのは人の判断**（決定2）。スクリプトが学習しては
  いけない。広げたら理由を `docs/third-party-licenses.md` に書く
- **SPDX の複合式を意味どおりに評価する**（決定3）。`OR` はどちらか一方、
  `AND` は両方。**`OR` と `AND` を混ぜた式は人に回す**（優先順位の解釈が
  要るので推測で通さない）
- **`License` 欄の全文を読まず分類子へ回す**（決定4）。全文から識別子を
  当てるのは推測になる
- **検査を実行できなかったことと検査の結果を分ける**（決定5）。`pnpm` が
  無いときは**終了コード 2**。`0` を返すと「ライセンスは全部確認済み」として
  CI が緑になる
- **Java 側とコンテナの基盤イメージは範囲外。範囲外を明記する**（決定6）。
  「CI が通ったから全部確認済み」と読まれないため

**実データでガードが発火することを手で確かめた**（`MIT` を許諾リストから
外すと 42 件・終了コード 1、戻すと 0）。テストは 1403 → **1441 件**。

**P4-16 で確認したこと（2026-10-11）**: `apps/web` から実 pnpm CLI
（9.15.9 / 10.28.0）を実行し、2つ目の `apps/worker` にだけ置いた依存が
`pnpm licenses list` の結果に含まれることを隔離 workspace で確かめた。
MIT は終了コード 0、GPL-3.0 と未知の表記は 1 となるケースを
`packages/core/tests/test_license_check.py` で固定した。検査の非ゼロ終了時に
JSON が返っていても成功扱いせず、終了コード 2 とする回帰テストと修正も加えた。
Python job の paths-filter も `apps/*/package.json`、`pnpm-workspace.yaml`、
`pnpm-lock.yaml` を監視し、2つ目の package の追加・workspace 構成・依存変更で
ライセンス検査を起動する。実 pnpm テストに必要な Node/pnpm を pytest より先に
準備する。契約は `packages/core/tests/test_ci_paths_filter.py` で確認する。

### `P4-09` 公開文書の表現をリリース前にもう一度見直す

- **状態**: 未着手
- **優先**: 低
- **内容**: `P4-05` で置いた機械的な検査（`test_branding.py`）が見ていない
  ものを、v0.1.0 の前に人が読む
- **検査していないこと**（ADR-0051 決定1 の条件のうち）:
  - **「平文で書く」。** ロゴ画像や装飾フォントを入れたかは拡張子では
    判定できない。**判定できないものを「検査した」と書けない**ので、
    機械化していない
  - **`docs/*.html`（`introduction.html` など）。** 検査の対象は
    README / CONTRIBUTING / SECURITY / CODE_OF_CONDUCT / NOTICE だけである
  - **画面の文字列（`apps/web`）。** 表示名が UI に出るかを見ていない
- **出典**: `P4-05` の実装（ADR-0051「帰結」）

---

### `P4-07` の補足: Action の SHA 固定（`P4-18` で対応）

`P4-04` で 7 つのアクションを最新メジャーへ上げたが、**SHA では固定して
いない**。タグは動かせるので、供給網の観点では弱い。

**awesome-azd の申請（`P4-07`）と v0.1.0（`P4-08`）の前に決める。**
固定すると更新のたびに SHA を引き直す手間が増えるので、Dependabot の
設定と合わせて判断する（現時点で Dependabot は設定していない）。

この判断と実装は `P4-18` / [Issue #48](https://github.com/nomhiro/ontology-accelerator-for-azure/issues/48)
で行った。2026-10-11 に `.github/workflows/` の外部 Action を upstream のタグと
照合した commit SHA へ固定し、GitHub Actions のみを週次で更新する Dependabot 設定を
追加した。人手レビューと自動マージなしの方針、pnpm 9 / lockfile の範囲は
[ADR-0054](adr/0054-github-actions-sha-pinning.md) に記録した。

---

### `P4-04` GitHub Actions の依存更新（**完了。2026-09-13**）

**7 つすべてが Node.js 20 を対象にしていた。** CI のログが毎回
「Node.js 20 is deprecated. The following actions target Node.js 20 but are
being forced to run on Node.js 24」と警告していた（実測。2026-09-13 の run）。
**強制的に 24 で動かされていたので壊れてはいなかったが、警告が常に出る状態は
「新しい警告に気づけない」状態である。**

| アクション | 前 | 後 | 破壊的変更の確認 |
|---|---|---|---|
| `actions/checkout` | v4 | **v7** | v7 の「fork PR の checkout を止める」は `pull_request_target` / `workflow_run` 限定。このワークフローは使っていない |
| `actions/setup-node` | v4 | **v7** | v5 で `packageManager` による自動キャッシュが入り v6 で **npm 限定**になった。ここは `cache: pnpm` を明示しているので影響しない |
| `astral-sh/setup-uv` | v5 | **v10.1.0** | v6 で `pyproject-file` / `uv-file` が削除されたが**どちらも使っていない**。v10 の「`enable-cache: auto` ならキャッシュを切る」は `auto` のときだけで、ここは `true` を明示。**このアクションだけ浮動メジャータグが無い**(下記) |
| `docker/build-push-action` | v6 | **v7** | v7 で `DOCKER_BUILD_NO_SUMMARY` 等の env が削除されたが**使っていない**。入力は変わっていない |
| `docker/setup-buildx-action` | v3 | **v4** | Node 24 化のみ |
| `dorny/paths-filter` | v3 | **v4** | Node 24 化のみ |
| `pnpm/action-setup` | v4 | **v6** | v6 は pnpm 11 への対応。**`version: 9` は変えない** — `pnpm-lock.yaml` が `lockfileVersion: '9.0'` なので、上げると `--frozen-lockfile` が落ちる |

**各メジャーのリリースノートを読んでから上げた。** 「最新にする」だけの
更新だと、入力が消えたときに**CI が落ちて初めて気づく**。確認した内容は
`ci.yml` の先頭にも表で残した（次に上げる人が同じ調査を繰り返さないため）。

**1 度落とした。** `astral-sh/setup-uv@v10` と書いたところ
`Unable to resolve action ... unable to find version` で**全ジョブが
1〜3 秒で落ちた**。実測で**このアクションは `v1`〜`v7` しか浮動メジャータグを
持たず**、最新リリースが `v10.1.0` でも `v10` は存在しない（ブランチにも無い）。
正確なタグ `@v10.1.0` に固定した。**「最新リリースがあるなら浮動タグもある」は
成り立たない** — CLAUDE.md に罠として追記した。

**SHA では固定していない。** タグ固定のままなのは意図した状態ではなく、
供給網の固定は `P4-07` の範囲で扱う（下記に追記した）。その後の決定・実装は
`P4-18` / [ADR-0054](adr/0054-github-actions-sha-pinning.md) に記録した。

---

### `P4-05` 表示名の最終決定（**完了。2026-09-13**）

設計は [ADR-0051](adr/0051-display-name.md)（決定 4 件）。
**表示名は `Ontology Accelerator for Azure` で確定した。**

[ADR-0008](adr/0008-independent-implementation.md) は「OSS 名の先頭に
"Azure" を置くのは Microsoft の商標ガイドライン上グレー」として判断を
先送りしていた。**一次情報を読んだら、先送りする理由が無かった。**

Microsoft は「自分のアプリ名に Microsoft の製品名を入れてよいか」に
明文で答えている（[Trademark and copyright protection](https://learn.microsoft.com/windows/apps/publish/partner-center/trademark-and-copyright-protection) の Q2）。

> The name of your app **should not begin with** the Microsoft product or
> service name at issue. For example, "Xbox Points Calculator" should not be
> used as an app name. **"Bob's Points Calculator for Xbox" is a better name.**
>
> "works with," "for," "designed for," and "optimized for" are all
> **acceptable** terms. "certified," "official," "authentic," and "licensed"
> **must not be used** absent a formal trademark license agreement.

**グレーなのは先頭に置く形であって、`... for Azure` は Microsoft 自身が
推奨している型である。** 現行の表示名は 4 条件すべてに適合していた。

**先送りしていたのは調査であって、判断そのものは難しくなかった** —
これは他の「未決」項目にも当てはまりうる。

**機械的な検査を置いた**（`packages/core/tests/test_branding.py`、7 件）。
表示名が商標で始まらないこと、README / devcontainer / `azure.yaml` の
名前が食い違わないこと、禁止語が公開文書に現れないこと、非提携の明記が
README と NOTICE の両方にあることを固定する。**「Microsoft 公式」を
README に注入すると落ちることを実測で確かめた。**

**検査はコードスパンの中を見ない。** README は禁止語を挙げて説明して
いるので、素朴に検索すると**検査が自分の説明文に反応して落ちる**
（実際に落ちた。このリポジトリで 3 度目の形である）。

**「平文で書く」は検査していない。** ロゴ画像を入れたかは拡張子では
判定できず、**判定できないものを「検査した」と書けない**。

---

### `P4-06` `docs/superpowers/` を公開範囲に含めるかの決定（**完了。2026-09-13**）

**含めない。** `docs/superpowers/plans/2026-08-28-phase1-core.md`（2,512 行）を
追跡から外し、`.gitignore` に `docs/superpowers/` を足した。
**ファイルはローカルに残り、履歴にも残っている**（`git log -- docs/superpowers/`）。

**そもそも同種の成果物は既に除外されていた。** `.superpowers/sdd/.gitignore`
が `*` で内部の作業記録を全部落としている。`docs/superpowers/` は、計画を
書いたスキルの既定の出力先がそこだったために**1 つだけ取り残されていた**。
つまり新しい判断ではなく、**既にある判断の抜けを埋めた**。

**公開を止めた理由は 3 つ。**

1. **読み手がエージェントである。** 冒頭が
   `REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development` で
   始まる。`docs/` の読み手は製品の利用者であり、**持っていない道具への
   指示**が混ざる
2. **Phase 1 で凍結されており、現行の決定と矛盾する。** いちばん悪いのは
   `"psycopg[binary]>=3.2"` と `postgresql+psycopg://` を指示している点で、
   **psycopg3 は LGPL-3.0 のため採用しないと決めてある**
   （`docs/third-party-licenses.md`）。**公開した文書が自分の方針違反を
   指示している**状態だった。帰属行も古い（`Claude Fable 5`）
3. **正本は他にある。** 決定は ADR、残っている作業は `docs/backlog.md`。
   凍結された計画はどちらでもなく、**維持されない第 3 の記述**になる

**削除ではなく追跡の解除にした理由**: 履歴は残したい（Phase 1 をどう
組み立てたかの記録には価値がある）が、**`docs/` に置いたままにすると
「維持されている文書」として読まれる**。

**副産物**: `docs/backlog.md` が `.superpowers/sdd/.../brief.md` という
**リポジトリに含まれないパスを参照していた**のを直した（読み手が辿れない
リンクだった）。

---

## 意図的に見送っているもの

「やらないと決めた」ことの記録。同じ提案が再浮上したときの判断材料になる。

| 内容 | 理由 |
|---|---|
| AI に矛盾の判断を委ねる | 論理的矛盾は決定可能で推論器の仕事。業務的妥当性は説明責任の問題で AI は責任を負えない（[ADR-0009](adr/0009-ontology-operations.md)） |
| 品質スコアでリリースをゲートする | 点数が行動に結びつかない。想定質問テストと SHACL という落ちた理由が自明な形を採る |
| 全社で単一のオントロジーを作る | 合意形成コストが規模の二乗で増える。名前空間で分離しマッピングで繋ぐ |
| 廃止を扱わず削除で済ませる | 過去の判断が説明不能になり、監査可能性を失う |
| owlready2 の採用 | 改変版 HermiT（LGPL-3.0）を同梱するため（[ADR-0005](adr/0005-reasoner-boundary.md)） |
| HermiT の同梱 | LGPL-3.0。任意有効化のビルド時取得 + 別プロセス実行のみ |
| Microsoft Purview への依存 | CU 課金が発生する。任意のソースコネクタに留める（[ADR-0007](adr/0007-no-purview-dependency.md)） |
| Smithy による API 契約 | FastAPI/Pydantic → OpenAPI → TS 型生成で足りる（[ADR-0004](adr/0004-api-contract-strategy.md)） |

`P2B-21` の補足（**完了。2026-09-12**）: 設計は [ADR-0037](adr/0037-deprecated-target-metric.md)。ADR-0030 と ADR-0020 に補記を追加した。

**却下の理由は、ADR-0020 決定3 が既に答えていた形だった。** 「指標が他の名前空間の Blob の可用性に依存する」ことは障害ではない — Blob の可用性に依存する項目は既にある（`term_count` / `shacl_violation_count`）。

**本当に新しい問題は「呼び出し元によって値が変わる」ことだった。** マッピングの先の生死は相手の名前空間への権限に依存する（ADR-0030 決定1）。`ns` に `data-analyst` を持つ 2 人が、他の名前空間への権限が違えば違う数を見る。**ただしこれは新しい依存ではない** — 一覧（`GET /namespaces/{ns}/mappings`）が既に呼び出し元の権限に依存して `target_status` を返している。

**2 つで 1 組にした**（決定1）。`deprecated_target_mapping_count` だけを見せると「残りのマッピングは健全」と読める。`unknown_target_mapping_count` を必ず並べる。**これは ADR-0020 決定3 の `null` と同じ判断を、項目の中の粒度で行うものである** — あちらは「項目が測れたか」、こちらは「マッピング 1 件ごとに調べられたか」。細かいぶん**測れた分を返しつつ測れなかった分を数えられる。**

**この 2 項目は `null` にならない**（決定2）。`int | None` で宣言すると**到達しない分岐**を作ることになる（そこにコメントを書くと、動かない振る舞いを説明する嘘になる）。`HealthReport` の型注釈が `int` であることをテストで固定した。

**`outgoing` だけを数える**（決定3）。`incoming` は**自分では直せない** — 行動に結びつかない数字を健全性の欄に置かない。廃止する側への報告は ADR-0030 決定7（`MAPPED_BY_OTHERS`）が別に持っている。

**指標のために権限ゲートを外さなかった**（決定4）。サービス自身の権限で全名前空間を読めば客観的な数になるが、**存在の oracle が開く** — 自分が張ったマッピングは自分で選べるので、1 件ずつ張って数の増減を見れば相手の語彙を探れる（集約しても閉じない）。逆に呼び出し元の権限で数える限り**新しい情報は 1 つも増えない**ので、ADR-0020 決定4（`data-analyst` が読める）を変えずに足せた。

**副産物**: `MappingRepository.disputed_count` を消した。`outgoing()` を2 回叩くことになるため、`HealthService` が 1 回だけ取って両方を数える形にした（`_decorate` が相手側の宣言を突き合わせるので安くない）。

**未解決**: **指標が呼び出し元に依存する**（「この数字は誰が見た数字か」を意識しなければならない）。**Blob の読み込みが最大 11 倍になりうる**（自分の TTL 1 件 + `MAX_TARGET_NAMESPACES` = 10 件）。上限は ADR-0030 決定4 のものをそのまま使う — 経路ごとに変えると一覧と指標で `unknown` の件数が食い違う。**どのマッピングが廃止を指しているかは指標では分からない**（件数だけ。一覧で引く）。**`absent`（相手の現行版から消えている）は数えていない** — 4 状態のうち廃止だけを数えている（項目を増やしすぎない判断）。

`P2B-23` の補足（**完了。2026-09-12**）: 設計は [ADR-0038](adr/0038-rdf-deprecation-warning.md)。ADR-0017 決定3 と ADR-0034 に補記を追加した。

**穴の形**: 同じデータが、クエリの形を変えるだけで警告なしに取れていた。`SELECT ?s WHERE { ?s a owl:Class }` では警告が出るのに、`CONSTRUCT { ?s ?p ?o } WHERE { ?s a owl:Class ; ?p ?o }` では出ない。ADR-0017 決定3 が塞いだ穴が**別の入口で開いたまま**だった。しかも `CONSTRUCT` は「自分のストアへ読み込む」用途で使われるので、**廃止済み用語がそのまま利用者のストアへ複製される**。

**切り詰めとは問題の形が違う**（ADR-0038 のコンテキスト）。ADR-0034 決定4 が切り詰めを 413 で断ったのは「**ヘッダでは足りないから**」であって「ヘッダが悪いから」ではない。切り詰めは**グラフが不完全になる**ので、ヘッダに書いても**不完全なグラフが完全なものとして届く**。廃止の警告は**グラフが完全で正しい**うえでの助言なので、Core API の層ではヘッダで足りる（エージェント向けには MCP が本文へ載せ替える）。

**RDF 側のほうが網羅的である**（決定4）。`deprecated_iris_in_results` は束縛のセルしか見ないので**述語を拾えない**（`SELECT ?s ?o` の結果に述語は現れない）。グラフからなら主語・述語・目的語のすべてを見られる。**同じ意図のクエリで警告の数が変わる**のは受け入れるコストである（多いほうが安全側）。

**解析が 3 回ではなく 1 回になった**（決定3）。この経路は上限の検査（`load_construct_result`）とアクセスログの用語（`terms_in_graph`）で**同じ本文を 2 回解析していた**。廃止の検査を足せば 3 回になるので、`RdfResult.iris` に IRI の集合を持たせて 1 回に減らした。`terms_in_graph` は**解析しない純粋な絞り込み** `terms_with_prefix` に置き換えた。

**`base_iri` で絞らない**（決定6）。廃止済み用語の集合はそのデータセットに対する SPARQL で求めているので、そこに入るのは呼び出し元が既に読める用語だけである。絞ると**取り込んだ外部語彙の廃止を警告できなくなる**。

**踏んだ罠**: **FastAPI のハンドラが `Response` を返すと、注入された `Response` のヘッダは消える**（`fastapi/routing.py` が `raw_response` をそのまま使い、注入側を合流させない。実測で確認し、CLAUDE.md に記録した）。注入側に載せる実装を書きかけたが、**ヘッダが黙って消える**。回帰テストで固定した。

**変異テスト**: 12 件中 11 件を即座に kill。生き残った 1 件は本当の穴だった — アクセスログの用語を `base_iri` で絞らない変異（`terms_in_graph` を置き換えたときに絞り込みが呼び出し側へ移ったため、それを見るテストが無かった）。テストを足して 12 件すべてを kill。

**未解決**: **ヘッダは Core API の層でしか届かない**（素の HTTP クライアントで `CONSTRUCT` を叩く利用者は、ヘッダを見なければ気づかない）。これは `SELECT` と同じ性質であり、エージェントのための層（MCP）では本文に載せてある。**廃止済み用語の取得が 1 クエリ増える**（`SELECT` の経路では既に払っている）。

`P2B-22` の補足（**完了。2026-09-12**）: 設計は [ADR-0039](adr/0039-ask-row-count.md)。ADR-0034 決定7 と ADR-0018 決定1 に補記を追加した。

**これは `ASK` の問題ではなかった。** `_row_count` は**形が読めなかったときにも `0` を返していた** — `ASK` はそれが日常的に起きる経路にすぎない。ストアを差し替えられる設計（ADR-0001）なので、持ち込みストアが想定外の形を返したときにも同じ誤りが起きる。**`ASK` だけを分岐で特別扱いすると、`0` を作っている本体が残る。**

直したのは「**束縛の配列が見つからなければ `None`**」という 1 点である（決定1・2）。結果として**行の概念が無いものすべてが `NULL` になり、規則が 1 つになった**。

| クエリの形 | `returned_row_count` | `returned_triple_count` |
|---|---|---|
| `SELECT` | 行数（**0 行も測った `0`**） | `NULL` |
| `ASK` | `NULL` | `NULL` |
| `CONSTRUCT` / `DESCRIBE` | `NULL` | トリプル数 |
| 読めない形 | `NULL`（+ `SELECT` なら警告ログ） | — |

**空の束縛の `0` は残した**（決定1）。「`SELECT` が 0 行返した」は測った事実であり、区別しているのはまさにここである。`None` に丸めると「何も返さないクエリ」を見つけられなくなる。

**列を足さなかった**（決定3）。`ASK` の真偽値は**記録したクエリと版で再実行できる**（ADR-0018 決定1 が用語の一覧を保存しなかったのと同じ理由）。クエリの形は `query_text` の先頭に残る（切り詰めは 2,000 文字なので形のキーワードは消えない）。**記録済みのものに名前を付けるだけの列は、食い違ったときにどちらが正しいのか分からなくなる。**

**既存の行は書き換えていない**（決定4）。行から形を判別するには `query_text` の解析が要り、**正本を推測で書き換える**ことになる。そして `0` と記録された行には**本当に 0 行だった `SELECT`** が混ざっている。ADR-0027 決定4 / ADR-0035 決定3 と同じ判断である。マイグレーションは不要（0009 で既に `NULL` 可）。

**新しい `NULL` の理由を黙って作らなかった**（決定5）。`SELECT` なのに行数が `NULL` になったときだけ警告ログを出す（`ASK` の `NULL` は正常なので出さない）。以前は読めない形でも `0` を記録していたので、**この劣化は `0` に紛れて見えなかった**。

変異テスト 7 件すべてを kill（生き残りなし）。

**未解決**: **`NULL` に 2 つの理由が同居する**（「行という概念が無い」と「読めなかった」）。`query_text` の形で区別できるので列は足さないが、**列だけを見ると区別できない**。**この変更より前の `ASK` の行は `0` のまま**なので、集計するときは期間で切る必要がある。

`P2B-13` の補足（**完了。2026-09-12**）: 最後に残っていた判断の設計は [ADR-0040](adr/0040-term-owner-not-an-approval-gate.md)。ADR-0010 と ADR-0015 に補記を追加した。

**承認の条件はこれで確定である。** `maintainer` 以上（ADR-0014）、四眼原則（ADR-0010 決定4）、受け入れ基準の出自（ADR-0029）の 3 つだけである。`term_owners` は入らない。

**代わりに差分レビューで問い合わせ先を返す**（決定2）。`GET /namespaces/{ns}/versions/{v}/diff` の応答に `owners` が入る。**ADR-0015 が「得られるもの」に挙げていて未実装だった約束**である（「差分レビューのルーティング先が決まる」）。`source` が `term-owner` / `namespace-owners` / `unresolved` のどれかを必ず言う — 代替で解決したことを隠さない（ADR-0015 決定2）。

**報告はするが止めない**（決定3）。`unresolved` があっても `diff` は成功し、`approve` も止まらない。止める仕組みにした瞬間に決定1 のジレンマに戻る。

**差分に載った用語についてだけ解決する**（決定4）。全用語を解決すると、`truncated` が真のときに「一覧に無い用語の問い合わせ先」が並び、どの用語のものか分からなくなる（上限も別に必要になる）。**`deprecated_terms` を対象に含める理由は `modified_terms` が `null` になる場合にある** — 空白ノードが 300 個を超える版では `modified_terms` が計算されないので、そのとき廃止を伝えるのは `deprecated_terms` だけである（**この経路は変異テストで見つけた**）。

**まとめて解決する口を足した**（決定5）。`resolve_many` はクエリ 2 回で、用語数に依らない（用語ごとに引くと 50 用語で最大 100 クエリになる）。`resolve`（1 件）はそれに委譲する — **規則を 2 か所に書かない**ため（フォールバックの順序が片方だけ変わると、1 件で引いたときと差分で見たときで問い合わせ先が違うという静かな不整合になる）。クエリ数はテストで数えている。

**応答の形を揃えた。** 基準が無い版（最初の版）でも `owners` のキーは入る（空の配列）。形が入力で変わる契約はクライアントに分岐を強いる。

**踏んだ罠**: 空白ノードを増やすテスト用の TTL に SHACL の property shape を使ったところ、**`approve` の SHACL 検証が「shapes 自体が不正」で落ちた**（不正な形状を作っていた）。独自述語の空白ノードに変えた。

変異テスト 11 件中 10 件を kill。残った 1 件（`dict.fromkeys` で重複をまとめない）は**等価変異**である — 返す辞書のキーが自然に重複を落とすので出力が変わらない。テストの説明をそう書き直した（**「重複排除を固定している」という誤った主張をやめた**）。

**未解決**: **責任者の承認は強制されない**（規制対応の文脈で「用語の責任者が署名した」ことを機械的には保証しない。保証するのは四眼原則と受け入れ基準の出自である）。**問い合わせ先を見たことは記録に残らない**（`owners` は監査に保存しない。残すなら `reason` に書く）。**責任者への通知経路は未解決のまま**（ADR-0015 の未解決事項。`owners` は問い合わせ先を返すだけで届けはしない）。
