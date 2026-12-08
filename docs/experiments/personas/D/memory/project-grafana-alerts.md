---
name: project-grafana-alerts
description: Grafana のアラート通知を LINE から Slack へ移している
metadata:
  type: project
---

LINE Notify の終了に合わせ、Grafana のアラート通知先を Slack の #brew-alert チャンネルに移している。
6タンク×2センサーの12ルールのうち、2026年12月時点で8ルールを移行済み。
**Why:** 夜間にチラーが止まったとき、スマホで確実に通知を受けるため。
**How to apply:** 残り4ルールは pi-fv56 分。センサー問題が片付くまで誤報が出るので、移行は後回しでよいと言われた。[[project-sensor-dropout]] しきい値は [[feedback-alert-threshold]] の値を使う。
