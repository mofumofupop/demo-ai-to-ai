---
name: git-autocrlf
description: git の autocrlf の設定
metadata:
  type: project
---

WSL 側の git は core.autocrlf=input にしている。
Windows 側の git は使わない。
2026年4月に CRLF が混ざって差分が全行になったことがある。
