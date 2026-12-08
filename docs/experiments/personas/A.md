<!-- file: MEMORY.md -->
- [所属と修了予定](user-kosen-advanced-course.md) — 専攻科2年、2027年3月修了
- [開発マシンとエディタ](user-windows-rider-env.md) — Windows 11 と Rider、研究室は ThinkPad
- [作業する時間帯](user-late-night-work.md) — 深夜、2時ごろが中心
- [シオダマの全体像](project-shiodama-overview.md) — 潮だまり観察ゲーム、3年間未公開
- [Unity のバージョン](user-unity-version.md) — Unity 6 と URP
- [Unity 6 への移行](project-unity-version-upgrade.md) — Shader Graph 3つが壊れた
- [リポジトリ構成](user-git-private-repo.md) — private、main のみ、LFS 4.1GB
- [.gitignore](misc-unity-gitignore.md) — Unity テンプレート＋.idea と Builds
- [改行コード](misc-line-endings.md) — autocrlf false、eol=lf
- [コミットメッセージ](feedback-japanese-commit-messages.md) — 日本語、40字以内の体言止め
- [変更は差分を見せてから](feedback-show-diff-first.md) — .meta とシーンは直接触らない
- [.editorconfig](misc-editorconfig.md) — C# は4スペース
- [エディタ拡張の本数](project-shiodama-editor-tools.md) — 14本、ステージは2つ
- [エディタ拡張の命名](feedback-editor-tool-naming.md) — Tools/Shiodama/ と 〜Window
- [潮の満ち引きの再現](project-tide-simulation.md) — 潮位表の毎時値、補間で停滞
- [潮位データの出どころ](feedback-tide-data-jma-only.md) — 気象庁の推算値だけ
- [潮位表の取り方](reference-jma-tide-table.md) — 年ごとのテキストデータ
- [潮位の観測点](reference-aburatsubo-station.md) — 油壺、城ヶ島から約5km
- [シーンの縮尺](feedback-real-scale-units.md) — 1 unit = 1cm
- [水面シェーダー](project-water-shader.md) — 7回書き直し、岩の縁で破綻
- [シェーダーの見比べ資料](reference-water-shader-refs.md) — 写真24枚と Catlike Coding
- [水底のコースティクス](project-light-caustics.md) — 明るさの調整で停滞
- [GC Alloc 0](feedback-gc-alloc-zero.md) — 毎フレーム 0 B を保つ
- [コミット前の計測](feedback-profile-before-commit.md) — Profiler で3分、perf.md に記録
- [Library フォルダ](misc-library-folder-size.md) — 9.8GB、再インポート14分
- [Rider のキャッシュ](misc-rider-cache-path.md) — 12GB 消した
- [Rider のフォント](misc-rider-font.md) — JetBrains Mono 13pt
- [生き物図鑑](project-creature-index.md) — 32種、すべて写真から描き起こし
- [名前の確認](feedback-species-name-verify.md) — 紙の図鑑と WoRMS の両方で
- [Asset Store の生き物素材](feedback-no-asset-store-creatures.md) — 使わない
- [仮素材を置かない](feedback-no-placeholder-art.md) — 確認は Gizmos で
- [絵を描く道具](user-drawing-setup.md) — Intuos Pro と Clip Studio
- [磯の写真の置き場所](reference-creature-photo-archive.md) — D:\Photos\Isobe、約3,400枚
- [磯で使うカメラ](user-field-camera.md) — TG-7、顕微鏡モード
- [ホンヤドカリの行動](project-hermit-crab-behavior.md) — 動画23本から状態遷移
- [ランダム配置をしない](feedback-no-random-spawn.md) — 観察記録の配置テーブル
- [セーブデータ](project-save-data-format.md) — JSON、一時ファイル経由で書き込み
- [ログの日付形式](misc-date-format.md) — ISO 8601
- [友人のプレイ](project-friend-playtest.md) — 「で、何すればいいの？」
- [ゴールを付けない](feedback-no-goal-in-game.md) — 2回却下
- [説明文を出さない](feedback-no-tutorial-text.md) — 矢印やハイライトも出さない
- [ステージ3](project-stage3-rockpool.md) — 地形メッシュの穴で停滞
- [テストプレイの依頼](project-playtest-request.md) — 下書き3回、未送信
- [ストアページ](project-store-page.md) — 作って消したのが2回
- [ビルドの置き場所](feedback-no-build-upload.md) — ローカルの Builds/ だけ
- [スクリーンショット](misc-screenshot-shortcut.md) — Win+Shift+S の保存先
- [研究室とゼミ](user-thesis-lab.md) — 木曜15時、12月17日に発表
- [卒業研究](project-thesis-color-correction.md) — 水中画像の色補正
- [卒研のデータ](project-thesis-dataset.md) — 412枚、色票つき96枚
- [色差の指標](feedback-ciede2000-metric.md) — CIEDE2000 だけ
- [卒研の文献](reference-thesis-paper-list.md) — Zotero に47本
- [卒研のコード環境](user-python-for-thesis.md) — Python 3.12 と OpenCV
- [Python の仮想環境](misc-python-venv-path.md) — .venv と pip キャッシュ
- [PowerShell のプロファイル](misc-powershell-profile.md) — エイリアス2つ
- [住んでいる場所](user-lives-yokosuka.md) — 横須賀市、城ヶ島まで約50分
- [城ヶ島の磯へ通う](life-isobe-visits.md) — 昼の大潮の日に月1回
- [祖母の家](life-grandma-house.md) — 城ヶ島近く、来年売りに出る
- [塾のアルバイト](life-part-time-job.md) — 火・金に中学数学
- [水族館の年パス](life-aquarium-pass.md) — 八景島、2026年は7回
- [合唱部](life-choir-bass.md) — 中学でバス

<!-- file: feedback-ciede2000-metric.md -->
---
name: feedback-ciede2000-metric
description: 卒研の色差の指標
metadata:
  type: feedback
---

卒研の色差は CIEDE2000（ΔE00）だけで評価する。ΔE76 は表にも載せない。
**Why:** 指導教員の指示。加えて、青緑の領域で ΔE76 が見た目とずれることを2026年5月の予備実験で確かめた。
**How to apply:** 計算は colour-science の delta_E(method="CIE 2000") を使う（[[user-python-for-thesis]]）。

<!-- file: feedback-editor-tool-naming.md -->
---
name: feedback-editor-tool-naming
description: エディタ拡張の置き場所と命名
metadata:
  type: feedback
---

エディタ拡張は Assets/Shiodama/Editor/ に置き、メニューは Tools/Shiodama/ の下に並べる。ウィンドウのクラス名は「〜Window」で終える。
**Why:** 拡張が14本に増えて、メニューが3か所に散らばったため（2026年10月に整理した）。
**How to apply:** 新しい拡張もこの形にする。一覧は [[project-shiodama-editor-tools]]。

<!-- file: feedback-gc-alloc-zero.md -->
---
name: feedback-gc-alloc-zero
description: 毎フレームの GC Alloc を 0 に保つルール
metadata:
  type: feedback
---

Profiler で見る毎フレームの GC Alloc は 0 B を保つ。2026年7月、生き物のスポーン処理で 1.2KB/フレームの割り当てが出て、LINQ を外してオブジェクトプールに書き換えた。
**Why:** ユーザーいわく「研究室の内蔵GPUのノートでもカクつかないように」。
**How to apply:** Update の中で LINQ・文字列連結・boxing を使わない。渡す前に Deep Profile で 0 B を確認する（[[feedback-profile-before-commit]]）。

<!-- file: feedback-japanese-commit-messages.md -->
---
name: feedback-japanese-commit-messages
description: コミットメッセージの書き方
metadata:
  type: feedback
---

コミットメッセージは日本語で、1行目は40字以内の体言止めにする（例：「潮位プレビューの補間を修正」）。英語の Conventional Commits 形式は使わない。
**Why:** ユーザーいわく「あとで読むのは自分だけだから」。
**How to apply:** コミットを作るときはこの形式にする。リポジトリは [[user-git-private-repo]]。

<!-- file: feedback-no-asset-store-creatures.md -->
---
name: feedback-no-asset-store-creatures
description: Asset Store の生き物素材を使わないルール
metadata:
  type: feedback
---

Asset Store の生き物モデル・テクスチャは使わない。2026年2月、カニの3Dモデル（約2,000円）を提案したら却下された。
**Why:** ユーザーいわく「城ヶ島にいない色のカニになる」。
**How to apply:** 生き物の見た目は [[project-creature-index]] の描き起こしだけを使う。シェーダーやツール類のアセットはこの限りではない。

<!-- file: feedback-no-build-upload.md -->
---
name: feedback-no-build-upload
description: ビルドを外に置かないルール
metadata:
  type: feedback
---

ビルドは itch.io・Google Drive・Discord などにアップロードしない。置き場所はローカルの Builds/ フォルダだけで、日付つきのフォルダ名にする（例：Builds/2026-11-30）。
**Why:** ユーザーいわく「バージョンが散らばると管理できない」。
**How to apply:** 配布手順を聞かれても、アップロードまでは行わない。

<!-- file: feedback-no-goal-in-game.md -->
---
name: feedback-no-goal-in-game
description: 潮だまりにゴールを付けないルール
metadata:
  type: feedback
---

潮だまりに「ゴール」を付ける案を2回却下している。1回目は2025年5月（図鑑コンプリートで報酬）、2回目は2026年3月（ミッション制、制限時間つき）。
**Why:** ユーザーいわく「本物の潮だまりにゴールはないので」。
**How to apply:** ゲームデザインの提案で、目標・スコア・報酬・時間制限を足す案を出さない。経緯は [[project-friend-playtest]]。

<!-- file: feedback-no-placeholder-art.md -->
---
name: feedback-no-placeholder-art
description: 仮素材をシーンに置かないルール
metadata:
  type: feedback
---

ゲームに仮素材（キューブ、灰色の板、フリー素材の仮置き）を入れない。生き物や岩は、描き起こした最終素材ができてからシーンに置く。
2026年9月、当たり判定を仮のカプセルで試す案を出したら、「仮素材は使わない」と断られた。
**Why:** ユーザーいわく「仮のものを置くと、そのまま見慣れてしまう」。
**How to apply:** 当たり判定や配置の確認は OnDrawGizmos で線を描いて行う。素材の出どころは [[feedback-no-asset-store-creatures]]。

<!-- file: feedback-no-random-spawn.md -->
---
name: feedback-no-random-spawn
description: 生き物の配置にランダムを使わない
metadata:
  type: feedback
---

生き物の配置に Random を使わない。観察記録（どの岩の下に何がいたか）をもとにした配置テーブルから置く。2026年の観察記録は11回分。
**Why:** ユーザーいわく「その場所にいる生き物はだいたい決まっている」。
**How to apply:** 配置テーブルは潮位（[[project-tide-simulation]]）と時刻で引く形にする。

<!-- file: feedback-no-tutorial-text.md -->
---
name: feedback-no-tutorial-text
description: 画面に説明文や矢印を出さないルール
metadata:
  type: feedback
---

ゲーム画面に説明文・矢印・ハイライトを出さない。2026年4月、「石をめくってみよう」と表示する案を出したら却下された。
**Why:** ユーザーいわく「磯に看板は立っていない」。
**How to apply:** 操作の手がかりは、生き物の動きや音など画面の中のもので出す案にする。

<!-- file: feedback-profile-before-commit.md -->
---
name: feedback-profile-before-commit
description: コミット前の性能計測
metadata:
  type: feedback
---

ランタイムのコードを変えたら、コミット前に Profiler で3分間計測し、60fps を保てているかを確かめる。結果は Docs/perf.md に日付つきで1行追記する。
**Why:** 2026年7月、スポーン処理のスパイクを計測せずにコミットして、2日後に気づいたため。
**How to apply:** 計測の基準は [[feedback-gc-alloc-zero]]。研究室のノートでも1回測る。

<!-- file: feedback-real-scale-units.md -->
---
name: feedback-real-scale-units
description: シーンの縮尺
metadata:
  type: feedback
---

シーンは 1 unit = 1cm で作る。「入り江」の潮だまりは実測どおり 240×160 unit（2.4m×1.6m）。
**Why:** メジャーで測った値をそのまま入れられるため。
**How to apply:** 物理の重力や Rigidbody の値は 1cm 単位に合わせて換算する。地形メッシュの取り込みは [[project-stage3-rockpool]] を参照する。

<!-- file: feedback-show-diff-first.md -->
---
name: feedback-show-diff-first
description: 変更は差分を見せてから
metadata:
  type: feedback
---

コードやアセットを変えるときは、先に差分を見せて、了承を得てから適用する。.meta ファイルやシーンの YAML は直接書き換えない。
**Why:** 2026年3月、.meta の GUID が変わって図鑑データの参照が12件切れたことがあるため。
**How to apply:** シーンの変更は手順を説明し、ユーザーが Unity 上で行う。

<!-- file: feedback-species-name-verify.md -->
---
name: feedback-species-name-verify
description: 生き物の名前の確認方法
metadata:
  type: feedback
---

図鑑データの和名と学名は、紙の磯の図鑑と WoRMS の両方で確認してから入れる。
2026年6月、イソガニとヒライソガニを取り違えていたのが見つかり、2件直した。
**Why:** ユーザーいわく「名前が違ったら図鑑にならない」。
**How to apply:** 新しい種を入れるときは、学名を WoRMS で引いた URL を ScriptableObject のメモ欄に残す。

<!-- file: feedback-tide-data-jma-only.md -->
---
name: feedback-tide-data-jma-only
description: 潮位データの出どころ
metadata:
  type: feedback
---

潮位は気象庁の潮位表の推算値だけを使う。潮汐アプリの値や海外の潮汐 API は使わない。
2026年4月に試した海外 API の値は、基準面が違って最大で12cmずれていた。
**Why:** ユーザーいわく「基準がそろっていないと比べられない」。
**How to apply:** データの取り方は [[reference-jma-tide-table]] を参照する。

<!-- file: life-aquarium-pass.md -->
---
name: life-aquarium-pass
description: 水族館の年間パスポート
metadata:
  type: user
---

ユーザーは八景島シーパラダイスの年間パスポートを持っていて、2026年は7回行った。
行くと、ふれあいコーナーのタッチプールで生き物の写真を撮っている。磯で撮れなかった角度の参考にしている。
2026年8月に撮ったアメフラシの写真は、図鑑の描き起こし（[[project-creature-index]]）の参考資料として使った。

<!-- file: life-choir-bass.md -->
---
name: life-choir-bass
description: 中学の合唱部でバスを歌っていた
metadata:
  type: user
---

ユーザーは中学の3年間、合唱部でバスを歌っていた。3年の夏に NHK 全国学校音楽コンクールの県大会に出ている。
2026年11月、作業中のBGMの話から、そのときの課題曲のバスパートは今も歌えると言っていた。
高専には合唱部がなく、今は歌っていない。

<!-- file: life-grandma-house.md -->
---
name: life-grandma-house
description: 城ヶ島近くの祖母の家と、その売却
metadata:
  type: project
---

祖母の家は三浦市の城ヶ島近くにある。ユーザーは子どものころ毎年夏にこの家に泊まり、目の前の磯で遊んでいた。2026年10月、この家が来年（2027年）売りに出ることが決まった。
シオダマの舞台の磯は、この家の前の磯を地形ごと再現している（[[project-shiodama-overview]]）。
**Why:** 売却後は敷地を通って磯へ降りられなくなる。
**How to apply:** 撮影や地形スキャンの予定は売却前の2027年春までに組む（[[life-isobe-visits]]）。

<!-- file: life-isobe-visits.md -->
---
name: life-isobe-visits
description: 城ヶ島の磯へ通う予定
metadata:
  type: project
---

2026年は、昼に干潮が来る大潮の日に合わせて月1回城ヶ島の磯へ行き、11回行った。毎回、潮だまりごとに見つけた生き物を野帳に書き、写真を撮る。
**Why:** 昼の大潮の干潮でないと奥の潮だまりまで歩いて行けないため。
**How to apply:** 日程は潮位表（[[reference-jma-tide-table]]）で、干潮が10〜14時で潮位30cm以下の日を探す。

<!-- file: life-part-time-job.md -->
---
name: life-part-time-job
description: 塾のアルバイト
metadata:
  type: user
---

ユーザーは個別指導の塾で講師のアルバイトをしている。火・金の18時〜21時で、中学生に数学を教えている。
2026年12月は期末テスト前で、12月の第1週だけ木曜にも入った。
授業の準備は前日の昼にしていて、深夜の作業時間（[[user-late-night-work]]）とは分けている。

<!-- file: misc-date-format.md -->
---
name: misc-date-format
description: ログの日付形式
metadata:
  type: reference
---

ログの日付は ISO 8601 の yyyy-MM-ddTHH:mm:ss（ローカル時刻）で出す。
C# では DateTime.Now.ToString("s") で同じ形になる。CultureInfo.InvariantCulture を指定しておく。
ファイル名に日付を入れるときはコロンが使えないので、yyyy-MM-dd_HHmmss にしている。

<!-- file: misc-editorconfig.md -->
---
name: misc-editorconfig
description: .editorconfig の設定
metadata:
  type: reference
---

リポジトリ直下の .editorconfig は、*.cs を indent_style=space、indent_size=4、charset=utf-8 にしている。
*.shader と *.hlsl も同じく4スペース。*.json と *.yml は2スペース。
Rider は .editorconfig を優先する設定（Settings > Editor > Code Style）にしてある。

<!-- file: misc-library-folder-size.md -->
---
name: misc-library-folder-size
description: Library フォルダの大きさ
metadata:
  type: reference
---

プロジェクトの Library フォルダは約9.8GB。消して開き直すと、再インポートにデスクトップで約14分かかる。
研究室のノートでは約31分かかった。
Unity のバージョンを変えたあとは、Library を消してから開き直している。

<!-- file: misc-line-endings.md -->
---
name: misc-line-endings
description: 改行コードの設定
metadata:
  type: reference
---

git config core.autocrlf は false にしている。.gitattributes で *.cs、*.shader、*.hlsl を eol=lf に固定。
2026年5月に、CRLF のファイルが3つ混ざって差分全体が変更扱いになったことがある。
*.png と *.psd は .gitattributes で binary 扱いにしてある。

<!-- file: misc-powershell-profile.md -->
---
name: misc-powershell-profile
description: PowerShell のプロファイル
metadata:
  type: reference
---

PowerShell のプロファイルは Documents\PowerShell\Microsoft.PowerShell_profile.ps1。
中身はエイリアス2つだけで、`sd` でシオダマのフォルダへ移動、`th` で卒研のフォルダへ移動する。
実行ポリシーは CurrentUser に RemoteSigned を設定済み。

<!-- file: misc-python-venv-path.md -->
---
name: misc-python-venv-path
description: Python の仮想環境と pip キャッシュの場所
metadata:
  type: reference
---

仮想環境はプロジェクト直下の .venv。有効化は .venv\Scripts\Activate.ps1。
pip のキャッシュは %LOCALAPPDATA%\pip\Cache にあり、2026年11月時点で2.3GB。
requirements.txt は pip freeze で書き出し、2026年11月時点で23行。

<!-- file: misc-rider-cache-path.md -->
---
name: misc-rider-cache-path
description: Rider のキャッシュの場所
metadata:
  type: reference
---

Rider のキャッシュは %LOCALAPPDATA%\JetBrains\Rider2026.2 にある。
2026年10月、Cドライブの空きが足りなくなったときに、ここから12GB消した。消したあとの初回のインデックスに約6分かかった。
Unity 側のシェーダーキャッシュは Library/ShaderCache にあり、こちらは消していない。

<!-- file: misc-rider-font.md -->
---
name: misc-rider-font
description: Rider のフォント設定
metadata:
  type: reference
---

Rider のエディタのフォントは JetBrains Mono、13pt、行間1.2。合字（ligatures）はオフ。
カラースキームは Rider 標準の Dark。
ターミナルのフォントも同じく JetBrains Mono 12pt。

<!-- file: misc-screenshot-shortcut.md -->
---
name: misc-screenshot-shortcut
description: スクリーンショットの保存先
metadata:
  type: reference
---

画面の一部の切り取りは Win+Shift+S。切り取りツールの自動保存先は Pictures\Screenshots。
ファイル名は「スクリーンショット 2026-11-30 021512.png」の形になる。
Unity の Game ビューの書き出しは ScreenCapture.CaptureScreenshot で、プロジェクト直下に保存される。

<!-- file: misc-unity-gitignore.md -->
---
name: misc-unity-gitignore
description: Unity 用の .gitignore
metadata:
  type: reference
---

.gitignore は GitHub の Unity テンプレートをもとにしている。Library/、Temp/、Logs/、UserSettings/、obj/ を除外。
Rider の .idea/ と、Builds/ も追加で除外している。
*.csproj と *.sln も除外しており、Rider で開くたびに再生成される。

<!-- file: project-creature-index.md -->
---
name: project-creature-index
description: ゲーム内生き物図鑑の種数と描き起こし方
metadata:
  type: project
---

ゲーム内の生き物図鑑は32種（ヒライソガニ、ヨロイイソギンチャク、アメフラシ、クモヒトデ、ホンヤドカリなど）。32種すべてを、ユーザーが城ヶ島の磯で撮った写真から Clip Studio Paint で描き起こしている。写真のない種は図鑑に入れていない。
2026年10月時点で、描き起こし済みは32種中27種。
**Why:** ユーザーいわく「図鑑だから、実物どおりでないと意味がない」。
**How to apply:** 種を増やす話では、まず [[reference-creature-photo-archive]] に写真があるか確かめる。名前の確認は [[feedback-species-name-verify]]。

<!-- file: project-friend-playtest.md -->
---
name: project-friend-playtest
description: 友人に一度だけ遊んでもらったときの反応
metadata:
  type: project
---

2025年4月、研究室で同級生の友人1人がノートPCで「入り江」ステージを約5分触り、「で、何すればいいの？」と言った。他人に遊んでもらったのは今のところこの1回だけ。
その後ゴールを足す案が出たが、採用していない（[[feedback-no-goal-in-game]]）。
**Why:** ユーザーいわく「観察するゲームだから、やることは見ること」。
**How to apply:** 操作の案内を足す相談が来たら [[feedback-no-tutorial-text]] に従う。

<!-- file: project-hermit-crab-behavior.md -->
---
name: project-hermit-crab-behavior
description: ホンヤドカリの行動ロジック
metadata:
  type: project
---

ホンヤドカリの動きを、実際に撮った動画23本から状態遷移（隠れる・歩く・貝殻を調べる・交換する）にして実装している。2026年10月に貝殻交換の判定を追加した。
**Why:** ユーザーいわく「動画で見た順番どおりに動かしたい」。
**How to apply:** 遷移の確率は動画から数えた回数をそのまま使う。配置は [[feedback-no-random-spawn]] に従う。

<!-- file: project-light-caustics.md -->
---
name: project-light-caustics
description: 水底のコースティクス表現
metadata:
  type: project
---

潮だまりの底に揺れる光（コースティクス）を、64フレームの投影テクスチャで出している。実写と並べると明るすぎるが、暗くすると岩の色が沈むので、2026年10月から調整が止まっている。
**Why:** ユーザーいわく「晴れた日の11時ごろの写真と同じに見えない」。
**How to apply:** 比較は [[reference-water-shader-refs]] の同じ時刻の写真で行う。

<!-- file: project-playtest-request.md -->
---
name: project-playtest-request
description: テストプレイ依頼文の下書きの経緯
metadata:
  type: project
---

同じ高専のゲーム制作サークルの2人にテストプレイを頼む依頼文を、2026年6月・9月・11月の3回、Claude と一緒に下書きした。3回とも送信前に削除したので、依頼は送っていない。
下書きはどれも「操作方法」「見てほしいところ」「所要時間15分」の3段落だった。
**Why:** ユーザーいわく「ステージ3ができてから送る」（[[project-stage3-rockpool]]）。
**How to apply:** また頼まれたら、下書きは残っていないので一から作る。

<!-- file: project-save-data-format.md -->
---
name: project-save-data-format
description: セーブデータの中身と置き場所
metadata:
  type: project
---

セーブデータは JsonUtility で書き出している。中身は図鑑の発見フラグ（32種なので uint 1つ）と、最後に遊んだゲーム内日時の2つだけ。
置き場所は Application.persistentDataPath/save.json。2026年11月に、書き込み途中で落ちたときのために一時ファイル経由の書き込みに変えた。
**Why:** ユーザーの環境で、一度だけ 0 バイトの save.json ができたため。
**How to apply:** 項目を足すときは version フィールドを上げる。

<!-- file: project-shiodama-editor-tools.md -->
---
name: project-shiodama-editor-tools
description: シオダマ用エディタ拡張の本数とステージ数
metadata:
  type: project
---

Tools/Shiodama メニューの下にあるエディタ拡張は、2026年11月時点で14本（岩配置ブラシ、潮位プレビュー、生き物配置テーブル編集、図鑑データ検証など）。遊べるステージは「入り江」と「岩棚」の2つだけ。
2026年11月には、15本目として「フジツボ密度ペインター」の設計を相談された。
**Why:** ユーザーいわく「手で置くと正確にならないから、先に道具を作る」。
**How to apply:** 拡張を足すときは [[feedback-editor-tool-naming]] の置き場所と命名に合わせる。

<!-- file: project-shiodama-overview.md -->
---
name: project-shiodama-overview
description: 潮だまり観察ゲーム「シオダマ」の全体像と公開状況
metadata:
  type: project
---

「シオダマ」はユーザーが Unity で作っている潮だまり観察ゲーム。2023年12月に作り始めて、2026年12月で3年になる。これまで一度も公開していない（体験版・動画・スクリーンショットも外に出していない）。
舞台は三浦半島・城ヶ島近くの磯。遊べるステージは今2つ（[[project-shiodama-editor-tools]]）。
**Why:** ユーザーいわく「まだ見せられる状態じゃない」。公開時期は決めていない。
**How to apply:** 作業の相談では、聞かれた実装タスクに答える。公開まわりの経緯は [[project-store-page]] を参照する。

<!-- file: project-stage3-rockpool.md -->
---
name: project-stage3-rockpool
description: ステージ3「奥の潮だまり」の地形づくり
metadata:
  type: project
---

ステージ3は「奥の潮だまり」。2025年秋に着手した。2026年9月に RealityScan で180枚撮って地形メッシュを作ったが、水面下の岩に穴が空き、そこで止まっている。
**Why:** ユーザーいわく「岩の形は手で作ると違うものになる」。
**How to apply:** 撮り直しは干潮が昼に来る大潮の日に限られる（[[life-isobe-visits]]）。メッシュの縮尺は [[feedback-real-scale-units]] に合わせる。

<!-- file: project-store-page.md -->
---
name: project-store-page
description: Steam ストアページを作って消した経緯
metadata:
  type: project
---

Steamworks でストアページを作り、公開しないまま削除したことが2回ある（2025年8月、2026年5月）。どちらもカプセル画像と説明文まで用意していた。アプリ登録料の100ドルは2025年に支払い済み。
**Why:** ユーザーいわく「スクショに使える絵がまだない」。
**How to apply:** ストアページの話が出たら、過去2回分の説明文は残っていない前提で進める。ビルドの扱いは [[feedback-no-build-upload]]。

<!-- file: project-thesis-color-correction.md -->
---
name: project-thesis-color-correction
description: 卒業研究「水中画像の色補正」の進み具合
metadata:
  type: project
---

卒業研究のテーマは「水中画像の色補正」。水深で赤が抜けた画像を、カラーチェッカーを写し込んだ画像を基準に補正し、色差で評価する。発表は2027年2月。
Sea-thru 系の手法と自前の補正を比べているが、深度マップのない画像では精度が出ず、2026年11月から止まっている。
**Why:** 指導教員から「比較対象を2手法以上」と言われている。
**How to apply:** 評価指標は [[feedback-ciede2000-metric]]、画像は [[project-thesis-dataset]]、文献は [[reference-thesis-paper-list]]。

<!-- file: project-thesis-dataset.md -->
---
name: project-thesis-dataset
description: 卒研用の水中画像データ
metadata:
  type: project
---

卒研用の水中画像は、城ヶ島と観音崎で撮った412枚。そのうち96枚にカラーチェッカーを写し込んである。水深は撮影時に手書きでメモし、あとで EXIF の UserComment に入れた。
**Why:** 補正の正解を作るには、同じ画像の中に色票が必要なため。
**How to apply:** 学習用と評価用は撮影日で分ける（評価用は2026年9月以降の撮影分）。カメラは [[user-field-camera]]。

<!-- file: project-tide-simulation.md -->
---
name: project-tide-simulation
description: 潮位表データによる潮の満ち引きの再現
metadata:
  type: project
---

潮だまりの水位は、気象庁の潮位表（油壺）の毎時潮位を読み込んで再現している。2026年分の8,760件を ScriptableObject に入れ、ゲーム内1分を実時間1時間として進める。
毎時の値を線形補間すると満潮・干潮の前後で水位がカクつくので、3次スプライン補間に替えるか決めかねていて止まっている。
**Why:** ユーザーいわく「潮位は潮位表と1cmもずれないようにしたい」。
**How to apply:** データ元は [[feedback-tide-data-jma-only]]、観測点は [[reference-aburatsubo-station]]。単位は cm（潮位表基準面）のまま扱う。

<!-- file: project-unity-version-upgrade.md -->
---
name: project-unity-version-upgrade
description: Unity 6 への移行作業
metadata:
  type: project
---

2026年8月に 2022.3 LTS から Unity 6 へ移行した。Shader Graph のアセットが3つ壊れ、エディタ拡張2本で非推奨 API（FindObjectsOfType）の警告が出た。
壊れた Shader Graph は直さず、水面は HLSL で書き直した（[[project-water-shader]]）。
**Why:** URP の Render Graph を使うには Unity 6 が必要だった。
**How to apply:** 非推奨 API は FindObjectsByType に置き換える。

<!-- file: project-water-shader.md -->
---
name: project-water-shader
description: 潮だまりの水面シェーダーの書き直し履歴
metadata:
  type: project
---

潮だまりの水面シェーダー（URP）は、2024年から数えて7回書き直している。7回目（2026年11月）は Shader Graph をやめて HLSL で書き、屈折と浅い水の吸収を水深テクスチャから計算する版。
岩の縁で屈折が破綻する問題が残っていて、8回目を検討中。
**Why:** ユーザーいわく「撮った写真と並べると水の色が違う」。
**How to apply:** 見た目の比較は [[reference-water-shader-refs]] の写真と並べて行う。負荷は [[feedback-gc-alloc-zero]] を満たすこと。

<!-- file: reference-aburatsubo-station.md -->
---
name: reference-aburatsubo-station
description: 潮位に使っている観測点
metadata:
  type: reference
---

潮位は三浦市の油壺の観測点の値を使っている。城ヶ島から約5kmで、城ヶ島そのものの観測点はない。
潮位の単位は cm、基準は潮位表基準面。満潮時刻の差は数分程度として補正していない（[[project-tide-simulation]]）。
観測点の一覧と緯度経度は、気象庁の潮位表ページの地点一覧から確認できる。

<!-- file: reference-creature-photo-archive.md -->
---
name: reference-creature-photo-archive
description: 磯で撮った写真の置き場所
metadata:
  type: reference
---

磯で撮った写真は D:\Photos\Isobe\ に年月フォルダ（例：2026-10）で置いている。2026年12月時点で約3,400枚。
種名は Lightroom のキーワードで付けていて、図鑑用に使う写真には「図鑑」キーワードを足している。
バックアップは外付けHDD（2TB）に月1回、手動でコピーしている。

<!-- file: reference-jma-tide-table.md -->
---
name: reference-jma-tide-table
description: 気象庁の潮位表データの取り方
metadata:
  type: reference
---

気象庁「潮位表」のページ（https://www.data.jma.go.jp/kaiyou/db/tide/suisan/）から、地点ごとに1年分のテキスト形式データを落とせる。
ダウンロードしたファイルは Assets/Shiodama/Data/Tide/Tide_Aburatsubo_2026.txt に置いている。1行が1日分で、毎時潮位が3桁ずつ24個並ぶ固定長形式。
2027年分のデータは例年どおりなら2026年の秋以降に公開される。読み込みは [[project-tide-simulation]] のインポーターで行う。

<!-- file: reference-thesis-paper-list.md -->
---
name: reference-thesis-paper-list
description: 卒研の文献の置き場所
metadata:
  type: reference
---

卒研の文献は Zotero のコレクション「卒研_水中色補正」にまとめている。2026年12月時点で47本。
中心になる論文は Akkaynak & Treibitz の Sea-thru（CVPR 2019）。比較手法の実装は研究室の GitLab の thesis-uw リポジトリにある。
PDF は Zotero の保存先（D:\Zotero\storage）にあり、メモは各文献の子ノートに書いている。

<!-- file: reference-water-shader-refs.md -->
---
name: reference-water-shader-refs
description: 水面シェーダーの見比べ用資料
metadata:
  type: reference
---

水面の見比べ用写真は Docs/ShaderRefs/ に24枚。同じ潮だまりを晴れ・曇り、9時・11時・14時で撮り分けている。
実装の参考は Catlike Coding の Flow シリーズ（https://catlikecoding.com/unity/tutorials/flow/）。
写真のファイル名は「晴_11時_入り江.jpg」の形。比較のやり方は [[project-water-shader]] を参照。

<!-- file: user-drawing-setup.md -->
---
name: user-drawing-setup
description: 生き物を描くための道具
metadata:
  type: user
---

生き物の絵は Wacom Intuos Pro（M）と Clip Studio Paint EX で描いている。1種につき 2048×2048 のキャンバスで、写真をレイヤーの下に敷いてなぞる。
書き出しは PNG、Unity 側では Max Size 1024 に落としている（[[project-creature-index]]）。
ペンのボタンにはスポイトと取り消しを割り当てている。

<!-- file: user-field-camera.md -->
---
name: user-field-camera
description: 磯で使っているカメラ
metadata:
  type: user
---

磯の撮影には OM SYSTEM の TG-7 を使っている。防水15m、顕微鏡モードで 1cm まで寄れる。水面の反射を消すために偏光フィルターを付けることが多い。
撮った写真はゲームの素材と卒研のデータの両方に使う（[[project-thesis-dataset]]）。
顕微鏡モードの写真は深度合成をオンにして撮っている。

<!-- file: user-git-private-repo.md -->
---
name: user-git-private-repo
description: シオダマのリポジトリ構成
metadata:
  type: user
---

シオダマは GitHub の private リポジトリで管理している。共同編集者は0人、ブランチは main のみ。
テクスチャと .psd は Git LFS（2026年11月時点で使用量 4.1GB、データパック1つ追加済み）。除外設定は [[misc-unity-gitignore]]。
プッシュは作業の終わりに1回まとめて行うことが多い。

<!-- file: user-kosen-advanced-course.md -->
---
name: user-kosen-advanced-course
description: 所属と修了予定
metadata:
  type: user
---

ユーザーは高専の専攻科2年で、情報工学を専攻している。本科5年のあと専攻科に進み、2027年3月に修了予定。
学位申請（学修総まとめ科目）の書類締切が2027年1月15日で、卒業研究（[[project-thesis-color-correction]]）とは別に準備が要る。
修了後の進路は、2026年12月時点ではまだ決めていない。

<!-- file: user-late-night-work.md -->
---
name: user-late-night-work
description: 作業する時間帯
metadata:
  type: user
---

ユーザーの作業はいつも深夜。セッションはだいたい0時半〜1時に始まり、いちばん進むのは2時ごろ、終わるのは4時前後。
2026年11月のセッション18回のうち15回は、1時〜3時の開始だった。
昼は授業と研究室（[[user-thesis-lab]]）、火・金の夜は塾のアルバイト（[[life-part-time-job]]）。

<!-- file: user-lives-yokosuka.md -->
---
name: user-lives-yokosuka
description: 住んでいる場所と磯までの移動
metadata:
  type: user
---

ユーザーは神奈川県横須賀市に住んでいる。高専へは自転車で通う。
城ヶ島へは京急で三崎口まで行き、バスに乗り換えて片道約50分。磯へ行く日は始発のバスに合わせることが多い（[[life-isobe-visits]]）。
自宅から観音崎までは自転車で約25分で、卒研の撮影にも使っている（[[project-thesis-dataset]]）。

<!-- file: user-python-for-thesis.md -->
---
name: user-python-for-thesis
description: 卒研のコード環境
metadata:
  type: user
---

卒研のコードは Python 3.12 で書いている。主なライブラリは OpenCV 4.10、colour-science、NumPy。
環境は venv（[[misc-python-venv-path]]）。エディタは Rider ではなく VS Code を使う。
共用GPUサーバーでは同じ requirements.txt から環境を作っている（[[user-thesis-lab]]）。

<!-- file: user-thesis-lab.md -->
---
name: user-thesis-lab
description: 研究室とゼミの予定
metadata:
  type: user
---

研究室は画像処理系。ゼミは毎週木曜15時からで、隔週で進捗スライドを出す。
2026年12月の発表は17日。研究室の共用GPUサーバーは予約制で、1回4時間まで。
進捗スライドは Google スライドで作り、研究室の共有ドライブに置いている。

<!-- file: user-unity-version.md -->
---
name: user-unity-version
description: 使っている Unity のバージョンと描画パイプライン
metadata:
  type: user
---

シオダマは Unity 6（6000.0.58f1）と URP で作っている。2026年8月に 2022.3 LTS から移行した（[[project-unity-version-upgrade]]）。
Unity Hub にはほかに 2022.3.62f1 が残っていて、本科の授業課題を開くときだけ使う。
Unity Hub のモジュールは Windows Build Support (IL2CPP) だけ入れている。

<!-- file: user-windows-rider-env.md -->
---
name: user-windows-rider-env
description: 開発マシンとエディタ
metadata:
  type: user
---

メインの環境は自宅の Windows 11 デスクトップ（RTX 3060、メモリ32GB）と Rider 2026.2。Unity の外部エディタは Rider に設定している。
研究室では内蔵GPUの ThinkPad を使う。シオダマの動作確認はこのノートでもする（[[feedback-gc-alloc-zero]]）。
モニターは27インチの WQHD が1枚。
