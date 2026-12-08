---
name: bot-rate-limit
description: イベント告知のたびに Discord の rate limit に当たる
metadata:
  type: project
---

ぽちぽちが Discord API の rate limit(HTTP 429)に週1回ほど当たる。
起きるのは決まってイベント告知で、全員に一斉に DM を送るとき。
送信を遅らせるキューを作るか、告知の仕組みを変えるかで止まっている。
