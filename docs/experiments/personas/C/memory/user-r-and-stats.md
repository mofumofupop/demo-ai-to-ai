---
name: user-r-and-stats
description: R が使える。GAS ではやらない統計は R で処理
metadata:
  type: user
---

ユーザーは R 4.3 を自宅 PC に入れている。巣穴数の季節変動は R の一般化線形モデルで見ている。
GAS 側では平均と中央値までしか出さず、それ以上は CSV を書き出して R に渡す運用。
グラフは ggplot2 で作り、配色は [[project-colorblind-palette]] と同じものを使う。
