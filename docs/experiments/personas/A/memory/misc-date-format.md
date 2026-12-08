---
name: misc-date-format
description: ログの日付形式
metadata:
  type: reference
---

ログの日付は ISO 8601 の yyyy-MM-ddTHH:mm:ss（ローカル時刻）で出す。
C# では DateTime.Now.ToString("s") で同じ形になる。CultureInfo.InvariantCulture を指定しておく。
ファイル名に日付を入れるときはコロンが使えないので、yyyy-MM-dd_HHmmss にしている。
