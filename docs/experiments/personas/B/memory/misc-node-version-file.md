---
name: misc-node-version-file
description: Node のバージョン指定は package.json の volta 欄
metadata:
  type: reference
---

Node のバージョンは package.json の `"volta": { "node": "22.11.0", "pnpm": "9.12.3" }` で固定。
CI 側は `.nvmrc` にも同じ `22.11.0` を書いている（actions/setup-node 用）。
上げるときは両方を同じコミットで変える。
