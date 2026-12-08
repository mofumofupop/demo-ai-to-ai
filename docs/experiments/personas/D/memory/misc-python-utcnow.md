---
name: misc-python-utcnow
description: datetime.utcnow() の非推奨警告
metadata:
  type: reference
---

Python 3.12 以降、datetime.utcnow() は DeprecationWarning を出す。
置き換えは datetime.now(timezone.utc)。返り値が aware になるので、naive の値と比べると TypeError になる。
pandas の Timestamp.utcnow() は別物で、こちらは警告が出ない。
