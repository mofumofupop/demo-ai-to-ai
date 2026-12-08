---
name: feedback-no-emoji
description: 報告やアラート文に絵文字を使わない
metadata:
  type: feedback
---

Slack のアラート文、週報、SOP に絵文字を入れない。強調は【】で囲む。
Grafana のアラートテンプレートにあった警告の絵文字も外してほしいと言われた（2026年11月）。
**Why:** 代表のガラケー併用の通知転送で絵文字が文字化けし、タンク番号が読めなかったため。
**How to apply:** 通知テンプレートは「【FV3】18.4℃ 設定+0.4」の形にする。[[project-grafana-alerts]]
