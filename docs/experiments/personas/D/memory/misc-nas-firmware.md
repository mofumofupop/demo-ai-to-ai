---
name: misc-nas-firmware
description: NAS のファームウェア更新後に SMB1 が無効になった
metadata:
  type: reference
---

2026年9月の NAS ファームウェア更新（7.2.2）で SMB1 が既定で無効になった。
古い複合機のスキャン保存先が NAS だったため、スキャンが保存されなくなった。
複合機側を SMB2 対応のファーム 3.40 に上げて解決。
