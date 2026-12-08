---
name: feedback-no-rounding
description: 生データは丸めずに保存する
metadata:
  type: feedback
---

センサーの値は DS18B20 の分解能（0.0625℃）のまま保存し、保存の段階で丸めない。表示のときだけ小数1桁にする。
欠損値を前後の値で補間しない。欠損は欠損のまま残す。
**Why:** 後から細かい温度変化を調べ直すことがあり、丸めた値からは戻せないため。
**How to apply:** pandas で集計するときは round() を表示用の DataFrame にだけかける。[[project-sensor-dropout]]
