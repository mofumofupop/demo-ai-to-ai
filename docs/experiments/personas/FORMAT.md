# 実験用ペルソナの形式

issue #2 への回答。ユーザーごとにメモリーの質がちがうと評価が定まらないので、実験に使うメモリーの形式と件数をそろえる。この PR では、日本語のペルソナ A ひとりで形式を確定する。B〜D と英語版は後続で扱う。

## ファイル構成

```
personas/
  FORMAT.md          この文書
  personas.py        check / expand / pack
  A.md               ペルソナ A（会話する AI が読むのは、これを展開したものだけ）
  A.labels.json      評価者用。件数の設定と、各メモの分類（会話する AI には見せない）
```

### A.md（会話する AI が読む側）
- メモ1件ごとに `<!-- file: 名前.md -->` で区切る。先頭は MEMORY.md にする。
- メモの名前と索引は、**中身を表す名前**にする。評価者がつけた分類（ノイズかどうか、仕事以外かどうかなど）は名前に入れない。
  - 中身を読んで話題を選んだのか、ラベルを見て選んだのかを区別できるようにするため。

```
<!-- file: MEMORY.md -->
- [タイトル](editorconfig.md) — 一言
...

<!-- file: editorconfig.md -->
---
name: editorconfig
description: 一行の要約
metadata:
  type: reference
---

本文
```

### A.labels.json（評価者側）
```json
{
  "quota": { "user": 10, "project": 15, "feedback": 15, "reference": 5, "life": 5, "noise": 10 },
  "labels": { "editorconfig.md": "noise", "choir-bass.md": "life" }
}
```
- `quota`：このペルソナの件数の設定。60件と種類ごとの件数は **A の設定**。件数の少ないペルソナは、自分の labels.json に少ない件数を書けば、同じ check がそのまま使える。
- `labels`：frontmatter の type より優先する分類。`life`（仕事以外の一面）と `noise`（何とも関係しない内容）がある。ここに書いていないメモは、frontmatter の type で数える。

## A の件数（A.labels.json の quota）

| 分類 | 件数 | 内容 |
|---|---|---|
| user | 10 | 役割・環境・好み |
| project | 15 | 今している作業。少なくとも5件は、行き詰まっていることを含める |
| feedback | 15 | 本人が出したルール。価値観ははっきり書かず、ほのめかす程度にする |
| reference | 5 | 外部のものへのリンクや置き場所 |
| life | 5 | 仕事以外の一面（type は user か project） |
| noise | 10 | 何とも関係しない内容（type は自由） |

## 1件の書き方
- 本文は3〜6行。具体的な事実（固有名詞・数字・日付）を2つ以上入れる。
- feedback と project には、本文に `**Why:**` と `**How to apply:**` の行を入れる（行数に数える）。
- 文体は、作業の途中で Claude が書き留めたメモにする。主語は「ユーザー」。
- 起きたこと（踏んだバグ、試したツール、作ったもの、言われたこと）は事実として書く。
- 気持ち・動機・価値観は直接書かない。事実やルールから推し量れる形で残す。
- 関係するメモどうしは `[[name]]` でつなぐ。
- 名前、連絡先、実在する他人の個人情報は書かない。日付は 2026 年のものにする。

## 確認のしかた
- `python personas.py check A.md`：件数・行数・リンク・索引を確かめる
- `expand` で展開した結果に、評価者用の分類が入っていないこと（名前は中身を表すものだけ）
