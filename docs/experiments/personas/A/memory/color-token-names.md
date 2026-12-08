---
name: color-token-names
description: 色は HEX でなくトークン名で提案する
metadata:
  type: feedback
---

色を提案するときは #3B82F6 のような HEX ではなく、tailwind の @theme にあるトークン名(例: --color-crowd-low)で書く。
トークンは24個定義済み。
**Why:** HEX で書かれると、どのトークンのことか毎回探す手間がかかる。
