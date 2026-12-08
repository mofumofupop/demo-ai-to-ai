---
name: feedback-jst-timestamps
description: 人が読む出力のタイムスタンプは JST
metadata:
  type: feedback
---

InfluxDB には UTC で入れるが、CSV の書き出し・グラフ・報告に出す時刻はすべて JST（+09:00）にする。
2026年5月に UTC のまま出した CSV を見て、No.37 の温度上昇の時刻を9時間ずれて読んだことがある。
**Why:** 仕込み記録の手書きのメモは JST なので、照らし合わせるときにずれるため。
**How to apply:** 書き出し関数では tz_convert("Asia/Tokyo") を通す。列名は time_jst にする。
