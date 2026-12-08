---
name: stdlib-first
description: 依存を増やさない、標準ライブラリを優先する
metadata:
  type: feedback
---

Go では標準ライブラリで済むなら外部パッケージを入れない。
ぽちぽちの go.mod の直接依存は4個だけ。
**How to apply:** 外部パッケージを提案するときは、標準で書いた場合の行数と比べる。
