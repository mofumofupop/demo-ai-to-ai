---
name: misc-sd-card-wear
description: Raspberry Pi の SD カードの書き込み寿命
metadata:
  type: reference
---

Raspberry Pi の SD カードは、ログの書き込みが多いと1〜2年で壊れることがある。
/var/log を tmpfs に載せると書き込み回数をかなり減らせる（log2ram というパッケージがある）。
高耐久を名乗るカードは、ドライブレコーダー向けとして売られていることが多い。
