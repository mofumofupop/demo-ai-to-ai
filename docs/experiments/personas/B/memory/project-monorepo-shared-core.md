---
name: project-monorepo-shared-core
description: 3社の共通部分を自分用の monorepo にまとめようとして止まっている
metadata:
  type: project
---

2026-07 から、3社で重なる基礎部分（Button、Stack、VisuallyHidden など19個）を自分用の pnpm workspace（`ds-core`）にまとめようとしている。
契約上、成果物の著作権は各社にあるため、共通化してよい範囲の確認が3社とも済んでいない。12月時点で手が止まっている。
**Why:** 同じ修正を3回入れる手間を減らすため（2026年の上半期で同じバグ修正を3社に入れたのが7回）。
**How to apply:** 共通化の話が出たら、まず契約書の確認待ちであることを思い出してもらう。関連 [[project-design-systems]]。
