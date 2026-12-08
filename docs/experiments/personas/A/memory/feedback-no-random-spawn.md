---
name: feedback-no-random-spawn
description: 生き物の配置にランダムを使わない
metadata:
  type: feedback
---

生き物の配置に Random を使わない。観察記録（どの岩の下に何がいたか）をもとにした配置テーブルから置く。2026年の観察記録は11回分。
**Why:** ユーザーいわく「その場所にいる生き物はだいたい決まっている」。
**How to apply:** 配置テーブルは潮位（[[project-tide-simulation]]）と時刻で引く形にする。
