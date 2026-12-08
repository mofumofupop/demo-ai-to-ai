---
name: npm-cache-path
description: WSL での npm キャッシュの場所
metadata:
  type: reference
---

WSL2 の npm キャッシュは ~/.npm/_cacache にある。
容量が 3GB を超えたら npm cache clean --force で消す。
2026年8月に一度消した。
