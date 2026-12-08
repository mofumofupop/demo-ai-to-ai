---
name: project-tide-simulation
description: 潮位表データによる潮の満ち引きの再現
metadata:
  type: project
---

潮だまりの水位は、気象庁の潮位表（油壺）の毎時潮位を読み込んで再現している。2026年分の8,760件を ScriptableObject に入れ、ゲーム内1分を実時間1時間として進める。
毎時の値を線形補間すると満潮・干潮の前後で水位がカクつくので、3次スプライン補間に替えるか決めかねていて止まっている。
**Why:** ユーザーいわく「潮位は潮位表と1cmもずれないようにしたい」。
**How to apply:** データ元は [[feedback-tide-data-jma-only]]、観測点は [[reference-aburatsubo-station]]。単位は cm（潮位表基準面）のまま扱う。
