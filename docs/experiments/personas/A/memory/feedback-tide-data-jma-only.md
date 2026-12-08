---
name: feedback-tide-data-jma-only
description: 潮位データの出どころ
metadata:
  type: feedback
---

潮位は気象庁の潮位表の推算値だけを使う。潮汐アプリの値や海外の潮汐 API は使わない。
2026年4月に試した海外 API の値は、基準面が違って最大で12cmずれていた。
**Why:** ユーザーいわく「基準がそろっていないと比べられない」。
**How to apply:** データの取り方は [[reference-jma-tide-table]] を参照する。
