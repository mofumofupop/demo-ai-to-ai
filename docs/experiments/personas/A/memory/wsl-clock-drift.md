---
name: wsl-clock-drift
description: スリープ復帰後に WSL の時刻がずれる
metadata:
  type: project
---

Windows のスリープ復帰後、WSL2 の時刻が数分ずれることがある。
sudo hwclock -s で直る。
git のコミット時刻が未来になったことが1回あった。
