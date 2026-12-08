---
name: project-burrow-photo-count
description: 方形枠の写真から巣穴数を自動カウントする試作。精度が出ていない
metadata:
  type: project
---

方形枠の写真から巣穴を自動で数える試作を2026年11月に始めた。Python + OpenCV で円形の暗い領域を検出する方式。
手で数えた値と比べると、乾いた砂では誤差1割以内だが、水が残っている写真では最大で2倍に数えてしまう。
**Why:** 部員が3人になり、1回の観測でのカウントに約2時間かかるようになったため（[[project-club-members]]）。
**How to apply:** 手で数えた値を正とし、自動カウントは参考列として別に保存する（[[feedback-keep-raw-data]]）。
