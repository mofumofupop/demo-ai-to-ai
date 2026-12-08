---
name: feedback-storybook-dont-examples
description: Storybook には「やってはいけない例」を中心に書く
metadata:
  type: feedback
---

Storybook の各コンポーネントには「Don't」ストーリーを中心に書く。kiri の Button は Don't が7本、Do は1本。3社平均で Don't 5本に対して Do 1本。
Don't ストーリーは赤枠と「このように使わないでください」の注記を付け、`tags: ['dont']` で分類する。
**Why:** ユーザーの説明では「正しい例は1つで足りるが、間違え方は何通りもある」ため。
**How to apply:** 新しいコンポーネントのストーリー下書きを頼まれたら、Don't を先に3本以上書く。使い方の推奨例を増やす提案はしない。
