<!-- file: MEMORY.md -->
- [担当は生物（公立高校）](role-biology-teacher.md) — 三河湾沿いの公立高校で生物を担当
- [学校のIT環境](school-environment.md) — Google Workspace for Education と生徒1人1台の Chromebook
- [開発環境](dev-setup.md) — VS Code + clasp で GAS をローカル管理
- [GAS の経験](gas-experience.md) — GAS は独学で約6年、スクリプトは1ファイル1,200行
- [観察記録 GAS の作り直し](gas-rebuild.md) — フォーム集計の GAS を Claude Code で作り直し中
- [直す前に方針を説明する](explain-before-edit.md) — コードを書き換える前に、何をどう変えるかを先に説明する
- [生徒の名前をコードやログに入れない](no-student-names.md) — 生徒名はコード・ログ・テストデータに一切入れない
- [editorconfig の設定](editorconfig.md) — インデントは2スペース、改行は LF
- [説明は日本語で、用語は英語併記](language-prefs.md) — 説明は日本語、コード上の英単語は括弧で併記してほしい
- [観察フォームの項目整理](form-migration.md) — 観察記録フォームの設問を23問から14問に
- [自由記述は任意のまま](free-text-optional.md) — フォームの自由記述欄を必須にしない
- [clasp の認証ファイルの場所](clasp-cache-path.md) — clasp の認証情報はユーザーディレクトリの .clasprc.json
- [「正解」という変数名を使わない](no-correct-variable.md) — コード中で correct / seikai / answer という名前を使わない
- [時間割と作業できる時間](class-schedule.md) — 空きコマは火曜3限と木曜5限、作業は主に週末
- [クラス別集計シート](summary-dashboard.md) — クラス別の提出状況をまとめるシートを作成中
- [点数を生徒に見せる画面を作らない](no-score-display.md) — 生徒が自分や他人の点数を見られる仕組みは作らない
- [日付の書式](date-format.md) — シートとログの日付は yyyy-MM-dd
- [GAS に外部ライブラリを入れない](gas-no-libraries.md) — GAS のライブラリ追加は使わず、標準サービスだけで書く
- [県の情報セキュリティ指針](prefecture-it-guideline.md) — 県立学校の情報セキュリティと生成AI利用の指針
- [自然科学部の顧問](club-advisor.md) — 自然科学部の顧問を2014年から担当
- [汐川干潟の巣穴観測](tidal-flat-survey.md) — 毎月の大潮の日にコメツキガニの巣穴を数える観測、12年目
- [気象庁の潮位表](jma-tide-table.md) — 大潮の日の決定に使う潮位表
- [巣穴データ CSV](burrow-csv.md) — 12年分の巣穴カウントの CSV（4,300行）
- [元データを上書きしない](keep-raw-data.md) — 観測とフォームの元データは上書きせず、加工は別シートで
- [古い記録の表記ゆれは直さない](keep-old-notation.md) — 過去データの表記ゆれは修正せず、注記列で対応
- [スプレッドシートのタイムゾーン](sheet-timezone.md) — 回答シートのタイムゾーンが GMT になっていた
- [夜釣り](night-fishing.md) — 週末の夜に堤防で夜釣りをする
- [ルーブリック導入後のレポートの変化](rubric-backfire.md) — 観察レポートにルーブリックを入れたら、生徒が評価語句をそのまま書くようになった
- [テストはコピーしたシートで](test-on-copy.md) — 本番の回答シートでスクリプトを試さない
- [観測で使う機材](devices.md) — 防水デジカメ、方形枠、水温計など
- [写真から巣穴を数える試み](burrow-photo-count.md) — 方形枠の写真から巣穴数を自動カウントする試作。精度が出ていない
- [.gitignore の中身](gitignore.md) — .clasp.json と書き出した CSV を除外
- [グラフ配色の全面変更](colorblind-palette.md) — 色覚多様性のある生徒のため、全グラフの配色を変えた
- [カラーユニバーサルデザインの資料](cud-guide.md) — 配色の変更で参照した推奨配色セット
- [グラフは白黒印刷でも読めるように](print-friendly.md) — 配布用グラフはモノクロ印刷で判別できる形に
- [R と統計](r-and-stats.md) — R が使える。GAS ではやらない統計は R で処理
- [Node のバージョン](node-version.md) — Node 20.18、npm 10
- [文化祭の展示パネル](culture-fest-exhibit.md) — 自然科学部の文化祭展示で巣穴データのグラフを作った
- [祖父の海苔養殖](grandfather-nori.md) — 祖父は三河湾で海苔の養殖をしていた。漁場は埋め立てられた
- [列見出しに単位を入れる](units-in-headers.md) — シートの列見出しには単位を括弧で付ける
- [自然科学部の部員数](club-members.md) — 部員は現在3人、最大は14人
- [コミットは小さく](small-commits.md) — 1コミット1変更、メッセージは日本語
- [改行コードの警告](line-endings.md) — Git の CRLF 警告への対応
- [採点にかかる時間](grading-hours.md) — 観察レポートの採点に週12時間
- [レポートには×でなく問いを書く](questions-not-marks.md) — 生徒レポートには×を付けず、問いを書き込む
- [生徒へのコメントを自動生成しない](no-auto-feedback.md) — 生徒に返すコメント文を AI やスクリプトで生成しない
- [梅干し](pickled-plums.md) — 毎年6月に梅干しを漬けている
- [「答えを言わない50分」の授業](no-answer-lesson.md) — 教員が答えを言わない50分授業を2回実施
- [印刷用フォント](print-font.md) — 配布プリントは BIZ UDゴシック 10.5pt
- [実験ノートのテンプレート](lab-notebook-template.md) — 部員用の実験ノートを Google ドキュメントでテンプレート化
- [Drive のフォルダ構成](shared-drive-folders.md) — 授業と部活の共有ドライブのフォルダ構成
- [経歴：修士課程は途中で退学](left-masters.md) — 大学院（修士）を2年目の途中で退学し、その翌年から教員
- [エラー時は先に修正コードを出す](fix-first-on-error.md) — 詰まったときはヒントより先に動く修正を見せてほしい
- [振り返りの時間が残らない](reflection-time-cut.md) — 授業最後の振り返り10分が毎回削られている
- [Drive の容量](drive-quota.md) — 共有ドライブの容量はドメイン全体で共有
- [授業での生成AI利用の相談](ai-in-class-question.md) — 同僚から授業で生成AIを使うかの意見を求められた
- [釣果ノート](fishing-log.md) — 夜釣りの釣果を紙のノートに記録している
- [教材ゲームを作りたい](game-material-idea.md) — 干潟の生き物を題材に授業用ゲームを作りたいが手が止まっている
- [GAS の実行時間制限](script-quota.md) — 1回の実行は6分まで
- [地元の海辺](hometown-shore.md) — 実家は三河湾沿い。今も同じ市内に住んでいる

<!-- file: explain-before-edit.md -->
---
name: explain-before-edit
description: コードを書き換える前に、何をどう変えるかを先に説明する
metadata:
  type: feedback
---

ユーザーからは、ファイルを書き換える前に変更方針を3行程度で説明してほしいと言われている。
2026年10月に Collect.gs を一度に大きく書き換えたとき、どこが変わったか追えないと言われたのがきっかけ。
**Why:** 自分で後から直せる状態にしておきたい、というのが本人の説明。
**How to apply:** 1回の変更は1関数まで。差分が50行を超えるときは分ける。

<!-- file: fix-first-on-error.md -->
---
name: fix-first-on-error
description: 詰まったときはヒントより先に動く修正を見せてほしい
metadata:
  type: feedback
---

GAS のエラーで詰まったとき、ヒントを段階的に出したら「先に直ったコードを見せて」と言われた（2026年11月、トリガーの権限エラー）。
その後、直ったコードを見てから原因の説明を読む、という順番で進めている。
**Why:** 作業できるのが週末の数時間しかないため（[[class-schedule]]）。
**How to apply:** エラー対応は「修正コード → 原因 → 再発防止」の順に出す。

<!-- file: free-text-optional.md -->
---
name: free-text-optional
description: フォームの自由記述欄を必須にしない
metadata:
  type: feedback
---

観察フォームの自由記述欄は必須にしない。2026年11月の整理（[[form-migration]]）でも3問とも任意のまま残した。
文字数の下限も付けない。
**Why:** 必須にした年に「特になし」が4割を超えたため。
**How to apply:** 集計では空欄を欠損でなく「記入なし」として数える。

<!-- file: gas-no-libraries.md -->
---
name: gas-no-libraries
description: GAS のライブラリ追加は使わず、標準サービスだけで書く
metadata:
  type: feedback
---

GAS ではライブラリ（スクリプトID で追加するもの）を使わない。標準サービスと Advanced Sheets Service までにする。
**Why:** 県の端末管理で外部スクリプトの承認に1か月以上かかったことがあるため（[[prefecture-it-guideline]]）。
**How to apply:** 日付処理も Utilities.formatDate で済ませる（[[date-format]]）。

<!-- file: keep-old-notation.md -->
---
name: keep-old-notation
description: 過去データの表記ゆれは修正せず、注記列で対応
metadata:
  type: feedback
---

巣穴データの初期（2014〜2016年）は潮位が「大潮」「おおしお」「大」と表記ゆれがあるが、元の値は直さない。
正規化した値は tide_norm 列を別に追加して入れる。
**Why:** 野帳に書かれた表記と一致させておくため。
**How to apply:** 正規化のルールは辞書として Normalize.gs に分けて置いている。

<!-- file: keep-raw-data.md -->
---
name: keep-raw-data
description: 観測とフォームの元データは上書きせず、加工は別シートで
metadata:
  type: feedback
---

巣穴データの元 CSV とフォームの回答シートは上書きしない。加工は raw_ を付けない別シートか別ファイルで行う。
2019年に表計算ソフトで並べ替えて列がずれ、半年分を紙のノートから打ち直したことがある。
**Why:** 紙の野帳と照合できる状態を残すため。
**How to apply:** スクリプトが元データに書き込むコードを含む場合は、実行前に必ず指摘する。関連：[[burrow-csv]]。

<!-- file: no-auto-feedback.md -->
---
name: no-auto-feedback
description: 生徒に返すコメント文を AI やスクリプトで生成しない
metadata:
  type: feedback
---

生徒に返すコメント文を GAS や生成AIで自動生成する機能は作らない、と2026年10月に明言された。
自動化してよいのは提出確認・転記・集計まで。
**Why:** コメントは1本ずつ読んで書くもの、というのが学年での取り決めでもあるため。
**How to apply:** 採点時間を減らす提案をするときも、コメント欄には触れない（[[grading-hours]]）。

<!-- file: no-correct-variable.md -->
---
name: no-correct-variable
description: コード中で correct / seikai / answer という名前を使わない
metadata:
  type: feedback
---

ユーザーから、変数名に correct・seikai・answer を使わないよう指示があった（2026年10月、Summary.gs のレビュー時）。
代わりに expected（想定していた値）や reference（参考値）を使う。
**Why:** シートの見出しやログに変数名がそのまま出て、生徒の目に触れることがあるため。
**How to apply:** 新しく関数や列を作るときも同じ。isCorrect は matchesExpected に置き換え済み。

<!-- file: no-score-display.md -->
---
name: no-score-display
description: 生徒が自分や他人の点数を見られる仕組みは作らない
metadata:
  type: feedback
---

生徒向けに点数や順位を表示する機能は作らない。フォームの「テスト」モードもオフにしている。
提出状況のシートも教員だけが見られる共有設定にしている（[[summary-dashboard]]）。
**Why:** 点数を見せた年は、次のレポートで点の取れる書き方に寄せる生徒が増えたため。
**How to apply:** 共有設定を変えるコードを書くときは、閲覧者に生徒のドメインを含めない。

<!-- file: no-student-names.md -->
---
name: no-student-names
description: 生徒名はコード・ログ・テストデータに一切入れない
metadata:
  type: feedback
---

生徒の氏名はコード、Logger の出力、テストデータ、コミットメッセージのどこにも入れない。識別は出席番号をハッシュ化した ID（8桁）で行う。
テストデータの名前欄はすべて「生徒001」形式にする。
**Why:** 県の個人情報の扱い（[[prefecture-it-guideline]]）に合わせるためと、ログを同僚に見せることがあるため。
**How to apply:** エラー時のログに行の中身を丸ごと出さない。出すのは行番号と ID だけ。

<!-- file: print-friendly.md -->
---
name: print-friendly
description: 配布用グラフはモノクロ印刷で判別できる形に
metadata:
  type: feedback
---

配布プリント用のグラフは、職員室のプリンタがモノクロなので白黒でも区別できるようにする。
線種（実線・破線・点線）とマーカー形状を必ず変える。色だけで区別しない（[[colorblind-palette]]）。
**Why:** 2026年度はカラー印刷の予算が理科で年間2,000枚までに減ったため。
**How to apply:** Chart.gs の series 設定に lineDashStyle を必ず入れる。

<!-- file: questions-not-marks.md -->
---
name: questions-not-marks
description: 生徒レポートには×を付けず、問いを書き込む
metadata:
  type: feedback
---

ユーザーは生徒の観察レポートに×を付けず、余白に問いを書き込んでいる（例：「この巣穴は朝と夕方で同じ数？」）。
コメント欄を GAS で一覧化するときも、欄名は「問いかけ」にしてほしいと言われた。
**Why:** 生徒が次のレポートで何を調べるかを、その問いから決めさせているため。
**How to apply:** 採点支援の機能を作るとき、正誤判定や×の記号を出す UI にしない。関連：[[grading-hours]]。

<!-- file: small-commits.md -->
---
name: small-commits
description: 1コミット1変更、メッセージは日本語
metadata:
  type: feedback
---

コミットは1つの変更ごとに分け、メッセージは日本語で書く。
2026年9月に Git を使い始めたとき、まとめてコミットして戻せなくなったことが1回あった。
**Why:** 授業の前日に壊れたら、その変更だけ戻せるようにしたいため。
**How to apply:** clasp push の前に必ずコミットする（[[dev-setup]]）。

<!-- file: test-on-copy.md -->
---
name: test-on-copy
description: 本番の回答シートでスクリプトを試さない
metadata:
  type: feedback
---

スクリプトの試験実行は、回答シートを複製した「_test」付きのファイルで行う。
2026年6月に本番シートで試して、提出時刻の列を全部上書きしたことがある。
**Why:** 授業中に生徒が回答を送っているシートなので、壊すと授業が止まるため。
**How to apply:** スクリプトの先頭で SpreadsheetApp.getActive().getName() に _test が含まれるか確認する処理を入れている。

<!-- file: units-in-headers.md -->
---
name: units-in-headers
description: シートの列見出しには単位を括弧で付ける
metadata:
  type: feedback
---

シートの列見出しには必ず単位を付ける。例：「水温(℃)」「巣穴数(個/0.25㎡)」。
2026年7月、部員が面積あたりと方形枠あたりを取り違えて4倍の値を発表しかけたことがある。
**Why:** 部員や他の先生がシートだけ見て誤読しないため。
**How to apply:** GAS でシートを生成するときも見出し定数に単位を含める。

<!-- file: fishing-log.md -->
---
name: fishing-log
description: 夜釣りの釣果を紙のノートに記録している
metadata:
  type: user
---

夜釣りの釣果は紙のノートに書いている。日付・潮・水温・釣れた魚と全長。2026年12月時点で4冊目。
スプレッドシートにしないのか聞いたら、堤防で濡れた手で書くので紙のほうがいい、との返事だった。
1冊目は2015年から。記録の項目は [[tidal-flat-survey]] の野帳とほぼ同じ。

<!-- file: grandfather-nori.md -->
---
name: grandfather-nori
description: 祖父は三河湾で海苔の養殖をしていた。漁場は埋め立てられた
metadata:
  type: user
---

ユーザーの祖父は三河湾で海苔の養殖をしていた。その漁場は1970年代の埋め立てでなくなり、今は工業用地になっている。
文化祭のパネルの背景に、祖父の家に残っていた海苔ひびの写真（白黒）を1枚使った（[[culture-fest-exhibit]]）。
写真の撮影年は裏書きから1962年。パネルのキャプションは「かつての三河湾の海苔漁場」とだけ入れた。

<!-- file: hometown-shore.md -->
---
name: hometown-shore
description: 実家は三河湾沿い。今も同じ市内に住んでいる
metadata:
  type: user
---

ユーザーの実家は三河湾沿いで、今も同じ市内に住んでいる。勤務校までは車で20分。
干潟観測の帰りに実家に寄ることが多く、観測日は夕食が実家になると言っていた（[[grandfather-nori]]）。
実家の裏の船だまりは今は使われておらず、2026年に一部が駐車場になった。

<!-- file: night-fishing.md -->
---
name: night-fishing
description: 週末の夜に堤防で夜釣りをする
metadata:
  type: user
---

ユーザーは月に2〜3回、土曜の夜に地元の堤防で夜釣りをしている。狙いはメバルとアナゴ。
出る日は潮位表で決めていて、日曜の作業開始が遅くなることがある（[[class-schedule]]）。
竿は2本、ヘッドライトは赤色光に切り替えられるものを使っている。

<!-- file: pickled-plums.md -->
---
name: pickled-plums
description: 毎年6月に梅干しを漬けている
metadata:
  type: user
---

ユーザーは毎年6月に梅干しを漬けている。2026年は南高梅を5kg、塩分は15%。
天日干しの日を決めるのに、週間予報を GAS で取得してメールさせる小さなスクリプトを7月に作った。
スクリプト名は umeboshi.gs。降水確率30%未満が3日続く日を探すだけの処理。

<!-- file: clasp-cache-path.md -->
---
name: clasp-cache-path
description: clasp の認証情報はユーザーディレクトリの .clasprc.json
metadata:
  type: reference
---

clasp のログイン情報は C:\Users\<ユーザー>\.clasprc.json に保存される。
プロジェクトごとの設定は .clasp.json で、rootDir は src にしてある。
.clasp.json は scriptId を含むので Git に入れていない（[[gitignore]]）。

<!-- file: date-format.md -->
---
name: date-format
description: シートとログの日付は yyyy-MM-dd
metadata:
  type: reference
---

シートとログの日付は yyyy-MM-dd、時刻を含むときは yyyy-MM-dd HH:mm。
Utilities.formatDate の第2引数は "Asia/Tokyo" を直接書く。
ファイル名に日付を入れるときは yyyyMMdd（ハイフンなし）。

<!-- file: drive-quota.md -->
---
name: drive-quota
description: 共有ドライブの容量はドメイン全体で共有
metadata:
  type: reference
---

学校ドメインの Drive 容量は全体で 100TB を共有。2026年11月時点の個人使用量は 38GB。
写真は1枚約 8MB なので、年に約 8GB 増える。
古い年度の写真は年1回 zip にまとめている。

<!-- file: editorconfig.md -->
---
name: editorconfig
description: インデントは2スペース、改行は LF
metadata:
  type: reference
---

リポジトリの .editorconfig は indent_style = space、indent_size = 2、end_of_line = lf。
*.md だけ trim_trailing_whitespace = false にしてある。
VS Code の EditorConfig 拡張を2026年9月に入れた。

<!-- file: gitignore.md -->
---
name: gitignore
description: .clasp.json と書き出した CSV を除外
metadata:
  type: reference
---

.gitignore には .clasp.json、node_modules/、export/*.csv を入れている。
export/ フォルダ自体は .gitkeep で残している。
.DS_Store と Thumbs.db も念のため入れた。

<!-- file: line-endings.md -->
---
name: line-endings
description: Git の CRLF 警告への対応
metadata:
  type: reference
---

git add のたびに「LF will be replaced by CRLF」と出ていたので、core.autocrlf を input に変えた（2026年9月）。
.gs ファイルは clasp pull 時に LF で落ちてくる。
設定は git config --global で入れた。

<!-- file: node-version.md -->
---
name: node-version
description: Node 20.18、npm 10
metadata:
  type: reference
---

自宅 PC の Node は 20.18.0、npm は 10.8。clasp はグローバルにインストール。
nvm-windows は入れていない。
clasp のバージョンは 2.4.2。

<!-- file: print-font.md -->
---
name: print-font
description: 配布プリントは BIZ UDゴシック 10.5pt
metadata:
  type: reference
---

配布プリントのフォントは BIZ UDゴシック、本文 10.5pt、見出し 14pt。
Google ドキュメントでは BIZ UDPGothic を選ぶ。
余白は上下 15mm、左右 12mm。

<!-- file: script-quota.md -->
---
name: script-quota
description: 1回の実行は6分まで
metadata:
  type: reference
---

GAS の1回の実行時間は6分まで、トリガーの合計は1日90分（Workspace for Education）。
Summary.gs は5クラス分で約40秒。
トリガーの状況は Apps Script の「実行数」画面で確認できる。

<!-- file: sheet-timezone.md -->
---
name: sheet-timezone
description: 回答シートのタイムゾーンが GMT になっていた
metadata:
  type: reference
---

2026年10月、去年作った回答シートのタイムゾーンが GMT のままで、提出時刻が9時間ずれていた。
ファイル → 設定 → タイムゾーンで GMT+09:00 Tokyo に直した。appsscript.json の timeZone も Asia/Tokyo。
新しいシートを作るときは最初にタイムゾーンを確認する。

<!-- file: ai-in-class-question.md -->
---
name: ai-in-class-question
description: 同僚から授業で生成AIを使うかの意見を求められた
metadata:
  type: project
---

2026年11月、理科の同僚から授業で生成AIを使うかどうか意見を求められ、理科会の資料（A4 1枚）の下書きを手伝った。
資料は県のガイドライン（[[prefecture-it-guideline]]）の要点3つの引用が中心で、ユーザー自身の意見欄は空欄のまま提出された。
**Why:** 12月の理科会で各教員が1枚ずつ持ち寄ることになったため。
**How to apply:** この件で追加の依頼があったら、ガイドラインの該当条文番号を併記する。

<!-- file: burrow-photo-count.md -->
---
name: burrow-photo-count
description: 方形枠の写真から巣穴数を自動カウントする試作。精度が出ていない
metadata:
  type: project
---

方形枠の写真から巣穴を自動で数える試作を2026年11月に始めた。Python + OpenCV で円形の暗い領域を検出する方式。
手で数えた値と比べると、乾いた砂では誤差1割以内だが、水が残っている写真では最大で2倍に数えてしまう。
**Why:** 部員が3人になり、1回の観測でのカウントに約2時間かかるようになったため（[[club-members]]）。
**How to apply:** 手で数えた値を正とし、自動カウントは参考列として別に保存する（[[keep-raw-data]]）。

<!-- file: club-members.md -->
---
name: club-members
description: 部員は現在3人、最大は14人
metadata:
  type: project
---

自然科学部の部員は2026年度は3人（2年2人、1年1人）。最大は2018年度の14人。
干潟観測は1回に最低2人で行う決まりなので、3人のうち1人が休むとユーザーと1人で行くことになる。
**Why:** 部員名簿と観測参加者の記録を Drive に残していて、その集計を頼まれた。
**How to apply:** 年度別の部員数グラフは名前を出さず人数だけにする（[[no-student-names]]）。来春の勧誘ポスターは [[culture-fest-exhibit]] の写真を流用予定。

<!-- file: colorblind-palette.md -->
---
name: colorblind-palette
description: 色覚多様性のある生徒のため、全グラフの配色を変えた
metadata:
  type: project
---

色覚多様性のある生徒が在籍していることを受けて、2026年5月に授業スライドと集計グラフの配色をすべて変えた。対象は GAS のグラフ6種とスライド約40枚。
赤緑の組み合わせを廃止し、カラーユニバーサルデザイン推奨配色セットの青・橙・黄の系統にした（[[cud-guide]]）。
**Why:** 授業中に凡例の区別がつかないと本人から申し出があったため。
**How to apply:** 新しいグラフも同じパレット定数 PALETTE を使い、線種やマーカーでも区別する。

<!-- file: culture-fest-exhibit.md -->
---
name: culture-fest-exhibit
description: 自然科学部の文化祭展示で巣穴データのグラフを作った
metadata:
  type: project
---

2026年9月の文化祭で、自然科学部が12年分の巣穴数のグラフをA1パネル2枚で展示した。
グラフは R で作成し、配色は [[colorblind-palette]] と同じ。部員紹介は学年と人数のみ。
**Why:** 部の勧誘と、地域の人に干潟の現状を見てもらうため。
**How to apply:** 来年もパネルを作るなら、スクリプト plot_panel.R を年だけ変えて流用する。

<!-- file: form-migration.md -->
---
name: form-migration
description: 観察記録フォームの設問を23問から14問に
metadata:
  type: project
---

観察記録フォームの設問が23問に増えていたので、2026年11月に14問へ整理した。
「天気」「気温」の2問は自動で入れられるので削除し、自由記述は3問を任意のまま残した（[[free-text-optional]]）。
**Why:** 生徒の入力に平均12分かかっていて、授業時間を圧迫していたため。
**How to apply:** 設問を変えたら Summary.gs の見出しマップも同時に直す（[[gas-rebuild]]）。

<!-- file: game-material-idea.md -->
---
name: game-material-idea
description: 干潟の生き物を題材に授業用ゲームを作りたいが手が止まっている
metadata:
  type: project
---

ユーザーは干潟の生き物を題材にした授業用のゲームを作りたいと2026年8月に言っていた。潮が引くと巣穴から出てくるカニを観察する、という案。
Scratch と GAS の HTML Service でそれぞれ試作を始めたが、どちらも初日の状態のまま止まっている。
**Why:** 実物の干潟に行けない雨の日や、部員以外の生徒に見せたいため。
**How to apply:** ゲームの話が出たら、潮の時刻は [[jma-tide-table]]、数のデータは [[burrow-csv]] が使えると伝える。

<!-- file: gas-rebuild.md -->
---
name: gas-rebuild
description: フォーム集計の GAS を Claude Code で作り直し中
metadata:
  type: project
---

授業の観察記録（Google フォーム）を集計する GAS（約1,200行）を、Claude Code で関数ごとに分けて作り直している。2026年10月開始。
今は Collect.gs / Summary.gs / Chart.gs の3ファイルに分割済みで、Feedback.gs が未着手。
**Why:** 年度替わりにフォームを作り直すたび、列番号の直書きで集計が壊れていたため。
**How to apply:** 列は番号でなく見出し名で引く。生徒名を扱わない方針は [[no-student-names]]。

<!-- file: grading-hours.md -->
---
name: grading-hours
description: 観察レポートの採点に週12時間
metadata:
  type: project
---

観察レポートの採点にユーザーは週およそ12時間かけている（2026年11月の記録、5クラス約190本）。
その影響で、干潟データの年次整理が9月から止まっている（[[tidal-flat-survey]]）。
**Why:** 1本ずつ問いを書き込む方式（[[questions-not-marks]]）なので、1本あたり約4分かかる。
**How to apply:** GAS で減らせるのは転記と集計の部分だけ。コメントの書き込みは自動化しない（[[no-auto-feedback]]）。

<!-- file: lab-notebook-template.md -->
---
name: lab-notebook-template
description: 部員用の実験ノートを Google ドキュメントでテンプレート化
metadata:
  type: project
---

部員用の実験ノートを Google ドキュメントのテンプレートにした。見出しは「日付・潮位・やったこと・気づいたこと・次に調べること」の5つ。
「結論」の見出しは入れないよう指定された。
**Why:** 1回の観測で結論が出ることはまずないので、という説明だった。
**How to apply:** テンプレートを直すときは5つの見出しの順番を変えない。保存先は [[shared-drive-folders]]。

<!-- file: no-answer-lesson.md -->
---
name: no-answer-lesson
description: 教員が答えを言わない50分授業を2回実施
metadata:
  type: project
---

ユーザーは「答えを言わない50分」という授業を2026年6月と10月の2回試した（題材は浸透圧と、干潟の巣穴分布）。
2回とも、開始35分前後で答えを板書していた。授業後のフォームで「最後に答えがわかってよかった」が両回とも最多回答。
**Why:** 生徒が自分で仮説を立てるまでの時間を確保するために設計した授業。
**How to apply:** 3回目の指導案を作るときは、板書計画に「答え」の欄を置かない形で出すよう頼まれている。フォームの設問は [[reflection-time-cut]] と共通。

<!-- file: reflection-time-cut.md -->
---
name: reflection-time-cut
description: 授業最後の振り返り10分が毎回削られている
metadata:
  type: project
---

指導案では毎時間の最後10分を振り返りフォームに充てているが、10月以降の14時間のうち12時間で実験を延長して振り返りを削った。
振り返りフォームの回答率は9月の88%から11月は21%に下がった。
**Why:** ユーザーの説明では、片付けと実験の延長で時間が押すため。
**How to apply:** 集計では振り返り欄が空の前提で処理する。振り返りを宿題に回す案は「家では書かない」と却下された。

<!-- file: rubric-backfire.md -->
---
name: rubric-backfire
description: 観察レポートにルーブリックを入れたら、生徒が評価語句をそのまま書くようになった
metadata:
  type: project
---

2026年4月から観察レポートに4観点のルーブリックを配った。6月の提出分で、約160本中およそ7割の考察に「根拠を示して」「比較して」などルーブリックの語句がそのまま入っていた。
前年の同じ課題では、自分で決めた比較軸（巣穴の向き、砂の色など）を書く生徒が十数人いたが、今年は2人だった。
**Why:** 評価の基準を事前に見せて公平にしたい、という学年会での決定で導入した。
**How to apply:** 集計でルーブリックの語句一致率を出すスクリプトを書いたが、扱いは保留中。ルーブリックを生徒に見せるタイミングは変更を検討中で、まだ決まっていない。

<!-- file: summary-dashboard.md -->
---
name: summary-dashboard
description: クラス別の提出状況をまとめるシートを作成中
metadata:
  type: project
---

クラス別・課題別の提出状況を1枚のシートにまとめる集計を作っている。行は課題（年間18本）、列はクラス（5クラス）。
提出率は出すが、点数の分布はシートに出さない（[[no-score-display]]）。
**Why:** 学年会で提出率だけ報告を求められているため。
**How to apply:** 更新はトリガーで毎朝6時。失敗時は自分宛てにメールが飛ぶようにしてある。

<!-- file: tidal-flat-survey.md -->
---
name: tidal-flat-survey
description: 毎月の大潮の日にコメツキガニの巣穴を数える観測、12年目
metadata:
  type: project
---

ユーザーは汐川干潟で、2014年12月から毎月の大潮の日にコメツキガニの巣穴の数を数えている。12年間で欠測は台風の2回だけ。
方形枠5か所 × 各3回のカウントで、大潮の日付は気象庁の潮位表から決める（[[jma-tide-table]]）。
**Why:** 月ごとに同じ条件で比べるため、潮位の条件を大潮の干潮前後2時間に固定している。
**How to apply:** 集計や日付処理を触るときは、観測日が月1回・大潮という前提を崩さない。データ本体は [[burrow-csv]]。

<!-- file: burrow-csv.md -->
---
name: burrow-csv
description: 12年分の巣穴カウントの CSV（4,300行）
metadata:
  type: reference
---

巣穴データの CSV は Drive の「自然科学部/干潟/data/burrows_all.csv」。2014年12月から12年分で約4,300行。
列は date, tide, quadrant, count_1, count_2, count_3, water_temp, note。
元データの扱いは [[keep-raw-data]]。観測の手順は [[tidal-flat-survey]]。

<!-- file: cud-guide.md -->
---
name: cud-guide
description: 配色の変更で参照した推奨配色セット
metadata:
  type: reference
---

配色変更では「カラーユニバーサルデザイン推奨配色セット」のガイドブックを参照した。
見え方の確認には Chrome の DevTools の Rendering にある色覚シミュレーションを使っている。
使っている HEX 値は Chart.gs の PALETTE 定数にまとめてある。

<!-- file: jma-tide-table.md -->
---
name: jma-tide-table
description: 大潮の日の決定に使う潮位表
metadata:
  type: reference
---

観測日は気象庁の潮位表（地点：三河）で決めている。年1回、翌年分の大潮の日を一覧にしてカレンダーに入れる。
2027年分は12月中に作る予定で、GAS で潮位表のテキストから大潮の干潮時刻だけ抜き出すスクリプトがある（TideParse.gs）。
観測の運用は [[tidal-flat-survey]]、夜釣りの日決めにも同じ表を使っている（[[night-fishing]]）。

<!-- file: prefecture-it-guideline.md -->
---
name: prefecture-it-guideline
description: 県立学校の情報セキュリティと生成AI利用の指針
metadata:
  type: reference
---

県教育委員会の「県立学校における情報セキュリティ対策基準」と、2026年4月改訂の生成AI利用のガイドラインに従っている。
個人情報を含むデータの外部サービス送信は禁止。PDF は共有ドライブ「理科_生物/規程」にある。
生徒の氏名・出席番号は個人情報として扱う区分になっている（[[no-student-names]]）。

<!-- file: shared-drive-folders.md -->
---
name: shared-drive-folders
description: 授業と部活の共有ドライブのフォルダ構成
metadata:
  type: reference
---

共有ドライブは「理科_生物」と「自然科学部」の2つ。授業のフォームは「理科_生物/2026/観察記録」に年度ごとに作る。
干潟の写真は「自然科学部/干潟/photos/YYYYMMDD」。実験ノートのテンプレートは「自然科学部/テンプレート」（[[lab-notebook-template]]）。
部の共有ドライブの管理者はユーザー1人で、部員は閲覧と追加のみ。

<!-- file: class-schedule.md -->
---
name: class-schedule
description: 空きコマは火曜3限と木曜5限、作業は主に週末
metadata:
  type: user
---

ユーザーが学校で使える空きコマは火曜3限と木曜5限だけ。平日夜は部活の片付けで19時過ぎに帰宅する。
Claude との作業はほぼ土曜の午前か日曜の夜。大潮の週末は干潟に出るので作業が飛ぶ（[[tidal-flat-survey]]）。
定期考査の前後2週間は作業依頼がほぼ来ない。

<!-- file: club-advisor.md -->
---
name: club-advisor
description: 自然科学部の顧問を2014年から担当
metadata:
  type: user
---

ユーザーは2014年度から自然科学部の顧問。活動は火・金の放課後と、月1回の干潟観測。
部の観測データは顧問のユーザーが Drive で管理している（[[burrow-csv]]）。
部員数の推移は [[club-members]] にまとめた。

<!-- file: dev-setup.md -->
---
name: dev-setup
description: VS Code + clasp で GAS をローカル管理
metadata:
  type: user
---

ユーザーは自宅の Windows PC で VS Code と clasp 2.4 を使い、GAS をローカルで管理している。
Node は 20 系（[[node-version]]）。Git は2026年9月から使い始めたばかりで、コミットは Claude に手伝ってもらっている。
学校の PC には clasp を入れられないので、作業は自宅で週末にまとめてやることが多い。

<!-- file: devices.md -->
---
name: devices
description: 防水デジカメ、方形枠、水温計など
metadata:
  type: user
---

干潟観測では防水デジカメ（OM SYSTEM TG-6）と 50cm×50cm の方形枠、棒状の水温計を使う。
写真は1回の観測で約80枚、Drive の日付フォルダに入れている（[[shared-drive-folders]]）。
写真からの自動カウントは試作中（[[burrow-photo-count]]）。

<!-- file: gas-experience.md -->
---
name: gas-experience
description: GAS は独学で約6年、スクリプトは1ファイル1,200行
metadata:
  type: user
---

ユーザーは GAS を独学で約6年使っている。今の集計スクリプトは Code.gs 1ファイルで約1,200行あった。
関数名はローマ字と英語が混ざっていた（例：shukei_main, makeGraph2）。
var 宣言と const が混在していたので、作り直しで揃えている（[[gas-rebuild]]）。

<!-- file: language-prefs.md -->
---
name: language-prefs
description: 説明は日本語、コード上の英単語は括弧で併記してほしい
metadata:
  type: user
---

ユーザーとのやり取りは日本語。GAS のメソッド名などは英語のまま出し、初出だけ日本語の説明を括弧で付ける。
エラーメッセージは原文を貼ったうえで訳を添えると、2026年10月に言われた。
長い説明より、手順を番号付きで3〜5個に分けるほうが通りがいい。

<!-- file: left-masters.md -->
---
name: left-masters
description: 大学院（修士）を2年目の途中で退学し、その翌年から教員
metadata:
  type: user
---

ユーザーは大学院の修士課程（干潟の底生生物を扱う研究室）に進んだが、2年目の途中で退学し、翌年に教員採用された。
文化祭展示のプロフィール欄を作ったとき、学歴は「理学部生物学科卒」までにしてほしいと指定された（[[culture-fest-exhibit]]）。
統計で R を使えるのは研究室時代の名残で、今も lme4 の書き方は覚えている（[[r-and-stats]]）。

<!-- file: r-and-stats.md -->
---
name: r-and-stats
description: R が使える。GAS ではやらない統計は R で処理
metadata:
  type: user
---

ユーザーは R 4.3 を自宅 PC に入れている。巣穴数の季節変動は R の一般化線形モデルで見ている。
GAS 側では平均と中央値までしか出さず、それ以上は CSV を書き出して R に渡す運用。
グラフは ggplot2 で作り、配色は [[colorblind-palette]] と同じものを使う。

<!-- file: role-biology-teacher.md -->
---
name: role-biology-teacher
description: 三河湾沿いの公立高校で生物を担当
metadata:
  type: user
---

ユーザーは愛知県の三河湾沿いにある公立高校の生物担当。2026年度は2年「生物基礎」4クラスと3年「生物」1クラスを持っている。
週の持ちコマは17。観察レポートはすべて Google フォーム経由で回収している（[[gas-rebuild]]）。
自然科学部の顧問も兼ねている（[[club-advisor]]）。

<!-- file: school-environment.md -->
---
name: school-environment
description: Google Workspace for Education と生徒1人1台の Chromebook
metadata:
  type: user
---

学校は Google Workspace for Education を契約しており、生徒は1人1台 Chromebook を持っている。
教員用 PC は Windows 11。外部サービスへのログインは県の指針で制限がある（[[prefecture-it-guideline]]）。
理科室の Wi-Fi は昼休みに混んで、フォーム送信が失敗したことが2026年6月に2回あった。
