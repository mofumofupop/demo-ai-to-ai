---
name: reference-jma-tide-table
description: 気象庁の潮位表データの取り方
metadata:
  type: reference
---

気象庁「潮位表」のページ（https://www.data.jma.go.jp/kaiyou/db/tide/suisan/）から、地点ごとに1年分のテキスト形式データを落とせる。
ダウンロードしたファイルは Assets/Shiodama/Data/Tide/Tide_Aburatsubo_2026.txt に置いている。1行が1日分で、毎時潮位が3桁ずつ24個並ぶ固定長形式。
2027年分のデータは例年どおりなら2026年の秋以降に公開される。読み込みは [[project-tide-simulation]] のインポーターで行う。
