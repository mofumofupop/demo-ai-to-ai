<!-- file: MEMORY.md -->
- [フリーランスのフロントエンド](role-freelance-frontend.md) — 受託デザインシステム3社、TypeScript + React
- [独立前の経歴](career-background.md) — 東京のWeb制作会社に4年
- [長野の築70年の家](nagano-old-house.md) — 2025年4月に移住、木造平屋の借家
- [回線と Wi-Fi](network-setup.md) — 光は2026年3月開通、中継機2台
- [開発環境](dev-environment.md) — MacBook Air M3、VS Code、pnpm 9、Node 22
- [作業時間](work-hours.md) — 朝5時〜11時、返信は1日1回
- [打ち合わせはテキストだけ](text-only-meetings.md) — Zoom・電話なし、定例も Slack
- [見積もりの出し方](let-client-decide-estimate.md) — 時間の幅だけ書き、金額は相手が決める
- [デザインシステム3社](design-systems.md) — kiri / tsuga / buna、計212コンポーネント
- [3社のリポジトリと Storybook](client-storybooks.md) — 置き場所と権限
- [Claude Code の使い方](ai-tools.md) — 任せる範囲と触らせない範囲
- [tsconfig の厳しさ](typescript-strict.md) — strict + noUncheckedIndexedAccess
- [トークンの命名](token-naming.md) — category.role.state の3階層
- [余白は4pxグリッド](spacing-4px-grid.md) — 生の px を書かない
- [スタイルは vanilla-extract](vanilla-extract.md) — Tailwind は提案しない
- [コントラスト比 4.5:1](contrast-ratio.md) — 例外を作らない
- [コントラストの確認ツール](contrast-tools.md) — WebAIM、Stark、CI スクリプト
- [tsuga のアクセシビリティ監査](tsuga-a11y-audit.md) — 違反23件→4件
- [フォーカスリング](focus-ring.md) — 2px solid + 2px offset
- [ダークモードの配色](darkmode-palette.md) — 3社で同じ値になっていた
- [Storybook の Don't 例](storybook-dont-examples.md) — Don't 5本に Do 1本
- [Storybook 8 への移行](storybook-8-migration.md) — tsuga の play 関数で停止中
- [ビジュアルリグレッション](visual-regression.md) — Chromatic から reg-suit へ検討
- [lint は error だけ](eslint-error-only.md) — warn を使わない
- [「ルールが多すぎる」](client-feedback-rules.md) — tsuga の指摘、整理が止まっている
- [DS Rules データベース](ds-rules-notion.md) — Notion に計126件
- [buna の Figma 同期](buna-figma-sync.md) — Figma Variables → Style Dictionary 4
- [kiri のデータテーブル](kiri-data-table.md) — 仮想スクロールで行の高さがずれる
- [kiri の DatePicker 和暦](kiri-date-picker.md) — 令和・平成表示
- [tsuga のアイコンスプライト](icon-sprite.md) — 164個を1枚に
- [共通部分の monorepo](monorepo-shared-core.md) — 契約確認待ちで停止
- [PR の大きさ](pr-size.md) — 300行以内
- [コミットメッセージ](commit-message.md) — 日本語、type だけ英語
- [default export 禁止](no-default-export.md) — named export のみ
- [テスト名](test-naming.md) — 日本語で「〜のとき、〜する」
- [ボタン文言](button-copy.md) — 動詞の終止形
- [ブラウザ確認](browser-testing.md) — 3ブラウザと実機2台
- [VS Code のキーボード操作](keyboard-shortcuts.md) — スニペット dscomp
- [「しおり」の作り直し](shiori-rewrites.md) — React → Svelte → Astro
- [「しおり」の決め方](shiori-claude-decides.md) — 選択肢を並べず1つに決めて出す
- [「しおり」の統計画面](shiori-reading-stats.md) — 2026年の読了数とY軸
- [「しおり」の抜き書き機能](shiori-quote-feature.md) — 本の一文を86件
- [「しおり」の ISBN 検索](shiori-isbn-lookup.md) — 表紙が9冊欠ける
- [書誌 API](shiori-apis.md) — openBD と国立国会図書館サーチ
- [市立図書館](city-library.md) — Web OPAC と貸出期限
- [図書館の延滞](library-overdue.md) — 2026年に通知7回
- [薪ストーブ](wood-stove.md) — 温度計3つ
- [薪の調達](firewood.md) — 製材所の端材、1冬5立米
- [囲碁を1日1局](go-daily-game.md) — オンライン初段
- [負けた対局のあと](go-no-review.md) — 検討画面を開かずに閉じる
- [.editorconfig](editorconfig.md) — インデント2、LF
- [Prettier の設定](prettier-config.md) — printWidth 100
- [VS Code の表示設定](vscode-settings.md) — UDEV Gothic 14px
- [git の設定](git-config.md) — rebase、SSH 署名
- [Node のバージョン指定](node-version-file.md) — volta と .nvmrc
- [pnpm のストア](pnpm-store.md) — 場所と prune
- [browserslist](browserslist.md) — 3社の指定
- [changesets](changesets.md) — GitHub Packages へ公開
- [日付の形式](date-format.md) — ISO 8601 と yyyy/MM/dd
- [CI のタイムゾーン](timezone-ci.md) — TZ=Asia/Tokyo

<!-- file: button-copy.md -->
---
name: button-copy
description: ボタン文言は「〜する」の終止形。「〜してください」は使わない
metadata:
  type: feedback
---

ボタンやメニューの文言は「保存する」「削除する」のように動詞の終止形にする。「保存」「保存してください」は使わない。
エラーメッセージは「〜できませんでした。〜してください。」の2文構成に統一する。
**Why:** 3社のコピーを揃えるため。2026-03 に tsuga で文言のばらつきが92箇所見つかった。
**How to apply:** ストーリーの例文やテストの文言もこの形で書く。

<!-- file: commit-message.md -->
---
name: commit-message
description: コミットメッセージは日本語。type だけ Conventional Commits の英語
metadata:
  type: feedback
---

コミットメッセージは `feat(Button): 無効状態のフォーカスリングを消さないようにする` の形。type とスコープだけ英語、本文は日本語。
1コミット1コンポーネント。トークン変更は別コミットに分ける。
**Why:** 3社ともリリースノートを changesets でコミットから作っており、日本語のまま載せるため。
**How to apply:** コミットを作るときはこの形にし、スコープにはコンポーネント名をそのまま入れる。

<!-- file: contrast-ratio.md -->
---
name: contrast-ratio
description: 文字と背景のコントラスト比 4.5:1 は、例外を一切作らない
metadata:
  type: feedback
---

本文テキストと背景のコントラスト比は 4.5:1 以上を必ず守る。大きい文字の 3:1 の緩和も、3社とも使っていない。
クライアントのブランド色でも例外にしない。tsuga のオレンジ #F5A623 に白文字（2.0:1）は不可として、ブランド側を #9A5B00（白文字で 5.4:1）に濃くする提案を出した。
**Why:** ユーザーの説明では「後から1つ例外を作ると、同じ理由で全部に例外が増える」から。
**How to apply:** 色の提案は必ずコントラスト比を数値で添える（[[contrast-tools]]）。4.4:1 も不可として扱う。関連 [[tsuga-a11y-audit]]。

<!-- file: eslint-error-only.md -->
---
name: eslint-error-only
description: lint ルールを追加するときは error レベルだけ。warn は使わない
metadata:
  type: feedback
---

ESLint・Stylelint のルールは `error` か `off` のどちらか。`warn` は使わない。3社の設定ファイルに warn は0個。
カスタムルールには必ず RuleTester のテストを付ける（各ルール最低5ケース）。
**Why:** warn は誰も読まないまま溜まる、と2024年の案件で経験したため（警告800件超）。
**How to apply:** ルール案を出すときは最初から error で書く。tsuga のルールが多すぎる件は [[client-feedback-rules]]。

<!-- file: focus-ring.md -->
---
name: focus-ring
description: フォーカスリングは 2px solid + 2px offset。outline: none は禁止
metadata:
  type: feedback
---

フォーカス表示は `:focus-visible` に `outline: 2px solid var(--color-focus-ring)` と `outline-offset: 2px`。`outline: none` を書くと Stylelint で error。
フォーカスリングの色も背景とのコントラスト 3:1 以上を確認する。
**Why:** tsuga の利用者にキーボード操作の人がいると、クライアントのサポート窓口から報告があったため。
**How to apply:** Don't 例に「フォーカスリングを消したボタン」を必ず入れる（[[storybook-dont-examples]]）。

<!-- file: let-client-decide-estimate.md -->
---
name: let-client-decide-estimate
description: 自分の案件の見積もりは、金額を出さずに毎回クライアントに決めてもらう
metadata:
  type: feedback
---

見積書には作業項目と想定時間の幅（例: 24〜40時間）だけを書き、単価と合計金額はクライアントに決めてもらう。3社とも、毎回この形。
2026-11 の buna の追加見積もりでも、Claude が作った金額入りの下書きから金額欄を消すよう指示された。
**Why:** ユーザーの説明では「相手の予算の事情はこちらから見えないので」。
**How to apply:** 見積もりの下書きでは金額・単価を書かない。「いくらが妥当か」も聞かれない限り言わない。関連 [[role-freelance-frontend]]。

<!-- file: no-default-export.md -->
---
name: no-default-export
description: default export は使わない。named export のみ
metadata:
  type: feedback
---

コンポーネントもユーティリティも named export のみ。`export default` は ESLint の `import/no-default-export` で error にしてある。
例外は Storybook の meta（`*.stories.tsx`）と Astro の設定ファイルの2つだけ。
**Why:** 2025年に kiri で default export のリネーム漏れによるバグが2件出たため。
**How to apply:** Claude が書くコードも named export にする。barrel ファイル（`index.ts`）は1階層だけ。

<!-- file: pr-size.md -->
---
name: pr-size
description: PR は差分300行以内。超えたら分ける
metadata:
  type: feedback
---

PR は差分300行以内（スナップショットとロックファイルを除く）。超えるときはトークン・コンポーネント・ストーリーの順に分ける。
2026-04 に tsuga へ1200行の PR を出してレビューが2週間止まったことがあり、その後に決めた。
**Why:** クライアント側のレビュアーが各社1〜2人しかいないため。
**How to apply:** 作業計画を立てるときに PR の分け方まで書く。

<!-- file: shiori-claude-decides.md -->
---
name: shiori-claude-decides
description: 「しおり」の技術選定やUI案は、選択肢を並べずに Claude が1つに決めて出す
metadata:
  type: feedback
---

「しおり」の作業では、技術選定・UI・命名を2択以上で出さない。Claude が1つに決めて、理由を1行添えて出す。
2026-09 にデプロイ先の比較表（Cloudflare Pages / Vercel / Netlify）を出したところ、そこで作業が止まり、2026-12 時点でも決まっていない。
**Why:** ユーザーの説明では「選択肢が並ぶと、その日の作業がそこで終わる」ため。
**How to apply:** 受託案件ではこの決まりは使わない（受託ではユーザーが自分で決める）。関連 [[shiori-rewrites]]、[[shiori-isbn-lookup]]。

<!-- file: spacing-4px-grid.md -->
---
name: spacing-4px-grid
description: 余白は4pxグリッドのトークンだけ。生の px 値を書かない
metadata:
  type: feedback
---

余白は `space` トークン（4, 8, 12, 16, 24, 32, 48, 64px の8段階）だけを使う。`padding: 10px` のような生の値は書かない。
Stylelint の独自ルール `ds/no-raw-spacing` で error にしてある。1px のボーダーだけは例外。
**Why:** デザイナーの Figma 側も同じ8段階で組んでいるため、ずれると実装と画面が一致しなくなる。
**How to apply:** Claude のコードに生の px があれば、近いトークンに置き換えてから出す。関連 [[vanilla-extract]]。

<!-- file: storybook-dont-examples.md -->
---
name: storybook-dont-examples
description: Storybook には「やってはいけない例」を中心に書く
metadata:
  type: feedback
---

Storybook の各コンポーネントには「Don't」ストーリーを中心に書く。kiri の Button は Don't が7本、Do は1本。3社平均で Don't 5本に対して Do 1本。
Don't ストーリーは赤枠と「このように使わないでください」の注記を付け、`tags: ['dont']` で分類する。
**Why:** ユーザーの説明では「正しい例は1つで足りるが、間違え方は何通りもある」ため。
**How to apply:** 新しいコンポーネントのストーリー下書きを頼まれたら、Don't を先に3本以上書く。使い方の推奨例を増やす提案はしない。

<!-- file: test-naming.md -->
---
name: test-naming
description: テスト名は日本語で「〜のとき、〜する」
metadata:
  type: feedback
---

Vitest のテスト名は日本語で「disabled のとき、クリックしても onClick を呼ばない」の形にする。`should ...` の英語は使わない。
`describe` はコンポーネント名、`it` ではなく `test` を使う。
**Why:** クライアント側のレビュアー（3社で計5人）が英語のテスト名を読み飛ばすため。
**How to apply:** テストの下書きはこの形で書く。スナップショットテストは新しく足さない。

<!-- file: text-only-meetings.md -->
---
name: text-only-meetings
description: 打ち合わせはテキストだけ。ビデオ会議・電話は入れない
metadata:
  type: feedback
---

クライアントとの打ち合わせは Slack のスレッドかドキュメントへのコメントだけで行う。Zoom・Google Meet・電話は3社とも契約時に「なし」と決めてある。
週次の定例も、各社 Slack の `#ds-weekly` スレッドに月曜までに書き込む形にしている。
**Why:** ユーザーの説明では「決めたことがそのまま文字で残るので、議事録がいらない」ため。
**How to apply:** 「一度話しましょう」と言われたときの返信文は、テキストで進める代案を添えて書く。返信の時間帯は [[work-hours]]。

<!-- file: token-naming.md -->
---
name: token-naming
description: デザイントークンの名前は category.role.state の3階層、略語なし
metadata:
  type: feedback
---

トークン名は `category.role.state` の3階層で付ける（例: `color.surface.raised`、`color.text.disabled`）。`bg`・`fg`・`sec` などの略語は使わない。
この命名規則は 2026-10-14 に buna のカラートークン42個について、ユーザーが半日かけて決めた。その間ほかの作業はしていない。
**Why:** Figma と CSS とで名前がずれると、同期スクリプトが通らなくなるため（[[buna-figma-sync]]）。
**How to apply:** Claude がトークン名を提案するときはこの3階層に合わせ、命名の代案は出さない。

<!-- file: vanilla-extract.md -->
---
name: vanilla-extract
description: スタイルは vanilla-extract で書く。Tailwind は提案しない
metadata:
  type: feedback
---

3社ともスタイルは vanilla-extract（`*.css.ts`）で書いている。Tailwind や CSS-in-JS（ランタイム）は提案しない。
2026-05 に Claude が Tailwind での書き方を例示したとき「クラス名にトークン以外の値を書けてしまうので不可」と返された。
**Why:** トークン以外の値を型で弾けるのが vanilla-extract の `createThemeContract` を使う理由とのこと。
**How to apply:** スタイルの例は `style({ padding: vars.space[4] })` の形で書く。関連 [[spacing-4px-grid]]。

<!-- file: firewood.md -->
---
name: firewood
description: 薪は近所の製材所の端材を買い、1冬に約5立米使う
metadata:
  type: project
---

薪は近所の製材所から端材を軽トラ1台1万円で買っている。1冬（11月〜4月）で約5立米使う。
家の北側に薪棚が2つあり、乾燥させるため1年先の分まで積んでいる。含水率計で20%以下を確認してから使う。
**Why:** 乾いていない薪は煙突に煤が付き、[[wood-stove]] の煙突温度も上がらないため。
**How to apply:** 冬場の朝の作業開始が遅れる日は、薪割りか薪の搬入をしていることが多い。

<!-- file: go-daily-game.md -->
---
name: go-daily-game
description: 囲碁は初段で、オンラインで1日1局打つ
metadata:
  type: user
---

ユーザーは囲碁がオンラインで初段。毎日11時の作業終わりに1局だけ打つ（持ち時間10分＋秒読み30秒）。
2026年の対局数は12月初めで約330局。勝率は5割前後。
対局後の扱いは [[go-no-review]]。

<!-- file: go-no-review.md -->
---
name: go-no-review
description: 負けた囲碁の対局は検討画面を開かずに閉じる
metadata:
  type: user
---

ユーザーは負けた対局を検討（振り返り）せず、終局と同時に検討画面を閉じる。直近30局の負けすべてでそうしている。
勝った対局は AI 検討を開いて、自分の好手の評価値を見ることがある（週1〜2回）。
棋譜の SGF は自動保存されているが、負け局のファイルは一度も開いていない。関連 [[go-daily-game]]。

<!-- file: library-overdue.md -->
---
name: library-overdue
description: 市立図書館から2026年に延滞通知が7回届いている
metadata:
  type: user
---

ユーザーは2026年、市立図書館から延滞通知メールを7回受け取っている（1月〜11月）。直近は11月18日、3冊で9日遅れ。
2026-07 から1か月ほど延滞による貸出停止になっていた。
Claude が「返却日をカレンダーに入れましょうか」と提案した際は「あとで」とのことで、まだ入っていない。
借りた本の記録は「しおり」には入れていない（[[shiori-reading-stats]]）。

<!-- file: wood-stove.md -->
---
name: wood-stove
description: 薪ストーブに温度計を3つ付けている
metadata:
  type: project
---

暖房は鋳物の薪ストーブ1台。ユーザーは温度計を3つ付けている：天板（磁石式）、煙突（排気温度計）、部屋の壁（デジタル、記録付き）。
天板は 250〜300℃、煙突は 150〜250℃ を保つように薪を足す。部屋の温度は5分おきに記録され、CSV を月1回書き出している。
**Why:** 煙突温度が低いままだとタールが溜まって煙突火災につながる、と大家から言われたため。
**How to apply:** 部屋温度の CSV をグラフにする作業は「しおり」と同じ Astro で作りかけ。関連 [[firewood]]、[[nagano-old-house]]。

<!-- file: browserslist.md -->
---
name: browserslist
description: 3社の browserslist の指定
metadata:
  type: reference
---

browserslist は3社とも `> 0.5% in JP, last 2 versions, not dead, iOS >= 16`。
tsuga だけ `Android >= 10` を追加している。
`npx update-browserslist-db@latest` を四半期に1回実行。

<!-- file: changesets.md -->
---
name: changesets
description: changesets の設定と運用
metadata:
  type: reference
---

リリースは changesets で管理。`.changeset/config.json` は `access: "restricted"`、`baseBranch: "main"`。
パッケージは各社の GitHub Packages に公開し、スコープは `@kiri`、`@tsuga`、`@buna`。
バージョンは 0.x のまま（kiri 0.42.0、2026-12 時点）。

<!-- file: date-format.md -->
---
name: date-format
description: 日付の内部表現は ISO 8601、表示は yyyy/MM/dd
metadata:
  type: reference
---

日付は内部では ISO 8601（`2026-12-08`）、表示は `yyyy/MM/dd`（`2026/12/08`）。
フォーマットは date-fns 4 の `format` を使い、タイムゾーンは `Asia/Tokyo` 固定。
曜日は表示する場合のみ `(月)` の形で括弧付き。

<!-- file: editorconfig.md -->
---
name: editorconfig
description: 3社共通の .editorconfig の設定
metadata:
  type: reference
---

.editorconfig は3社共通で `indent_style = space`、`indent_size = 2`、`end_of_line = lf`。
Markdown だけ `trim_trailing_whitespace = false`（行末スペース2つの改行を残すため）。
`insert_final_newline = true`。

<!-- file: git-config.md -->
---
name: git-config
description: git のグローバル設定
metadata:
  type: reference
---

git のグローバル設定は `pull.rebase = true`、`init.defaultBranch = main`、`core.autocrlf = input`。
署名は SSH 鍵（`~/.ssh/id_ed25519_sign`）で、`commit.gpgsign = true`。
`.gitignore_global` に `.DS_Store` と `*.local` を入れている。

<!-- file: node-version-file.md -->
---
name: node-version-file
description: Node のバージョン指定は package.json の volta 欄
metadata:
  type: reference
---

Node のバージョンは package.json の `"volta": { "node": "22.11.0", "pnpm": "9.12.3" }` で固定。
CI 側は `.nvmrc` にも同じ `22.11.0` を書いている（actions/setup-node 用）。
上げるときは両方を同じコミットで変える。

<!-- file: pnpm-store.md -->
---
name: pnpm-store
description: pnpm のストアの場所
metadata:
  type: reference
---

pnpm のストアは `~/Library/pnpm/store/v3`。容量は2026-11時点で約14GB。
月1回 `pnpm store prune` を実行している。
CI では `actions/cache` のキーに `pnpm-lock.yaml` のハッシュを使う。

<!-- file: prettier-config.md -->
---
name: prettier-config
description: Prettier の設定値
metadata:
  type: reference
---

Prettier 3 の設定は `printWidth: 100`、`singleQuote: true`、`trailingComma: 'all'`、`semi: true`。
`prettier-plugin-organize-imports` を3社とも入れている。
`*.css.ts` も同じ設定で整形する。

<!-- file: timezone-ci.md -->
---
name: timezone-ci
description: CI のタイムゾーン設定
metadata:
  type: reference
---

GitHub Actions の既定は UTC なので、日付を扱うテストのジョブだけ `TZ: Asia/Tokyo` を env に設定している。
ランナーは `ubuntu-24.04` 固定。
Vitest の `fakeTimers` の基準日は `2026-01-01T00:00:00+09:00`。

<!-- file: vscode-settings.md -->
---
name: vscode-settings
description: VS Code のフォントと表示設定
metadata:
  type: reference
---

VS Code のフォントは「UDEV Gothic 35NF」14px、行の高さ 1.6。
`editor.formatOnSave: true`、`files.trimTrailingWhitespace: true`。
ミニマップは非表示、ルーラーは 100 桁に1本。

<!-- file: buna-figma-sync.md -->
---
name: buna-figma-sync
description: buna の Figma Variables を Style Dictionary 4 でトークンに変換する同期スクリプト
metadata:
  type: project
---

buna では Figma Variables を REST API で取り出し、Style Dictionary 4 で CSS 変数と TS 定数に変換している。スクリプトは `scripts/sync-figma.ts`、週1回 GitHub Actions で実行。
Figma 側の変数名が `Color/Surface/Raised` 形式なので、変換時に `color.surface.raised` に直している（[[token-naming]]）。
**Why:** buna のデザイナーが2人いて、Figma 側を直接書き換えるため。
**How to apply:** 命名規則に合わない変数が来たら同期を止めて、差分をデザイナーに返す（自動で直さない）。

<!-- file: client-feedback-rules.md -->
---
name: client-feedback-rules
description: tsuga の担当者から「ルールが多すぎて使いにくい」と言われ、ルールの整理が止まっている
metadata:
  type: project
---

2026-11-12、tsuga の開発チームの担当者から Slack で「ルールが多すぎて使いにくい」と言われた。tsuga には ESLint のカスタムルールが38個、Stylelint の独自ルールが14個ある。
向こうのエンジニアが `eslint-disable` を入れた箇所は、この2か月で 61 → 143 に増えていた。減らすルールは12月時点でまだ1つも決まっていない。
**Why:** tsuga のチームに2026-10 から新人が2人入り、PR が lint で止まる回数が増えたため。
**How to apply:** 減らす候補を出すときは、disable された回数の多い順の表を作って渡す。ルールの追加方針は [[eslint-error-only]]。

<!-- file: darkmode-palette.md -->
---
name: darkmode-palette
description: ダークモードの配色を3社とも同じ値にしてしまっていた
metadata:
  type: project
---

2026-10-28、buna のダークモードをレビューしていて、背景 `#121417`・面 `#1B1E22`・本文 `#E6E8EB` が kiri・tsuga とまったく同じ値だと分かった。3社ともユーザーが作ったもの。
ブランド色以外のニュートラル12色が3社で一致している。buna の担当者からはまだ指摘されていない。
**Why:** ニュートラルは3社ともコントラスト比の検証を先に通した値から作ったため（[[contrast-ratio]]）。
**How to apply:** 差をつける方法（色相を各社のブランド色へ寄せる等）は未決。直す場合も 4.5:1 を割らない範囲で。

<!-- file: design-systems.md -->
---
name: design-systems
description: 受託デザインシステム3社分。コンポーネントは合わせて212個
metadata:
  type: project
---

受託で作っているデザインシステムは3社分：kiri（不動産ポータル）94個、tsuga（地域金融アプリ）71個、buna（EC）47個、合わせて212個のコンポーネント。
3社とも2026年度末（2027年3月）が今期の納品区切り。buna はまだ立ち上げ中で、月に5〜6個ずつ増えている。
**Why:** 3社とも「社内でUIの作り方がばらばらなので揃えたい」という依頼で始まった。
**How to apply:** 新しいコンポーネントの相談が来たら、まず他2社に同等品がないか確認してから作る（[[monorepo-shared-core]]）。

<!-- file: icon-sprite.md -->
---
name: icon-sprite
description: tsuga のアイコン164個を SVG スプライトに切り替えた
metadata:
  type: project
---

tsuga のアイコン164個を、React コンポーネント個別読み込みから SVG スプライト1枚（`icons.svg`、約48KB）に切り替えた。2026-10 完了。
初回のJSバンドルが 212KB → 171KB になった。
**Why:** tsuga の利用者は地方の回線が遅い層が多く、初回表示を短くしたいと依頼された。
**How to apply:** 新しいアイコンは `scripts/build-sprite.ts` を通して追加する。`aria-hidden` を付けない書き方は Don't 例に入っている（[[storybook-dont-examples]]）。

<!-- file: kiri-data-table.md -->
---
name: kiri-data-table
description: kiri のデータテーブルで仮想スクロール時に行の高さがずれる
metadata:
  type: project
---

kiri の物件一覧用 `DataTable` に TanStack Virtual を入れたところ、1万行を超えるとスクロール位置と行の高さがずれる。2026-11 から未解決。
原因は行内の画像サムネイル（遅延読み込み）が後から高さを変えるためと見ている。`estimateSize` を 72px にしても直らない。
**Why:** kiri からは「12月中に5万件表示できるように」と依頼されている。
**How to apply:** 次はサムネイルの領域を `aspect-ratio` で先に確保する案を試す。

<!-- file: kiri-date-picker.md -->
---
name: kiri-date-picker
description: kiri の DatePicker に和暦表示を追加
metadata:
  type: project
---

kiri の `DatePicker` に和暦（令和・平成）表示を追加した。2026-11-05 にマージ済み。
`Intl.DateTimeFormat('ja-JP-u-ca-japanese')` を使い、元年は「1年」ではなく「元年」と出すよう後処理を入れた。
**Why:** 不動産の築年の入力で、和暦で入れたい利用者が多いという kiri 側の調査（回答の約4割）。
**How to apply:** 内部の値は常に ISO 8601（[[date-format]]）、和暦は表示だけ。

<!-- file: monorepo-shared-core.md -->
---
name: monorepo-shared-core
description: 3社の共通部分を自分用の monorepo にまとめようとして止まっている
metadata:
  type: project
---

2026-07 から、3社で重なる基礎部分（Button、Stack、VisuallyHidden など19個）を自分用の pnpm workspace（`ds-core`）にまとめようとしている。
契約上、成果物の著作権は各社にあるため、共通化してよい範囲の確認が3社とも済んでいない。12月時点で手が止まっている。
**Why:** 同じ修正を3回入れる手間を減らすため（2026年の上半期で同じバグ修正を3社に入れたのが7回）。
**How to apply:** 共通化の話が出たら、まず契約書の確認待ちであることを思い出してもらう。関連 [[design-systems]]。

<!-- file: shiori-isbn-lookup.md -->
---
name: shiori-isbn-lookup
description: 「しおり」の ISBN 検索で書誌は取れるが、表紙画像が3割ほど欠ける
metadata:
  type: project
---

「しおり」では ISBN から openBD で書誌を取り、なければ国立国会図書館サーチ API に落とす（[[shiori-apis]]）。
登録済み31冊のうち9冊で表紙画像が取れない。主に2000年以前の本。
**Why:** 一覧画面が表紙のグリッド表示なので、欠けると目立つ。
**How to apply:** 表紙なしの代替表示（題名を縦書きで出す案）は作りかけで止まっている。デザインは2案のまま決まっていない。

<!-- file: shiori-quote-feature.md -->
---
name: shiori-quote-feature
description: 「しおり」に本の中の一文を記録する機能を付けた
metadata:
  type: project
---

2026-08 に「しおり」へ、本の中の一文をページ番号付きで記録する「抜き書き」機能を付けた。現在の登録は86件。
86件のうち、読了した本からのものは9件で、残りは読みかけの本から。
**Why:** ユーザーの説明では「あとで検索できるように」。全文検索は Pagefind で実装した。
**How to apply:** 抜き書きのデータ構造（`quotes.json`: bookId / page / text / createdAt）は変えない約束。関連 [[shiori-rewrites]]。

<!-- file: shiori-reading-stats.md -->
---
name: shiori-reading-stats
description: 「しおり」の統計画面に実データを入れたら、2026年の読了は4冊だった
metadata:
  type: project
---

2026-11-20 に「しおり」の統計画面を実データで確認したところ、2026年の読了は4冊（登録は31冊、うち27冊が「読みかけ」）。2025年も読了4冊。
月別の棒グラフはY軸が0〜1になり目盛りが潰れたので、Y軸の最大値を最低10に固定した。
**Why:** ユーザーの説明では「データが少ないとグラフの見た目の確認ができない」ため。
**How to apply:** 統計画面の表示確認には `seed/demo-books.json`（架空の120冊）を使う。実データは `data/books.json`。関連 [[shiori-rewrites]]。

<!-- file: shiori-rewrites.md -->
---
name: shiori-rewrites
description: 自作の読書記録アプリ「しおり」は React → Svelte → Astro と3回作り直していて、まだ完成していない
metadata:
  type: project
---

「しおり」はユーザーの自作の読書記録アプリ。2023年に React で作り始め、2024年に Svelte で、2025年秋から Astro で、合わせて3回作り直した。どれも公開まで行っていない。
現在の Astro 版は本の登録・一覧・統計まで動くが、デプロイ先（Cloudflare Pages か Vercel か）がまだ決まっていない。
**Why:** 作り直しの理由は、1回目が「状態管理が重い」、2回目が「静的に出せる部分が多い」とのこと。
**How to apply:** 「しおり」で4回目の作り直しの話が出たら、まず今の Astro 版のどこが足りないかを一覧にしてもらう。関連 [[shiori-reading-stats]]、[[shiori-claude-decides]]。

<!-- file: storybook-8-migration.md -->
---
name: storybook-8-migration
description: 3社の Storybook を 7.6 から 8.4 へ上げる作業。addon-interactions で詰まっている
metadata:
  type: project
---

3社の Storybook を 7.6 → 8.4 に上げている。kiri は2026-10に完了、tsuga と buna は止まっている。
tsuga では `play` 関数を使ったストーリー（約60本）が `@storybook/test` への移行後にタイムアウトする。
**Why:** 7.6 のままだと Vite 6 に上げられないため。
**How to apply:** tsuga の残りは `play` 関数の中の `waitFor` の timeout を個別に見る。Don't 例のストーリーは移行対象から外さない（[[storybook-dont-examples]]）。

<!-- file: tsuga-a11y-audit.md -->
---
name: tsuga-a11y-audit
description: tsuga のアクセシビリティ監査。axe-core の違反を23件から4件に減らした
metadata:
  type: project
---

tsuga の全ストーリーに `@storybook/addon-a11y`（axe-core）を CI で回すようにした。2026-09 時点の違反23件を、11月末までに4件まで減らした。
残り4件はすべてクライアントのブランド色（オレンジ #F5A623）上の白文字。
**Why:** tsuga は金融系で、2027年度に外部のアクセシビリティ診断を受ける予定。
**How to apply:** 残り4件はブランド色の側を濃くする案で交渉中（[[contrast-ratio]]）。違反を `disable` で黙らせる案は出さない。

<!-- file: visual-regression.md -->
---
name: visual-regression
description: ビジュアルリグレッションを Chromatic から reg-suit へ移す検討
metadata:
  type: project
---

3社とも Chromatic を使っているが、kiri はスナップショット数が月約3.5万で有料枠を超えた。2026-12 に reg-suit + S3 互換ストレージへの移行を検討中。
reg-suit の試験導入は kiri の `feature/reg-suit` ブランチで、差分の閾値は 0.1%。
**Why:** kiri から「月額を下げたい」と言われた。
**How to apply:** 移行する場合でも、Don't 例のストーリーはスナップショット対象から外す（見た目が崩れているのが正しいため）。

<!-- file: city-library.md -->
---
name: city-library
description: 市立図書館の Web OPAC と貸出状況の確認方法
metadata:
  type: reference
---

使っているのは市立図書館（車で20分の本館）。貸出状況と予約は図書館の Web OPAC のマイページで見る。
利用者番号とパスワードは 1Password の「図書館」項目。貸出期限は2週間、延長は1回まで。
延滞の通知はメールで届く（[[library-overdue]]）。

<!-- file: client-storybooks.md -->
---
name: client-storybooks
description: 3社の Storybook とリポジトリの置き場所
metadata:
  type: reference
---

リポジトリは各社の GitHub Organization 配下で、名前は `kiri-ds` / `tsuga-ui` / `buna-design`。ユーザーは3つとも外部コラボレーター権限。
公開中の Storybook は各社の社内向け URL（Cloudflare Access 経由）で、ログインはユーザーの仕事用 Google アカウント。
デプロイは main へのマージで自動。プレビューは PR ごとに Chromatic（[[visual-regression]]）。

<!-- file: contrast-tools.md -->
---
name: contrast-tools
description: コントラスト比の確認に使う道具
metadata:
  type: reference
---

コントラスト比の確認は WebAIM Contrast Checker（https://webaim.org/resources/contrastchecker/）と、Figma プラグイン「Stark」。
CI では `scripts/check-contrast.ts` が全カラートークンの組み合わせ（kiri で約1400組）を WCAG 2.2 の式で計算する。
APCA の値は参考として表に出すが、合否には使わない（[[contrast-ratio]]）。

<!-- file: ds-rules-notion.md -->
---
name: ds-rules-notion
description: 3社のデザイン原則とルールの一覧は Notion の「DS Rules」データベース
metadata:
  type: reference
---

3社分のデザインルールは、ユーザー個人の Notion にある「DS Rules」データベースで管理している。2026-12 時点で計126件（kiri 51 / tsuga 47 / buna 28）。
各ルールに「対応する lint ルール名」「Don't ストーリーへのリンク」の列がある。
クライアントには各社分だけを PDF に書き出して月1回渡している。関連 [[client-feedback-rules]]。

<!-- file: shiori-apis.md -->
---
name: shiori-apis
description: 「しおり」で使っている書誌情報 API
metadata:
  type: reference
---

書誌の第1候補は openBD（https://api.openbd.jp/v1/get?isbn=...）。キー不要、1リクエスト最大1000件。
第2候補は国立国会図書館サーチの OpenSearch API（https://ndlsearch.ndl.go.jp/api/opensearch）。応答は XML。
取得結果は `data/cache/isbn/` に JSON で保存し、同じ ISBN は再取得しない。関連 [[shiori-isbn-lookup]]。

<!-- file: ai-tools.md -->
---
name: ai-tools
description: 開発に Claude Code を使っている。使い方の決まり
metadata:
  type: user
---

ユーザーは2025年秋から Claude Code を開発に使っている。主な用途は Storybook のストーリー下書き、ESLint カスタムルールのテスト作成、型エラーの調査。
コンポーネント本体のスタイルは自分で書き、Claude には触らせない範囲として各リポジトリの CLAUDE.md に `src/tokens/` を書いてある。
Claude の出したコードもトークン外の値が入っていれば差し戻す（[[spacing-4px-grid]]）。

<!-- file: browser-testing.md -->
---
name: browser-testing
description: 動作確認は Chrome・Firefox・Safari と実機 iPhone SE 第3世代
metadata:
  type: user
---

動作確認のブラウザは Chrome・Firefox・Safari の最新版。加えて実機の iPhone SE（第3世代）と Pixel 7a で見る。
tsuga（地域金融系アプリ）は利用者の高齢層が多いので、iOS の「さらに大きな文字」設定で崩れないかも毎回見る。
Playwright の E2E は Chromium と WebKit の2つだけ回している（CI 時間を12分以内に収めるため）。

<!-- file: career-background.md -->
---
name: career-background
description: 独立前は東京のWeb制作会社に4年いた
metadata:
  type: user
---

ユーザーは31歳。独立前は東京・渋谷のWeb制作会社に4年在籍し、コーポレートサイトのコーディングとCMS組み込みを担当していた。
その会社で社内のUIコンポーネント集（約40個）を一人で整備したのが、今のデザインシステム受託につながっている、と本人談（2026-09 の雑談）。
当時の案件は jQuery + Sass が中心で、React に移ったのは独立後。

<!-- file: dev-environment.md -->
---
name: dev-environment
description: MacBook Air M3 + VS Code + pnpm 9 + Node 22 の構成
metadata:
  type: user
---

開発機は MacBook Air M3（24GB）、外部モニターは27インチ1枚。エディタは VS Code、ターミナルは標準のターミナル.app。
パッケージマネージャは3社とも pnpm 9、Node は 22 LTS を volta で固定している（[[node-version-file]]）。
キーボードは HHKB の英字配列。日本語入力は Google 日本語入力。

<!-- file: keyboard-shortcuts.md -->
---
name: keyboard-shortcuts
description: VS Code のショートカットとスニペットの使い方
metadata:
  type: user
---

VS Code はほぼキーボードだけで操作し、マウスは Figma を見るときだけ使う。
よく使う独自キーバインドは `cmd+k cmd+s` でストーリーファイルとコンポーネントを切り替えるもの（拡張 "Related Files"）。
コンポーネント雛形はスニペット `dscomp` で作る。雛形には Don't 用のストーリー枠が最初から3つ入っている（[[storybook-dont-examples]]）。

<!-- file: nagano-old-house.md -->
---
name: nagano-old-house
description: 2025年春に東京から長野へ移り、築70年の古い家を借りて住んでいる
metadata:
  type: user
---

ユーザーは2025年4月に東京から長野県の山あいの集落へ移った。今年で2年目。
住まいは築70年の木造平屋の借家で、土壁と縁側がある。家賃は月3万円、隣家まで約200m。
暖房は薪ストーブのみ（[[wood-stove]]）。土壁で Wi-Fi が通りにくい件は [[network-setup]]。
冬の朝は室温が5℃前後まで下がるため、ノートPCの起動前に部屋を暖めるのが日課。

<!-- file: network-setup.md -->
---
name: network-setup
description: 光回線は2026年3月開通、それまではモバイルルーター。土壁対策で中継機2台
metadata:
  type: user
---

光回線（1Gbps）は2026年3月にやっと開通。それまでの約1年はモバイルルーター（月100GB）で作業していた。
土壁で電波が通らないため、Wi-Fi 中継機を2台置いて作業部屋と居間をつないでいる。
停電が冬に年2〜3回あるので、UPS（容量1000VA）にルーターとONUをつないでいる。
pnpm install が遅いときはまず中継機側の電波を疑うこと（2026-10 に一度それが原因だった）。

<!-- file: role-freelance-frontend.md -->
---
name: role-freelance-frontend
description: ユーザーはフリーランスのWebフロントエンドで、受託のデザインシステム3件が主な仕事
metadata:
  type: user
---

ユーザーはフリーランスのWebフロントエンドエンジニア。2021年に独立し、今は受託でデザインシステムを3社分持っている（リポジトリ名 kiri / tsuga / buna）。
スタックは3社とも TypeScript 5.6 + React 18、ドキュメントは Storybook。詳細は [[design-systems]]。
請求は月末締め翌月末払いで、3社とも準委任契約。見積もりの出し方は [[let-client-decide-estimate]]。

<!-- file: typescript-strict.md -->
---
name: typescript-strict
description: tsconfig は strict に加えて noUncheckedIndexedAccess と exactOptionalPropertyTypes を有効にしている
metadata:
  type: user
---

3社のリポジトリとも tsconfig は `strict: true` に加え `noUncheckedIndexedAccess` と `exactOptionalPropertyTypes` を有効にしている。
`any` は ESLint で error、`as` によるキャストは1ファイル2箇所まで（カスタムルール `ds/max-type-assertions`）。
「しおり」だけはこの設定を入れておらず、tsconfig は Astro の既定のまま（[[shiori-rewrites]]）。

<!-- file: work-hours.md -->
---
name: work-hours
description: 作業は朝5時〜11時。午後はクライアントへの返信をまとめて書く
metadata:
  type: user
---

ユーザーの作業時間は平日の朝5時〜11時。11時以降はクライアントへの返信を1日1回まとめて書く。
Slack の通知は全ワークスペースで常時オフ、確認は13時と17時の2回（2026-06 から）。
返信が遅れる件はクライアント3社に契約時に文書で伝えてある。打ち合わせの形式は [[text-only-meetings]]。
