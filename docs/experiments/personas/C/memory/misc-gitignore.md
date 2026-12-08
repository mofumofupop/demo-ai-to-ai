---
name: misc-gitignore
description: .clasp.json と書き出した CSV を除外
metadata:
  type: reference
---

.gitignore には .clasp.json、node_modules/、export/*.csv を入れている。
export/ フォルダ自体は .gitkeep で残している。
.DS_Store と Thumbs.db も念のため入れた。
