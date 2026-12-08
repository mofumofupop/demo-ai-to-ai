---
name: project-visual-regression
description: ビジュアルリグレッションを Chromatic から reg-suit へ移す検討
metadata:
  type: project
---

3社とも Chromatic を使っているが、kiri はスナップショット数が月約3.5万で有料枠を超えた。2026-12 に reg-suit + S3 互換ストレージへの移行を検討中。
reg-suit の試験導入は kiri の `feature/reg-suit` ブランチで、差分の閾値は 0.1%。
**Why:** kiri から「月額を下げたい」と言われた。
**How to apply:** 移行する場合でも、Don't 例のストーリーはスナップショット対象から外す（見た目が崩れているのが正しいため）。
