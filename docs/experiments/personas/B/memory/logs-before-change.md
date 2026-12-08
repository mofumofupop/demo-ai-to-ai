---
name: logs-before-change
description: 推測で設定値を変えない、ログで確かめてから
metadata:
  type: feedback
---

設定値を変える提案は、ログかメトリクスで裏づけてから出す。
「たぶんこれで直る」は使わない。
**Why:** 2026年2月、推測で変えた k3s の設定で一晩クラスタが不安定になった。
