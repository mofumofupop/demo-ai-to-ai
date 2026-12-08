---
name: project-gas-rebuild
description: フォーム集計の GAS を Claude Code で作り直し中
metadata:
  type: project
---

授業の観察記録（Google フォーム）を集計する GAS（約1,200行）を、Claude Code で関数ごとに分けて作り直している。2026年10月開始。
今は Collect.gs / Summary.gs / Chart.gs の3ファイルに分割済みで、Feedback.gs が未着手。
**Why:** 年度替わりにフォームを作り直すたび、列番号の直書きで集計が壊れていたため。
**How to apply:** 列は番号でなく見出し名で引く。生徒名を扱わない方針は [[feedback-no-student-names]]。
