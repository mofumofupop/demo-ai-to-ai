---
name: feedback-commit-message
description: コミットメッセージは日本語。type だけ Conventional Commits の英語
metadata:
  type: feedback
---

コミットメッセージは `feat(Button): 無効状態のフォーカスリングを消さないようにする` の形。type とスコープだけ英語、本文は日本語。
1コミット1コンポーネント。トークン変更は別コミットに分ける。
**Why:** 3社ともリリースノートを changesets でコミットから作っており、日本語のまま載せるため。
**How to apply:** コミットを作るときはこの形にし、スコープにはコンポーネント名をそのまま入れる。
