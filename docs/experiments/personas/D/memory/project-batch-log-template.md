---
name: project-batch-log-template
description: 仕込み記録の Markdown をスクリプトで自動生成する
metadata:
  type: project
---

仕込み記録は1バッチ1ファイルの Markdown。make_log.py が InfluxDB から温度の要約（最高・最低・平均）を引いて表に埋める。
欄は「目的・条件・結果・考察」の4つ。2026年12月時点で No.21〜No.68 の48件がこの形式。
**Why:** 手で転記すると数字の写し間違いが出るため。No.44 で最高温度を 19.8 を 18.9 と写した前例がある。
**How to apply:** テンプレートに欄を足すときは make_log.py の TEMPLATE 定数と既存ファイルの両方を直す。
