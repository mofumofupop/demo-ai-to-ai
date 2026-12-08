---
name: user-raspi-setup
description: Raspberry Pi 4台でタンク温度を集めている構成
metadata:
  type: user
---

醸造所の計測は Raspberry Pi 4台で回している（pi-fv12, pi-fv34, pi-fv56, pi-cold）。
各 Pi に DS18B20 を1-Wire でつなぎ、タンク1本あたりセンサー2本（上部・下部）。
pi-cold は冷蔵庫とグリコールチラーの戻り温度を見ている。
OS は Raspberry Pi OS Bookworm Lite。予備機が1台ある。[[feedback-test-on-spare-pi]]
