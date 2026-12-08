---
name: feedback-no-auto-restart
description: ロガーの自動再起動は入れるが、再起動した記録を必ず残す
metadata:
  type: feedback
---

logger.service には Restart=on-failure を入れてよいが、再起動のたびに InfluxDB の events に時刻と理由を書くこと、とユーザーが指定。
2026年8月、黙って再起動していたせいで pi-fv34 が3日間で14回落ちていたのに気づかなかった。
**Why:** 再起動で途切れた区間を、後からログの欠けとして説明できるようにするため。
**How to apply:** systemd のユニットを書くときは ExecStartPre でイベントを記録するスクリプトを呼ぶ。
