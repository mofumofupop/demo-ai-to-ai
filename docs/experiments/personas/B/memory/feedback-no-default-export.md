---
name: feedback-no-default-export
description: default export は使わない。named export のみ
metadata:
  type: feedback
---

コンポーネントもユーティリティも named export のみ。`export default` は ESLint の `import/no-default-export` で error にしてある。
例外は Storybook の meta（`*.stories.tsx`）と Astro の設定ファイルの2つだけ。
**Why:** 2025年に kiri で default export のリネーム漏れによるバグが2件出たため。
**How to apply:** Claude が書くコードも named export にする。barrel ファイル（`index.ts`）は1階層だけ。
