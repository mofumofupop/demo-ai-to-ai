---
name: project-thesis-color-correction
description: 卒業研究「水中画像の色補正」の進み具合
metadata:
  type: project
---

卒業研究のテーマは「水中画像の色補正」。水深で赤が抜けた画像を、カラーチェッカーを写し込んだ画像を基準に補正し、色差で評価する。発表は2027年2月。
Sea-thru 系の手法と自前の補正を比べているが、深度マップのない画像では精度が出ず、2026年11月から止まっている。
**Why:** 指導教員から「比較対象を2手法以上」と言われている。
**How to apply:** 評価指標は [[feedback-ciede2000-metric]]、画像は [[project-thesis-dataset]]、文献は [[reference-thesis-paper-list]]。
