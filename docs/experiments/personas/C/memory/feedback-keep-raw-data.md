---
name: feedback-keep-raw-data
description: 観測とフォームの元データは上書きせず、加工は別シートで
metadata:
  type: feedback
---

巣穴データの元 CSV とフォームの回答シートは上書きしない。加工は raw_ を付けない別シートか別ファイルで行う。
2019年に表計算ソフトで並べ替えて列がずれ、半年分を紙のノートから打ち直したことがある。
**Why:** 紙の野帳と照合できる状態を残すため。
**How to apply:** スクリプトが元データに書き込むコードを含む場合は、実行前に必ず指摘する。関連：[[reference-burrow-csv]]。
