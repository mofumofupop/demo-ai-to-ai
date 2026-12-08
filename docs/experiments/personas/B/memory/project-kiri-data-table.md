---
name: project-kiri-data-table
description: kiri のデータテーブルで仮想スクロール時に行の高さがずれる
metadata:
  type: project
---

kiri の物件一覧用 `DataTable` に TanStack Virtual を入れたところ、1万行を超えるとスクロール位置と行の高さがずれる。2026-11 から未解決。
原因は行内の画像サムネイル（遅延読み込み）が後から高さを変えるためと見ている。`estimateSize` を 72px にしても直らない。
**Why:** kiri からは「12月中に5万件表示できるように」と依頼されている。
**How to apply:** 次はサムネイルの領域を `aspect-ratio` で先に確保する案を試す。
