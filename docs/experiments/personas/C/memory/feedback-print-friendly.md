---
name: feedback-print-friendly
description: 配布用グラフはモノクロ印刷で判別できる形に
metadata:
  type: feedback
---

配布プリント用のグラフは、職員室のプリンタがモノクロなので白黒でも区別できるようにする。
線種（実線・破線・点線）とマーカー形状を必ず変える。色だけで区別しない（[[project-colorblind-palette]]）。
**Why:** 2026年度はカラー印刷の予算が理科で年間2,000枚までに減ったため。
**How to apply:** Chart.gs の series 設定に lineDashStyle を必ず入れる。
