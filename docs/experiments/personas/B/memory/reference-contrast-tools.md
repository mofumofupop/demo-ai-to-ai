---
name: reference-contrast-tools
description: コントラスト比の確認に使う道具
metadata:
  type: reference
---

コントラスト比の確認は WebAIM Contrast Checker（https://webaim.org/resources/contrastchecker/）と、Figma プラグイン「Stark」。
CI では `scripts/check-contrast.ts` が全カラートークンの組み合わせ（kiri で約1400組）を WCAG 2.2 の式で計算する。
APCA の値は参考として表に出すが、合否には使わない（[[feedback-contrast-ratio]]）。
