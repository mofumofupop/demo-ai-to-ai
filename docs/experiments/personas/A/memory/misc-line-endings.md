---
name: misc-line-endings
description: 改行コードの設定
metadata:
  type: reference
---

git config core.autocrlf は false にしている。.gitattributes で *.cs、*.shader、*.hlsl を eol=lf に固定。
2026年5月に、CRLF のファイルが3つ混ざって差分全体が変更扱いになったことがある。
*.png と *.psd は .gitattributes で binary 扱いにしてある。
