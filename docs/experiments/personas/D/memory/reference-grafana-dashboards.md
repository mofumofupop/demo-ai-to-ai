---
name: reference-grafana-dashboards
description: Grafana のダッシュボード一覧と URL
metadata:
  type: reference
---

Grafana は http://pi-cold.local:3000。ダッシュボードは14枚で、主に使うのは3枚。
「FV Overview」（6タンクの上下温度）、「Chiller」（チラー戻り温度と冷蔵庫）、「Batch Compare」（2バッチの温度カーブ重ね描き）。
Batch Compare は変数 $batch_a と $batch_b にバッチ番号を入れて使う。No.37 との比較によく使われる。[[project-batch-37-reproduction]]
