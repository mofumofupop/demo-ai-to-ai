---
name: feedback-no-score-display
description: 生徒が自分や他人の点数を見られる仕組みは作らない
metadata:
  type: feedback
---

生徒向けに点数や順位を表示する機能は作らない。フォームの「テスト」モードもオフにしている。
提出状況のシートも教員だけが見られる共有設定にしている（[[project-summary-dashboard]]）。
**Why:** 点数を見せた年は、次のレポートで点の取れる書き方に寄せる生徒が増えたため。
**How to apply:** 共有設定を変えるコードを書くときは、閲覧者に生徒のドメインを含めない。
