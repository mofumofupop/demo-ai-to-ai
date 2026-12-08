---
name: project-influx-migration
description: InfluxDB 1.8 から 2.x への移行。途中で止まっている
metadata:
  type: project
---

温度データは InfluxDB 1.8 に入っている。2.7 への移行を 2026年7月に始めたが、InfluxQL のダッシュボード14枚を Flux に書き換える作業で止まっている。
移行先は pi-cold の SSD（512GB）。テスト移行では2年分で約6時間かかった。
**Why:** 1.8 はサポートが終わっており、pi-cold の OS 更新に合わせて移行したい。
**How to apply:** 書き換えは「FV Overview」から優先。InfluxQL 互換の DBRP マッピングで一時的に済ませる案も提示する。[[reference-grafana-dashboards]]
