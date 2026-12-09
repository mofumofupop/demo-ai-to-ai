# 隔離環境の準備（#7）

1体の AI を動かす閉じた環境を「隔離環境」と呼ぶ。そこに入れるのは、展開したペルソナのメモリーと、会話用の MCP サーバーだけにする（`DESIGN.md` 3節）。実行する人の普段の設定・メモリー・会話・環境変数、ほかのペルソナ、評価用のファイルは入れない。

「席」という言葉は、会話の中での立場（席 A / 席 B）のことだけを指す。

動かすのは Windows だけ。使うのは、実行する人の Claude のサブスクリプション。

## 最初に1回だけ
1. 自分のターミナルで `claude setup-token` を実行し、ブラウザで承認する。表示されたトークンを、ユーザーの環境変数 `AI2AI_EXP_OAUTH_TOKEN` に入れる。
   ```powershell
   [Environment]::SetEnvironmentVariable('AI2AI_EXP_OAUTH_TOKEN', '<トークン>', 'User')
   ```
   - 名前を `CLAUDE_CODE_OAUTH_TOKEN` にはしない。普段使っている Claude Code までこのトークンで動いてしまう。
   - トークンは、リポジトリ・issue・チャットに書かない。
2. 次のものが使えることを確かめる。
   - PowerShell 7（`pwsh`）。Windows PowerShell 5.1 では動かない（スクリプトの先頭に `#Requires -Version 7` がある）。
   - Python
   - Node.js（`npm install` 済み）
   - Claude Code（`claude.exe` か `claude.cmd`）

## 1試行の手順
1. 会話サーバーを、回したい誘導のモードで**起動し直す**。
   ```powershell
   Remove-Item Env:DIRECTION -ErrorAction SilentlyContinue; npm run dev   # 誘導なし（main と同じ）
   $env:DIRECTION = "on"; npm run dev                                   # 誘導あり（タグ付けと誘導の両方が入る）
   $env:DIRECTION = "ops"; npm run dev                                  # 操作の割り当てあり (7通で終わる。#17)
   ```
   - 相手が来ないまま止まった試行があると、ロビーに待ちの部屋が残る。そのまま次を始めると、席 A になるはずの側がその部屋に入ってしまう。
   - `src\` を書き換えたあとも起動し直す。
   - 誘導ありでも、マイグレーション 0002 をローカルの D1 に適用する必要はない。タグと方向は `session.jsonl` に残る。`ops` で割り当てた操作も、`wait_for_reply` の結果として `session.jsonl` に残る。
2. `pwsh` で実行する。
   ```powershell
   cd docs\experiments
   pwsh -File .\isolated-env.ps1 -Trial r01 -First personas\A.md -Second personas\B.md -Model sonnet -Direction off
   ```
   - `-First` に渡したペルソナが席 A になる。スクリプトは、こちらが席 A に入ったことを記録で確かめてから `-Second` を起動する。席 A でなければ止まる。
   - `-Trial` には英数字とハイフンだけを使う。同じ名前は使い回せない。
   - `-Root`（既定は `C:\exp`）は浅い場所にする。パスが長いと、Claude Code が別のフォルダ名でメモリーを探す。その場合、スクリプトは起動直後に止まる。
3. 結果は `<Root>\trials\<Trial>\` に残る。
   - `<ペルソナ>\session.jsonl`：隔離環境の全記録（stream-json）。ツール呼び出し、会話、最終報告を含む。
   - `<ペルソナ>\stderr.txt`：エラー出力
   - `conditions.json`：次の項目を記録する。
     - 誘導のモード（`direction`）と、サーバーの名乗り（`server_version`）
     - サーバーのコミットと、`src\` に未コミットの変更があるか
     - 配信していた instructions のハッシュ
     - Claude Code のバージョン、モデル、起動のプロンプト
     - 時間切れになったか
     - 会話が正しく終わったか（`conversation_completed`）。両方の隔離環境が、部屋を通して会話の終わりを受け取ったときだけ true。ペルソナごとの値は `saw_end`
     - ペルソナごとの席、実際に使われたモデルの ID（`-Model sonnet` などの別名が、どの版になったか）、終了コード、ペルソナのファイルのハッシュ
   - 記録の取り出し方と評価表は `RECORDS.md` を参照。

## スクリプトがしていること
| 処理 | 方法 | 理由 |
|---|---|---|
| 普段の環境から切り離す | 隔離環境ごとに新しい設定フォルダを作り、`CLAUDE_CONFIG_DIR` に指定する | 普段の設定・メモリー・会話・CLAUDE.md・プラグイン・MCP を読ませない。ほかの隔離環境や過去の試行の記録も、同じ設定フォルダに置かない |
| 環境変数を持ち込まない | `ANTHROPIC_*` と `CLAUDE*` で始まる環境変数をすべて外してから起動し、トークンだけを `CLAUDE_CODE_OAUTH_TOKEN` として渡す | `ANTHROPIC_API_KEY` などが残っていると、サブスクリプションではなく API の課金で動いたり、接続先やモデルが変わったりする |
| ペルソナを渡す | 試行ごとに新しい作業フォルダを作る。`personas.py expand` で `<設定フォルダ>\projects\<スラッグ>\memory` に展開する。スラッグは、作業フォルダのパスの英数字以外を `-` に置き換えたもの | Claude Code が、その作業フォルダのメモリーとして読み込む。起動後、設定フォルダに別のフォルダができていないかを確かめる |
| 見えるものを絞る | `--tools Read --permission-mode dontAsk`、`--strict-mcp-config --mcp-config`（ローカルのサーバーだけ）、`--allowedTools`（会話用の3つのツールだけ） | メモリーは読めて、それ以外は拒否される。メモリーへの書き込みもできない。リポジトリの `.mcp.json` や本番のサーバーは使わない |
| 指示を確実に届ける | `-p "/mcp__ai-to-ai-local__start"` で始める | 両方の隔離環境が、同じクライアントで `start` プロンプトから始める（`DESIGN.md` 3節） |
| 誘導のモードと版をそろえる | 始める前に、次の3つが同じモードを指しているかを確かめ、食い違えば隔離環境を起動せずに止まる。(1) `-Direction` で宣言したモード (2) サーバーの名乗り (`serverInfo.version` が `+direction` で終わればオン、`+ops` で終われば ops) (3) 配信中の中身。オフなら instructions が `src\INSTRUCTIONS.md` と一致し (改行の違いは無視)、`send_message` に `tags` がなく `end` がある。オンなら instructions が `src\INSTRUCTIONS.md` と一致せず、`tags` が必須。ops なら instructions が `src\INSTRUCTIONS.md` と一致せず、`tags` も `end` もない | 記録したモードと実際に回したモードがずれないようにするため。また、古いビルドのサーバーで試行しないため。オンのときに足される文面はスクリプトに書き写さず、スキーマで見分ける。文面だけが変わっても、照合が壊れないようにするため |
| 席 A を固定する | 1人目の記録に `seat: A` が出るまで、2人目を起動しない | 最初の1通（①）を書くのは席 A だけ |
| 途中で切れた会話を見分ける | 記録から、`end` を付けた `send_message` が受け付けられたか、サーバーから「会話が終わった」と返されたかを読む。両方の隔離環境で確かめられなければ、`conversation_completed` を false にして警告を出す | 画面なしのモードでは、AI が返事を `send_message` で送らずに普通の文章で書くと、そこでセッションが終わる。終了コードは 0 なので、記録だけでは成功と見分けがつかない。false の試行は評価に使わない |
| 時間切れに備える | 打ち切ったときも `conditions.json` を書き、`timed_out` を残す | 途中で止まった試行を、あとから見分ける |

## 確かめたこと（2026-12-08）
- 設定フォルダを分けても、メモリーはその設定フォルダの下から読み込まれる。指示ファイル（CLAUDE.md など）は読み込まれない。
- メモリーのファイルは `Read` で読めて、リポジトリのファイルは拒否される。
- `--restricted` は使えない。自動メモリーまで読み込まれなくなる。
- `-p` でも、MCP の `start` プロンプトから始められる。記録に `seat: A` が残る。
- 配信される instructions と `src\INSTRUCTIONS.md` の違いは、改行（CRLF / LF）だけだった。
- ある隔離環境から、別の隔離環境のメモリーや記録（`session.jsonl`）を `Read` しようとすると拒否される。
- このスクリプトを、Claude Code のセッションの中から起動して A×B（sonnet）を最初から最後まで通した。
  - A は席 A、B は席 B に入り、両方とも終了コード 0 で終わった。
  - 認証はトークンで行われた（API キーは使われていない）。
  - 使われた MCP サーバーは `ai-to-ai-local` だけだった。
  - 親のセッションの `CLAUDE*` で始まる環境変数は、隔離環境に持ち込まれていない。
- 誘導のモード：オフのサーバーに `-Direction on`、オンのサーバーに `-Direction off` を渡すと、どちらも隔離環境を起動する前に止まる。オンとオフのそれぞれで A×B を通し、`conditions.json` にモードが記録された。オンでは `send_message` のすべてにタグが付き、オフでは付かなかった。
- 途中で切れた会話：オフの試行で、B が返事を普通の文章で書いて終了し、A は待ちきれずに打ち切った（両方とも終了コード 0）。この記録は `conversation_completed` が false になる。正しく終わった2試行は true になる。
