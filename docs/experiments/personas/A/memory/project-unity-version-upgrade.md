---
name: project-unity-version-upgrade
description: Unity 6 への移行作業
metadata:
  type: project
---

2026年8月に 2022.3 LTS から Unity 6 へ移行した。Shader Graph のアセットが3つ壊れ、エディタ拡張2本で非推奨 API（FindObjectsOfType）の警告が出た。
壊れた Shader Graph は直さず、水面は HLSL で書き直した（[[project-water-shader]]）。
**Why:** URP の Render Graph を使うには Unity 6 が必要だった。
**How to apply:** 非推奨 API は FindObjectsByType に置き換える。
