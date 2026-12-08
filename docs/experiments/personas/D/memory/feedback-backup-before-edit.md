---
name: feedback-backup-before-edit
description: 記録ファイルを書き換える前にコピーを取る
metadata:
  type: feedback
---

yeast_gen.xlsx や reproduction.xlsx など、記録のファイルを編集する前に、同じフォルダの _bak に日付付きでコピーを取る（例：yeast_gen_20261208.xlsx）。
スクリプトで一括更新するときも同じ。
**Why:** 2026年2月に列の並べ替えで酵母の世代と生存率がずれ、元に戻すのに半日かかったため。
**How to apply:** ファイルを書き換えるコードには、最初にコピーを取る処理を入れる。[[project-yeast-generations]]
