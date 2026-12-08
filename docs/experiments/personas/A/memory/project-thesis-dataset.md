---
name: project-thesis-dataset
description: 卒研用の水中画像データ
metadata:
  type: project
---

卒研用の水中画像は、城ヶ島と観音崎で撮った412枚。そのうち96枚にカラーチェッカーを写し込んである。水深は撮影時に手書きでメモし、あとで EXIF の UserComment に入れた。
**Why:** 補正の正解を作るには、同じ画像の中に色票が必要なため。
**How to apply:** 学習用と評価用は撮影日で分ける（評価用は2026年9月以降の撮影分）。カメラは [[user-field-camera]]。
