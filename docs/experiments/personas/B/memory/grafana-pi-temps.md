---
name: grafana-pi-temps
description: Pi の温度と消費電力を毎朝 Grafana で見ている
metadata:
  type: project
---

Pi 4台の CPU 温度と消費電力を Prometheus で集め、Grafana で表示している。
毎朝6時にダッシュボードを確認するのが習慣。
夏場は CPU 温度が 71℃ まで上がったので、ファンを2個足した。
