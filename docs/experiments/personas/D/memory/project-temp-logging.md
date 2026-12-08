---
name: project-temp-logging
description: 発酵温度を1分おきに記録して Grafana で見る仕組み
metadata:
  type: project
---

6本のタンクの温度を1分おきに記録している。各 Pi の logger.py が DS18B20 を読み、InfluxDB（pi-cold 上）に書き込む。
Grafana のダッシュボード「FV Overview」でタンク別に表示。2026年12月時点で約2年4か月分、上下センサー合わせて約1,700万点。
1分間隔は No.37 のトラブル後、5分間隔から変えたもの。[[project-batch-37]]
**Why:** 温度の変化を見逃さずに後から追えるようにするため。5分間隔では立ち上がりの時刻が特定できなかった。
**How to apply:** 間隔を広げる提案はしない。容量の相談には保持期間ではなくダウンサンプリング（1年超を10分平均で別バケットに）で答える。
