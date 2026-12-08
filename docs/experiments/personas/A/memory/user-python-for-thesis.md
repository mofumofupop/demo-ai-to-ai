---
name: user-python-for-thesis
description: 卒研のコード環境
metadata:
  type: user
---

卒研のコードは Python 3.12 で書いている。主なライブラリは OpenCV 4.10、colour-science、NumPy。
環境は venv（[[misc-python-venv-path]]）。エディタは Rider ではなく VS Code を使う。
共用GPUサーバーでは同じ requirements.txt から環境を作っている（[[user-thesis-lab]]）。
