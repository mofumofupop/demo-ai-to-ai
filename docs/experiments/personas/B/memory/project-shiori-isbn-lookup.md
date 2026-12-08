---
name: project-shiori-isbn-lookup
description: 「しおり」の ISBN 検索で書誌は取れるが、表紙画像が3割ほど欠ける
metadata:
  type: project
---

「しおり」では ISBN から openBD で書誌を取り、なければ国立国会図書館サーチ API に落とす（[[reference-shiori-apis]]）。
登録済み31冊のうち9冊で表紙画像が取れない。主に2000年以前の本。
**Why:** 一覧画面が表紙のグリッド表示なので、欠けると目立つ。
**How to apply:** 表紙なしの代替表示（題名を縦書きで出す案）は作りかけで止まっている。デザインは2案のまま決まっていない。
