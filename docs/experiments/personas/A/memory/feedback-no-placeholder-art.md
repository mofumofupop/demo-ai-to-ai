---
name: feedback-no-placeholder-art
description: 仮素材をシーンに置かないルール
metadata:
  type: feedback
---

ゲームに仮素材（キューブ、灰色の板、フリー素材の仮置き）を入れない。生き物や岩は、描き起こした最終素材ができてからシーンに置く。
2026年9月、当たり判定を仮のカプセルで試す案を出したら、「仮素材は使わない」と断られた。
**Why:** ユーザーいわく「仮のものを置くと、そのまま見慣れてしまう」。
**How to apply:** 当たり判定や配置の確認は OnDrawGizmos で線を描いて行う。素材の出どころは [[feedback-no-asset-store-creatures]]。
