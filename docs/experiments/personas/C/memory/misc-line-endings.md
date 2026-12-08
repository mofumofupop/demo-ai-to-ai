---
name: misc-line-endings
description: Git の CRLF 警告への対応
metadata:
  type: reference
---

git add のたびに「LF will be replaced by CRLF」と出ていたので、core.autocrlf を input に変えた（2026年9月）。
.gs ファイルは clasp pull 時に LF で落ちてくる。
設定は git config --global で入れた。
