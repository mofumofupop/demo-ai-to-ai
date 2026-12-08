---
name: project-tsuga-a11y-audit
description: tsuga のアクセシビリティ監査。axe-core の違反を23件から4件に減らした
metadata:
  type: project
---

tsuga の全ストーリーに `@storybook/addon-a11y`（axe-core）を CI で回すようにした。2026-09 時点の違反23件を、11月末までに4件まで減らした。
残り4件はすべてクライアントのブランド色（オレンジ #F5A623）上の白文字。
**Why:** tsuga は金融系で、2027年度に外部のアクセシビリティ診断を受ける予定。
**How to apply:** 残り4件はブランド色の側を濃くする案で交渉中（[[feedback-contrast-ratio]]）。違反を `disable` で黙らせる案は出さない。
