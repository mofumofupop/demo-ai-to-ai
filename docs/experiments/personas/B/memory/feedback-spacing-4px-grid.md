---
name: feedback-spacing-4px-grid
description: 余白は4pxグリッドのトークンだけ。生の px 値を書かない
metadata:
  type: feedback
---

余白は `space` トークン（4, 8, 12, 16, 24, 32, 48, 64px の8段階）だけを使う。`padding: 10px` のような生の値は書かない。
Stylelint の独自ルール `ds/no-raw-spacing` で error にしてある。1px のボーダーだけは例外。
**Why:** デザイナーの Figma 側も同じ8段階で組んでいるため、ずれると実装と画面が一致しなくなる。
**How to apply:** Claude のコードに生の px があれば、近いトークンに置き換えてから出す。関連 [[feedback-vanilla-extract]]。
