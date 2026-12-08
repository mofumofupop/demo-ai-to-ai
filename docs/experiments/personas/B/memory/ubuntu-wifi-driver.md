---
name: ubuntu-wifi-driver
description: ThinkPad の Wi-Fi がスリープ後に切れる
metadata:
  type: project
---

ThinkPad X13 の Wi-Fi が、スリープからの復帰後に切れることがある。
iwlwifi モジュールを読み込み直すと戻る。
2026年6月のカーネル更新から起きている。
