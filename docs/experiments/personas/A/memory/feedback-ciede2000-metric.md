---
name: feedback-ciede2000-metric
description: 卒研の色差の指標
metadata:
  type: feedback
---

卒研の色差は CIEDE2000（ΔE00）だけで評価する。ΔE76 は表にも載せない。
**Why:** 指導教員の指示。加えて、青緑の領域で ΔE76 が見た目とずれることを2026年5月の予備実験で確かめた。
**How to apply:** 計算は colour-science の delta_E(method="CIE 2000") を使う（[[user-python-for-thesis]]）。
