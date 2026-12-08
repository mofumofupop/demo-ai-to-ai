---
name: user-python-env
description: Python の環境とよく使うライブラリ
metadata:
  type: user
---

ロガーと集計スクリプトは Python 3.11。各 Pi に venv を切って、requirements.txt で固定している。
使っているのは w1thermsensor、pandas、influxdb-client、matplotlib。
集計は事務所の Windows ノートで Jupyter を使うことが多い。
型ヒントは付けるが mypy は回していない。
