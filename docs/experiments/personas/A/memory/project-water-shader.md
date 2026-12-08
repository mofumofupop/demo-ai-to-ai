---
name: project-water-shader
description: 潮だまりの水面シェーダーの書き直し履歴
metadata:
  type: project
---

潮だまりの水面シェーダー（URP）は、2024年から数えて7回書き直している。7回目（2026年11月）は Shader Graph をやめて HLSL で書き、屈折と浅い水の吸収を水深テクスチャから計算する版。
岩の縁で屈折が破綻する問題が残っていて、8回目を検討中。
**Why:** ユーザーいわく「撮った写真と並べると水の色が違う」。
**How to apply:** 見た目の比較は [[reference-water-shader-refs]] の写真と並べて行う。負荷は [[feedback-gc-alloc-zero]] を満たすこと。
