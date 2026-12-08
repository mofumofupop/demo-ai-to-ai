---
name: misc-date-format
description: 日付の内部表現は ISO 8601、表示は yyyy/MM/dd
metadata:
  type: reference
---

日付は内部では ISO 8601（`2026-12-08`）、表示は `yyyy/MM/dd`（`2026/12/08`）。
フォーマットは date-fns 4 の `format` を使い、タイムゾーンは `Asia/Tokyo` 固定。
曜日は表示する場合のみ `(月)` の形で括弧付き。
