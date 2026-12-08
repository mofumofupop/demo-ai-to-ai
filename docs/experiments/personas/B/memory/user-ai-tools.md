---
name: user-ai-tools
description: 開発に Claude Code を使っている。使い方の決まり
metadata:
  type: user
---

ユーザーは2025年秋から Claude Code を開発に使っている。主な用途は Storybook のストーリー下書き、ESLint カスタムルールのテスト作成、型エラーの調査。
コンポーネント本体のスタイルは自分で書き、Claude には触らせない範囲として各リポジトリの CLAUDE.md に `src/tokens/` を書いてある。
Claude の出したコードもトークン外の値が入っていれば差し戻す（[[feedback-spacing-4px-grid]]）。
