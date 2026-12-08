---
name: feedback-focus-ring
description: フォーカスリングは 2px solid + 2px offset。outline: none は禁止
metadata:
  type: feedback
---

フォーカス表示は `:focus-visible` に `outline: 2px solid var(--color-focus-ring)` と `outline-offset: 2px`。`outline: none` を書くと Stylelint で error。
フォーカスリングの色も背景とのコントラスト 3:1 以上を確認する。
**Why:** tsuga の利用者にキーボード操作の人がいると、クライアントのサポート窓口から報告があったため。
**How to apply:** Don't 例に「フォーカスリングを消したボタン」を必ず入れる（[[feedback-storybook-dont-examples]]）。
