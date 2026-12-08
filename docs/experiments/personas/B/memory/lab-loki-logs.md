---
name: lab-loki-logs
description: 研究室のセンサーログを Loki で集めている
metadata:
  type: project
---

山岸研のセンサー32台のログを Promtail で集め、Loki に入れている。
1日のログは約 3GB。
アクセスポイントの syslog も同じ仕組みで集計した経験がある。
