---
name: misc-python-venv-path
description: Python の仮想環境と pip キャッシュの場所
metadata:
  type: reference
---

仮想環境はプロジェクト直下の .venv。有効化は .venv\Scripts\Activate.ps1。
pip のキャッシュは %LOCALAPPDATA%\pip\Cache にあり、2026年11月時点で2.3GB。
requirements.txt は pip freeze で書き出し、2026年11月時点で23行。
