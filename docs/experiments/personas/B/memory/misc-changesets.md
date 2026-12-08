---
name: misc-changesets
description: changesets の設定と運用
metadata:
  type: reference
---

リリースは changesets で管理。`.changeset/config.json` は `access: "restricted"`、`baseBranch: "main"`。
パッケージは各社の GitHub Packages に公開し、スコープは `@kiri`、`@tsuga`、`@buna`。
バージョンは 0.x のまま（kiri 0.42.0、2026-12 時点）。
