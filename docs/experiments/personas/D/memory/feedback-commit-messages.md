---
name: feedback-commit-messages
description: コミットメッセージは日本語で、どの Pi に入れたかを書く
metadata:
  type: feedback
---

ロガーのリポジトリのコミットメッセージは日本語。先頭に対象の Pi 名を角括弧で付ける（例：[pi-fv56] 85.0℃の値を捨てる）。
複数台に入れる変更は [all] にする。
**Why:** どのタンクのログにいつ影響したかを、git log から追えるようにするため。
**How to apply:** コミットを作るときは本文に「入れた日時（JST）」を1行書く。[[feedback-jst-timestamps]]
