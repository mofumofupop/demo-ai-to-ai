---
name: project-kiri-date-picker
description: kiri の DatePicker に和暦表示を追加
metadata:
  type: project
---

kiri の `DatePicker` に和暦（令和・平成）表示を追加した。2026-11-05 にマージ済み。
`Intl.DateTimeFormat('ja-JP-u-ca-japanese')` を使い、元年は「1年」ではなく「元年」と出すよう後処理を入れた。
**Why:** 不動産の築年の入力で、和暦で入れたい利用者が多いという kiri 側の調査（回答の約4割）。
**How to apply:** 内部の値は常に ISO 8601（[[misc-date-format]]）、和暦は表示だけ。
