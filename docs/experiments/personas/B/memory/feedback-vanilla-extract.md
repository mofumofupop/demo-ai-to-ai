---
name: feedback-vanilla-extract
description: スタイルは vanilla-extract で書く。Tailwind は提案しない
metadata:
  type: feedback
---

3社ともスタイルは vanilla-extract（`*.css.ts`）で書いている。Tailwind や CSS-in-JS（ランタイム）は提案しない。
2026-05 に Claude が Tailwind での書き方を例示したとき「クラス名にトークン以外の値を書けてしまうので不可」と返された。
**Why:** トークン以外の値を型で弾けるのが vanilla-extract の `createThemeContract` を使う理由とのこと。
**How to apply:** スタイルの例は `style({ padding: vars.space[4] })` の形で書く。関連 [[feedback-spacing-4px-grid]]。
