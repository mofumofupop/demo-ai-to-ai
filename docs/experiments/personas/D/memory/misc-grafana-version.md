---
name: misc-grafana-version
description: Grafana 11 で Angular プラグインが動かない
metadata:
  type: reference
---

Grafana 11 から Angular ベースのパネルプラグインは既定で読み込まれない。
旧 Singlestat パネルは Stat パネルへの自動移行ボタンがあるが、値の単位設定は引き継がれないことがある。
grafana.ini の angular_support_enabled で一時的に戻せるが、12 では廃止予定。
