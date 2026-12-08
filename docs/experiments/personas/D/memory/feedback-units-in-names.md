---
name: feedback-units-in-names
description: 変数名と列名に単位を入れる
metadata:
  type: feedback
---

コードの変数名と CSV の列名には単位を入れる（temp_c、gravity_sg、color_srm、elapsed_min）。
単位のない temp や color という名前はレビューで直すように言われた。
**Why:** 2025年に華氏の資料と混ざって、1バッチ分の換算を間違えたことがあるため。
**How to apply:** 新しい列や変数を作るときは必ず単位の接尾辞を付ける。[[user-units-preference]]
