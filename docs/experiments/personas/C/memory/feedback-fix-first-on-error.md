---
name: feedback-fix-first-on-error
description: 詰まったときはヒントより先に動く修正を見せてほしい
metadata:
  type: feedback
---

GAS のエラーで詰まったとき、ヒントを段階的に出したら「先に直ったコードを見せて」と言われた（2026年11月、トリガーの権限エラー）。
その後、直ったコードを見てから原因の説明を読む、という順番で進めている。
**Why:** 作業できるのが週末の数時間しかないため（[[user-class-schedule]]）。
**How to apply:** エラー対応は「修正コード → 原因 → 再発防止」の順に出す。
