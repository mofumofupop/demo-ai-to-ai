---
name: feedback-real-scale-units
description: シーンの縮尺
metadata:
  type: feedback
---

シーンは 1 unit = 1cm で作る。「入り江」の潮だまりは実測どおり 240×160 unit（2.4m×1.6m）。
**Why:** メジャーで測った値をそのまま入れられるため。
**How to apply:** 物理の重力や Rigidbody の値は 1cm 単位に合わせて換算する。地形メッシュの取り込みは [[project-stage3-rockpool]] を参照する。
