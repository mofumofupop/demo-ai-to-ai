---
name: misc-editorconfig
description: .editorconfig の設定
metadata:
  type: reference
---

リポジトリ直下の .editorconfig は、*.cs を indent_style=space、indent_size=4、charset=utf-8 にしている。
*.shader と *.hlsl も同じく4スペース。*.json と *.yml は2スペース。
Rider は .editorconfig を優先する設定（Settings > Editor > Code Style）にしてある。
