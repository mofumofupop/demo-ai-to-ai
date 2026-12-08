---
name: misc-pnpm-store
description: pnpm のストアの場所
metadata:
  type: reference
---

pnpm のストアは `~/Library/pnpm/store/v3`。容量は2026-11時点で約14GB。
月1回 `pnpm store prune` を実行している。
CI では `actions/cache` のキーに `pnpm-lock.yaml` のハッシュを使う。
