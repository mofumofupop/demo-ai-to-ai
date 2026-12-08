---
name: project-save-data-format
description: セーブデータの中身と置き場所
metadata:
  type: project
---

セーブデータは JsonUtility で書き出している。中身は図鑑の発見フラグ（32種なので uint 1つ）と、最後に遊んだゲーム内日時の2つだけ。
置き場所は Application.persistentDataPath/save.json。2026年11月に、書き込み途中で落ちたときのために一時ファイル経由の書き込みに変えた。
**Why:** ユーザーの環境で、一度だけ 0 バイトの save.json ができたため。
**How to apply:** 項目を足すときは version フィールドを上げる。
