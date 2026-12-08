---
name: user-typescript-strict
description: tsconfig は strict に加えて noUncheckedIndexedAccess と exactOptionalPropertyTypes を有効にしている
metadata:
  type: user
---

3社のリポジトリとも tsconfig は `strict: true` に加え `noUncheckedIndexedAccess` と `exactOptionalPropertyTypes` を有効にしている。
`any` は ESLint で error、`as` によるキャストは1ファイル2箇所まで（カスタムルール `ds/max-type-assertions`）。
「しおり」だけはこの設定を入れておらず、tsconfig は Astro の既定のまま（[[project-shiori-rewrites]]）。
