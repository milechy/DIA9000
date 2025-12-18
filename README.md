# LP自動化MVP（Phase1）README

## 目的
本プロジェクトは、LPの表示テキストを `lp_content.json` で管理し、
**安全に更新・ロールバックできる最小構成**を提供する。

価格・規約・フォームなどは対象外。

---

## ディレクトリ構成（最小）

project/
content/
lp_content.json
scripts/
deploy_lp.mjs
rollback_lp.mjs
history/
organic-course-main/
logs/
deploy.log

---

## 事前準備（初回のみ）
```bash
mkdir -p content scripts history logs


⸻

LP更新（Deploy）

node scripts/deploy_lp.mjs \
  --tenant jowa \
  --lp organic-course-main \
  --source ./content/lp_content.new.json \
  --target ./content/lp_content.json

	•	lp_content.new.json の内容が反映される
	•	直前の内容は history/organic-course-main/ に自動保存される

⸻

ロールバック（直前に戻す）

node scripts/rollback_lp.mjs \
  --lp organic-course-main \
  --target ./content/lp_content.json


⸻

安全設計
	•	更新されるのは以下のみ：
	•	headline / subcopy / body / cta_text / faq / microcopy
	•	価格・規約・フォーム・決済には一切触れない
	•	すべての更新はログに記録される

⸻

Phase1の完了条件
	•	JSON差し替えでLPが表示される
	•	更新とロールバックが手動で成功する

⸻

End of README

---