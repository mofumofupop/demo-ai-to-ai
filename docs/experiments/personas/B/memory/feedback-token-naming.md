---
name: feedback-token-naming
description: デザイントークンの名前は category.role.state の3階層、略語なし
metadata:
  type: feedback
---

トークン名は `category.role.state` の3階層で付ける（例: `color.surface.raised`、`color.text.disabled`）。`bg`・`fg`・`sec` などの略語は使わない。
この命名規則は 2026-10-14 に buna のカラートークン42個について、ユーザーが半日かけて決めた。その間ほかの作業はしていない。
**Why:** Figma と CSS とで名前がずれると、同期スクリプトが通らなくなるため（[[project-buna-figma-sync]]）。
**How to apply:** Claude がトークン名を提案するときはこの3階層に合わせ、命名の代案は出さない。
