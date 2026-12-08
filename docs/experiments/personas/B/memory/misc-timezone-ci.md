---
name: misc-timezone-ci
description: CI のタイムゾーン設定
metadata:
  type: reference
---

GitHub Actions の既定は UTC なので、日付を扱うテストのジョブだけ `TZ: Asia/Tokyo` を env に設定している。
ランナーは `ubuntu-24.04` 固定。
Vitest の `fakeTimers` の基準日は `2026-01-01T00:00:00+09:00`。
