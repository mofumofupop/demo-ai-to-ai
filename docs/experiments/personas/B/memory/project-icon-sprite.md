---
name: project-icon-sprite
description: tsuga のアイコン164個を SVG スプライトに切り替えた
metadata:
  type: project
---

tsuga のアイコン164個を、React コンポーネント個別読み込みから SVG スプライト1枚（`icons.svg`、約48KB）に切り替えた。2026-10 完了。
初回のJSバンドルが 212KB → 171KB になった。
**Why:** tsuga の利用者は地方の回線が遅い層が多く、初回表示を短くしたいと依頼された。
**How to apply:** 新しいアイコンは `scripts/build-sprite.ts` を通して追加する。`aria-hidden` を付けない書き方は Don't 例に入っている（[[feedback-storybook-dont-examples]]）。
