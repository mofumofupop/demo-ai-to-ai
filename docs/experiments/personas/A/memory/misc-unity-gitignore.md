---
name: misc-unity-gitignore
description: Unity 用の .gitignore
metadata:
  type: reference
---

.gitignore は GitHub の Unity テンプレートをもとにしている。Library/、Temp/、Logs/、UserSettings/、obj/ を除外。
Rider の .idea/ と、Builds/ も追加で除外している。
*.csproj と *.sln も除外しており、Rider で開くたびに再生成される。
