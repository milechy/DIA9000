# Phase Log
## フェーズ完了ログ（追記専用）

---

## このドキュメントの役割

- 各フェーズで「何が完了したか」を**事実ベースで記録**する
- 判断理由や設計思想は書かない（→ Decision Log に書く）
- **あとから見返したときに、進捗と到達点が一瞬で分かる**ことが目的

※ このファイルは「追記のみ」。過去フェーズは編集しない。

---

## 記載ルール（必須）

- フェーズ終了時に必ず1エントリ追加
- 感想・推測・将来の話は書かない
- 「できた／できていない」が明確な粒度で書く

---

## Phase 1
### Name
- LP自動化MVP 基盤構築

### Period
- Start: YYYY-MM-DD
- End: YYYY-MM-DD

### Done（完了事項）
- lp_config.json の標準テンプレを確定
- LP編集可能フィールドを固定（headline / subcopy / body / cta / faq）
- LP更新方式を content_json_swap に統一
- ロールバック前提の設計を採用
- 日次レポート（LINE送信）文面を確定

### Artifacts（成果物）
- configs/lp_config.json
- content/lp_content.json（テンプレ）
- docs/00_core_charter.md
- docs/90_phase_playbook.md

### Notes（補足が必要な事実のみ）
- マーケティング自動化は本フェーズでは無効化
- KPIは apply_complete のみを採用

## Phase 1
### Name
- LP自動化MVP（最小実装）

### Period
- Start: YYYY-MM-DD
- End: YYYY-MM-DD

### Done（完了事項）
- lp_content.json によるLP表示を実装
- AIが編集可能な領域をJSON + スクリプトで強制
- Node.jsによる更新（deploy）スクリプトを実装
- 更新前データの自動バックアップを実装
- ロールバック（直前復元）を実装
- 更新ログの永続保存を実装
- 手動実行で deploy / rollback の動作確認完了

### Artifacts（成果物）
- content/lp_content.json
- scripts/deploy_lp.mjs
- scripts/rollback_lp.mjs
- index.html（または LP.jsx）
- README.md

### Notes
- マーケティング自動化は本フェーズでは無効
- KPIは apply_complete のみを対象

---

<!--
次フェーズはここに追記する
-->