# Phase Playbook（GPTプロジェクト常駐テンプレ）
## 目的：爆速開発でも「ブレない・漏れない・戻れる」を実現する

---

## このPlaybookの使い方（必須ルール）
- **1チャット = 1フェーズ**（コンテキスト汚染を防ぐ）
- フェーズ開始時に「Phase Start Template」を埋めてから着手する
- フェーズ終了時に「Phase End Template」を埋めてから終了する
- 迷ったら Not-To-Do と Exit Criteria に戻る（売上最短を優先）

---

# Phase Start Template（チャット冒頭に貼る）

## Phase番号・名称
- Phase: [例: Phase 1]
- Name: [例: LP自動化MVP]

## 最上位目的（固定）
- クライアントの売上（申込/予約）を最短で増やす

## このフェーズの目的（今回達成すること）
- [例: LPを変数差し替えで日次更新できるようにする]

## スコープ（作るもの）
- [例: lp_config.json テンプレ]
- [例: lp_content.json テンプレ]
- [例: Deployスクリプト（更新・ロールバック）]
- [例: 日次レポート文面テンプレ]

## スコープ外（作らないもの）
- [例: 課金/サブスク]
- [例: 管理画面]
- [例: フルオーケストレーション]
- [例: 多KPIダッシュボード]
- [例: 毎日SNS大量投稿]

## Inputs（前フェーズ成果物・前提・制約）
- 参照ファイル:
  - [例: 00_core_charter.md]
  - [例: 10_phase_log.md]
  - [例: 40_decisions.md]
- 現状:
  - [例: 既存ページ https://jowa.wine/organic を参照]
  - [例: 申込のKGIは apply_complete]
- 制約:
  - [例: AIが触ってよいのは headline/subcopy/body/cta/faq のみ]
  - [例: 価格・規約・フォームは不変]

## Exit Criteria（終了条件：このフェーズで「完了」と言える条件）
- [ ] 生成物が揃っている（ファイル名が確定し、内容が埋まっている）
- [ ] 最低1回、手動実行で動作確認できた
- [ ] ロールバック手順がある（手動でもよい）
- [ ] 「次フェーズに必要な状態」が明文化されている
- [ ] Not-To-Doを破っていない

## タスク分解（30分単位で）
- 1. [ ]
- 2. [ ]
- 3. [ ]

---

# Phase End Template（チャット終わりに貼る）

## Phase番号・名称
- Phase: [例: Phase 1]
- Name: [例: LP自動化MVP]

## 完了したこと（Done）
- [ ] [完了事項1]
- [ ] [完了事項2]
- [ ] [完了事項3]

## 成果物（Artifacts）
### 追加（New）
- [例: configs/lp_config.template.json]
- [例: content/lp_content.template.json]
- [例: scripts/deploy_lp.py]
- [例: docs/30_runbooks/deploy_and_rollback.md]

### 更新（Updated）
- [例: 10_phase_log.md]
- [例: 40_decisions.md]

### 削除（Deleted）
- [例: なし]

## 変更の要点（1〜5行で）
- [例: LP更新は content_json_swap に統一]
- [例: 禁止編集領域を blocked に固定]

## 未解決事項（Next）
- [例: GA4イベント名の確定と取得方法]
- [例: LINE送信先の設定方法]

## リスク・注意点（運用上の落とし穴）
- [例: 計測が欠損すると勝ち判定ができない]
- [例: 申込導線のURL変更は全投稿・計測に影響する]

## Decision Log（ADR追記用）
以下を 40_decisions.md（または decisions/ADR-xxxx.md）に追記する：
- Decision:
- Reason:
- Consequence:

---

# Phase N+1 Start Prompt（次フェーズ開始時にGPTへ渡すプロンプト）

以下をコピーして新チャット冒頭に貼る：

---
あなたは本プロジェクトのチーフアーキテクト兼PMです。
最上位目的は「クライアントの申込（売上）を最短で増やすこと」。
技術的に正しくても売上に寄与しない提案は却下してください。
Not-To-DoとExit Criteriaを最優先で守ってください。

【参照ナレッジ】
- 00_core_charter.md
- 10_phase_log.md
- 40_decisions.md
- 90_phase_playbook.md

【今回のフェーズ】
- Phase: Phase [N+1]
- Name: [フェーズ名]
- Goal: [このフェーズで達成すること]
- Scope: [作るもの]
- Out of Scope: [作らないもの]
- Exit Criteria:
  - [ ]
  - [ ]
  - [ ]
- Inputs:
  - [前フェーズ成果物と現状]
- Constraints:
  - [制約（編集禁止領域など）]
---

---

# Release Package / Zip / Git（フェーズ終了時の標準手順）

## 1) Release Package（推奨）
- configs/
- content/
- scripts/
- docs/
- VERSION

## 2) Zip化（必要な場合のみ）
- zip対象は Release Package に限定する

## 3) Gitコミット・プッシュ（標準）
- commitメッセージは「Phase番号 + 要約」に統一する
  - 例: "Phase1: LP MVP scaffolding"
- push先は main か develop を事前に固定する

※ 実際のコマンドは、各フェーズの成果物構成に合わせて生成する（自動生成対象）

---

# 付録：Not-To-Do クイックチェック
- SaaS機能（課金/管理画面）を作っていないか？
- 多KPIやダッシュボードに脱線していないか？
- マルチエージェントの自律連携に寄っていないか？
- SNSを毎日投稿する設計になっていないか？
- 「正しさ」優先で「申込増」の検証が遅れていないか？

---

End of Playbook