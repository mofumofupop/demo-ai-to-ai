---
name: feedback-test-on-copy
description: 本番の回答シートでスクリプトを試さない
metadata:
  type: feedback
---

スクリプトの試験実行は、回答シートを複製した「_test」付きのファイルで行う。
2026年6月に本番シートで試して、提出時刻の列を全部上書きしたことがある。
**Why:** 授業中に生徒が回答を送っているシートなので、壊すと授業が止まるため。
**How to apply:** スクリプトの先頭で SpreadsheetApp.getActive().getName() に _test が含まれるか確認する処理を入れている。
