---
name: feedback-keep-old-notation
description: 過去データの表記ゆれは修正せず、注記列で対応
metadata:
  type: feedback
---

巣穴データの初期（2014〜2016年）は潮位が「大潮」「おおしお」「大」と表記ゆれがあるが、元の値は直さない。
正規化した値は tide_norm 列を別に追加して入れる。
**Why:** 野帳に書かれた表記と一致させておくため。
**How to apply:** 正規化のルールは辞書として Normalize.gs に分けて置いている。
