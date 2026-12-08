---
name: misc-rider-cache-path
description: Rider のキャッシュの場所
metadata:
  type: reference
---

Rider のキャッシュは %LOCALAPPDATA%\JetBrains\Rider2026.2 にある。
2026年10月、Cドライブの空きが足りなくなったときに、ここから12GB消した。消したあとの初回のインデックスに約6分かかった。
Unity 側のシェーダーキャッシュは Library/ShaderCache にあり、こちらは消していない。
