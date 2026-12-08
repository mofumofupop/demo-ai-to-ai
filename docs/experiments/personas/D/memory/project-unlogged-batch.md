---
name: project-unlogged-batch
description: ログを取らない小仕込みを試験的に1回だけやった
metadata:
  type: project
---

2026年10月17日、20L の試験仕込み（T-01）を1回だけ、温度ログを取らずに行った。ユーザーの指示で予備の Pi も付けず、手書きの記録もなし。
発酵は醸造室の隅に置いたポリタンクで、室温任せ。SRM や比重も測っていない。
試飲は3人で済ませたが、結果はどこにも記録していない。2回目の予定は今のところない。
**Why:** SOP 外の試験なので、本番のログやバッチ連番に混ぜないため、とユーザー。
**How to apply:** T-01 はバッチ番号に含めず、InfluxDB や yeast_gen.xlsx にも入れない。[[feedback-batch-numbering]] この件で数値の再構成を提案しない。
