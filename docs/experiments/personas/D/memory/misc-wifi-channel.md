---
name: misc-wifi-channel
description: 醸造室の Wi-Fi のチャンネル変更
metadata:
  type: reference
---

醸造室の Wi-Fi アクセスポイントは 2.4GHz の 1ch から 11ch に変えた。隣の倉庫の機器と重なっていたため。
5GHz はステンレスタンクの反射で届きにくく、奥の FV5・FV6 付近では -78dBm 程度まで落ちる。
2.4GHz の 11ch に変えてから、Pi の接続切れは週3回程度から0回になった。
