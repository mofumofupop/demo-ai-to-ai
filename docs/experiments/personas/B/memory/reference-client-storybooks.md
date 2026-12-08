---
name: reference-client-storybooks
description: 3社の Storybook とリポジトリの置き場所
metadata:
  type: reference
---

リポジトリは各社の GitHub Organization 配下で、名前は `kiri-ds` / `tsuga-ui` / `buna-design`。ユーザーは3つとも外部コラボレーター権限。
公開中の Storybook は各社の社内向け URL（Cloudflare Access 経由）で、ログインはユーザーの仕事用 Google アカウント。
デプロイは main へのマージで自動。プレビューは PR ごとに Chromatic（[[project-visual-regression]]）。
