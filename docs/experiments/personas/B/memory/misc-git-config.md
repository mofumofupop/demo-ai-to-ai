---
name: misc-git-config
description: git のグローバル設定
metadata:
  type: reference
---

git のグローバル設定は `pull.rebase = true`、`init.defaultBranch = main`、`core.autocrlf = input`。
署名は SSH 鍵（`~/.ssh/id_ed25519_sign`）で、`commit.gpgsign = true`。
`.gitignore_global` に `.DS_Store` と `*.local` を入れている。
