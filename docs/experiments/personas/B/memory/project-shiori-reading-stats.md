---
name: project-shiori-reading-stats
description: 「しおり」の統計画面に実データを入れたら、2026年の読了は4冊だった
metadata:
  type: project
---

2026-11-20 に「しおり」の統計画面を実データで確認したところ、2026年の読了は4冊（登録は31冊、うち27冊が「読みかけ」）。2025年も読了4冊。
月別の棒グラフはY軸が0〜1になり目盛りが潰れたので、Y軸の最大値を最低10に固定した。
**Why:** ユーザーの説明では「データが少ないとグラフの見た目の確認ができない」ため。
**How to apply:** 統計画面の表示確認には `seed/demo-books.json`（架空の120冊）を使う。実データは `data/books.json`。関連 [[project-shiori-rewrites]]。
