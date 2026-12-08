---
name: feedback-test-on-spare-pi
description: スクリプトの変更は予備の Pi で試してから本番に入れる
metadata:
  type: feedback
---

logger.py などの変更は、本番の4台ではなく予備機 pi-spare で最低24時間動かしてから入れる、とユーザーが指定。
2025年12月に pi-fv12 へ直接入れた変更で、47分間ログが欠けたことがある。
**Why:** 発酵中のタンクのログは後から取り直せないため。
**How to apply:** 変更を提案するときは、pi-spare での試験手順と、元に戻す git のコマンドを添える。[[reference-git-repo]]
