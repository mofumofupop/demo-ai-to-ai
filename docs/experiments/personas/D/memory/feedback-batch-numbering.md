---
name: feedback-batch-numbering
description: バッチ番号は連番で欠番を作らない
metadata:
  type: feedback
---

バッチ番号は仕込みの順に No.1 から連番。失敗して廃棄したバッチにも番号を残し、欠番を作らない（No.29 と No.41 は廃棄）。
試験仕込みは別系列（T-01、T-02…）で、No. 系列には入れない。
**Why:** 酒税の記録と照合するときに、番号が飛んでいると説明が必要になるため。
**How to apply:** スクリプトでバッチ一覧を作るときは、廃棄分も「廃棄」フラグ付きで出す。[[project-batch-log-template]]
