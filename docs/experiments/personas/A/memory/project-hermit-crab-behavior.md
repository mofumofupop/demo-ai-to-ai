---
name: project-hermit-crab-behavior
description: ホンヤドカリの行動ロジック
metadata:
  type: project
---

ホンヤドカリの動きを、実際に撮った動画23本から状態遷移（隠れる・歩く・貝殻を調べる・交換する）にして実装している。2026年10月に貝殻交換の判定を追加した。
**Why:** ユーザーいわく「動画で見た順番どおりに動かしたい」。
**How to apply:** 遷移の確率は動画から数えた回数をそのまま使う。配置は [[feedback-no-random-spawn]] に従う。
