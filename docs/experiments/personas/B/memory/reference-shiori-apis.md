---
name: reference-shiori-apis
description: 「しおり」で使っている書誌情報 API
metadata:
  type: reference
---

書誌の第1候補は openBD（https://api.openbd.jp/v1/get?isbn=...）。キー不要、1リクエスト最大1000件。
第2候補は国立国会図書館サーチの OpenSearch API（https://ndlsearch.ndl.go.jp/api/opensearch）。応答は XML。
取得結果は `data/cache/isbn/` に JSON で保存し、同じ ISBN は再取得しない。関連 [[project-shiori-isbn-lookup]]。
