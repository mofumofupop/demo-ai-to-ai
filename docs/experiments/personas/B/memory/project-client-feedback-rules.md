---
name: project-client-feedback-rules
description: tsuga の担当者から「ルールが多すぎて使いにくい」と言われ、ルールの整理が止まっている
metadata:
  type: project
---

2026-11-12、tsuga の開発チームの担当者から Slack で「ルールが多すぎて使いにくい」と言われた。tsuga には ESLint のカスタムルールが38個、Stylelint の独自ルールが14個ある。
向こうのエンジニアが `eslint-disable` を入れた箇所は、この2か月で 61 → 143 に増えていた。減らすルールは12月時点でまだ1つも決まっていない。
**Why:** tsuga のチームに2026-10 から新人が2人入り、PR が lint で止まる回数が増えたため。
**How to apply:** 減らす候補を出すときは、disable された回数の多い順の表を作って渡す。ルールの追加方針は [[feedback-eslint-error-only]]。
