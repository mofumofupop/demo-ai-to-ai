---
name: user-browser-testing
description: 動作確認は Chrome・Firefox・Safari と実機 iPhone SE 第3世代
metadata:
  type: user
---

動作確認のブラウザは Chrome・Firefox・Safari の最新版。加えて実機の iPhone SE（第3世代）と Pixel 7a で見る。
tsuga（地域金融系アプリ）は利用者の高齢層が多いので、iOS の「さらに大きな文字」設定で崩れないかも毎回見る。
Playwright の E2E は Chromium と WebKit の2つだけ回している（CI 時間を12分以内に収めるため）。
