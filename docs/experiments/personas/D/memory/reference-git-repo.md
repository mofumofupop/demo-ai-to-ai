---
name: reference-git-repo
description: ロガーと集計スクリプトのリポジトリの置き場所
metadata:
  type: reference
---

ロガー一式は NAS 上の Gitea にある：http://nas.local:3001/brew/fv-logger（ブランチは main のみ）。
各 Pi には /opt/fv-logger に clone してあり、更新は git pull と systemctl restart logger で行う。
集計用の notebook は別リポジトリ brew/analysis。
