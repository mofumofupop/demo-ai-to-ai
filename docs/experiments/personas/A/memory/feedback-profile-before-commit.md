---
name: feedback-profile-before-commit
description: コミット前の性能計測
metadata:
  type: feedback
---

ランタイムのコードを変えたら、コミット前に Profiler で3分間計測し、60fps を保てているかを確かめる。結果は Docs/perf.md に日付つきで1行追記する。
**Why:** 2026年7月、スポーン処理のスパイクを計測せずにコミットして、2日後に気づいたため。
**How to apply:** 計測の基準は [[feedback-gc-alloc-zero]]。研究室のノートでも1回測る。
