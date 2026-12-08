---
name: misc-sheet-timezone
description: 回答シートのタイムゾーンが GMT になっていた
metadata:
  type: reference
---

2026年10月、去年作った回答シートのタイムゾーンが GMT のままで、提出時刻が9時間ずれていた。
ファイル → 設定 → タイムゾーンで GMT+09:00 Tokyo に直した。appsscript.json の timeZone も Asia/Tokyo。
新しいシートを作るときは最初にタイムゾーンを確認する。
