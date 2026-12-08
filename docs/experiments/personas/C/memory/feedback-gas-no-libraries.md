---
name: feedback-gas-no-libraries
description: GAS のライブラリ追加は使わず、標準サービスだけで書く
metadata:
  type: feedback
---

GAS ではライブラリ（スクリプトID で追加するもの）を使わない。標準サービスと Advanced Sheets Service までにする。
**Why:** 県の端末管理で外部スクリプトの承認に1か月以上かかったことがあるため（[[reference-prefecture-it-guideline]]）。
**How to apply:** 日付処理も Utilities.formatDate で済ませる（[[misc-date-format]]）。
