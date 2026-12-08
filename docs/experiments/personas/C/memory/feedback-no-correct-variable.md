---
name: feedback-no-correct-variable
description: コード中で correct / seikai / answer という名前を使わない
metadata:
  type: feedback
---

ユーザーから、変数名に correct・seikai・answer を使わないよう指示があった（2026年10月、Summary.gs のレビュー時）。
代わりに expected（想定していた値）や reference（参考値）を使う。
**Why:** シートの見出しやログに変数名がそのまま出て、生徒の目に触れることがあるため。
**How to apply:** 新しく関数や列を作るときも同じ。isCorrect は matchesExpected に置き換え済み。
