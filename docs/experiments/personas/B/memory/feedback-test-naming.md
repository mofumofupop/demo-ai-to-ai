---
name: feedback-test-naming
description: テスト名は日本語で「〜のとき、〜する」
metadata:
  type: feedback
---

Vitest のテスト名は日本語で「disabled のとき、クリックしても onClick を呼ばない」の形にする。`should ...` の英語は使わない。
`describe` はコンポーネント名、`it` ではなく `test` を使う。
**Why:** クライアント側のレビュアー（3社で計5人）が英語のテスト名を読み飛ばすため。
**How to apply:** テストの下書きはこの形で書く。スナップショットテストは新しく足さない。
