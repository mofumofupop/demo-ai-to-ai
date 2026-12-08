---
name: project-shiori-quote-feature
description: 「しおり」に本の中の一文を記録する機能を付けた
metadata:
  type: project
---

2026-08 に「しおり」へ、本の中の一文をページ番号付きで記録する「抜き書き」機能を付けた。現在の登録は86件。
86件のうち、読了した本からのものは9件で、残りは読みかけの本から。
**Why:** ユーザーの説明では「あとで検索できるように」。全文検索は Pagefind で実装した。
**How to apply:** 抜き書きのデータ構造（`quotes.json`: bookId / page / text / createdAt）は変えない約束。関連 [[project-shiori-rewrites]]。
