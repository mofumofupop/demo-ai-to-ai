---
name: misc-clasp-cache-path
description: clasp の認証情報はユーザーディレクトリの .clasprc.json
metadata:
  type: reference
---

clasp のログイン情報は C:\Users\<ユーザー>\.clasprc.json に保存される。
プロジェクトごとの設定は .clasp.json で、rootDir は src にしてある。
.clasp.json は scriptId を含むので Git に入れていない（[[misc-gitignore]]）。
