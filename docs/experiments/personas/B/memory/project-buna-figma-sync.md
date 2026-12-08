---
name: project-buna-figma-sync
description: buna の Figma Variables を Style Dictionary 4 でトークンに変換する同期スクリプト
metadata:
  type: project
---

buna では Figma Variables を REST API で取り出し、Style Dictionary 4 で CSS 変数と TS 定数に変換している。スクリプトは `scripts/sync-figma.ts`、週1回 GitHub Actions で実行。
Figma 側の変数名が `Color/Surface/Raised` 形式なので、変換時に `color.surface.raised` に直している（[[feedback-token-naming]]）。
**Why:** buna のデザイナーが2人いて、Figma 側を直接書き換えるため。
**How to apply:** 命名規則に合わない変数が来たら同期を止めて、差分をデザイナーに返す（自動で直さない）。
