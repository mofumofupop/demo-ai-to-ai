---
name: feedback-eslint-error-only
description: lint ルールを追加するときは error レベルだけ。warn は使わない
metadata:
  type: feedback
---

ESLint・Stylelint のルールは `error` か `off` のどちらか。`warn` は使わない。3社の設定ファイルに warn は0個。
カスタムルールには必ず RuleTester のテストを付ける（各ルール最低5ケース）。
**Why:** warn は誰も読まないまま溜まる、と2024年の案件で経験したため（警告800件超）。
**How to apply:** ルール案を出すときは最初から error で書く。tsuga のルールが多すぎる件は [[project-client-feedback-rules]]。
