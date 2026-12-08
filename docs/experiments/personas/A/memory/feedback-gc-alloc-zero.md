---
name: feedback-gc-alloc-zero
description: 毎フレームの GC Alloc を 0 に保つルール
metadata:
  type: feedback
---

Profiler で見る毎フレームの GC Alloc は 0 B を保つ。2026年7月、生き物のスポーン処理で 1.2KB/フレームの割り当てが出て、LINQ を外してオブジェクトプールに書き換えた。
**Why:** ユーザーいわく「研究室の内蔵GPUのノートでもカクつかないように」。
**How to apply:** Update の中で LINQ・文字列連結・boxing を使わない。渡す前に Deep Profile で 0 B を確認する（[[feedback-profile-before-commit]]）。
