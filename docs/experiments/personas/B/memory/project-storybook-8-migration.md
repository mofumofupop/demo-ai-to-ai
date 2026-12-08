---
name: project-storybook-8-migration
description: 3社の Storybook を 7.6 から 8.4 へ上げる作業。addon-interactions で詰まっている
metadata:
  type: project
---

3社の Storybook を 7.6 → 8.4 に上げている。kiri は2026-10に完了、tsuga と buna は止まっている。
tsuga では `play` 関数を使ったストーリー（約60本）が `@storybook/test` への移行後にタイムアウトする。
**Why:** 7.6 のままだと Vite 6 に上げられないため。
**How to apply:** tsuga の残りは `play` 関数の中の `waitFor` の timeout を個別に見る。Don't 例のストーリーは移行対象から外さない（[[feedback-storybook-dont-examples]]）。
