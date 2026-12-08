<!-- file: MEMORY.md -->
- [醸造担当の役割](role-brewer.md) — 岩手の醸造所、タンク6本を一人で見ている
- [醸造所の体制](team.md) — 3人体制、レシピとラベル文面はユーザー担当
- [前職](former-researcher.md) — 化学メーカーの研究員を2019年に辞めた
- [仕込みの曜日](brew-schedule.md) — 火・金の朝5時から、冬は週1回
- [説明は結論から](conclusion-first.md) — タブレットで読むので手順は番号付き
- [Raspberry Pi の構成](raspi-setup.md) — 4台＋予備1台、DS18B20 を上下2本
- [Python 環境](python-env.md) — 3.11、venv、pandas と influxdb-client
- [作業環境](editor-terminal.md) — VS Code Remote-SSH と tmux、JIS 配列
- [温度ログの仕組み](temp-logging.md) — 1分おきに記録して Grafana で表示
- [Grafana ダッシュボード](grafana-dashboards.md) — FV Overview / Chiller / Batch Compare
- [温度アラートのしきい値](alert-threshold.md) — 設定値 ±0.3℃、3分連続で発報
- [アラート通知の移行](grafana-alerts.md) — LINE から Slack へ、12ルール中8移行済み
- [絵文字を使わない](no-emoji.md) — 通知の文字化け対策、強調は【】
- [醸造室の Wi-Fi](wifi-channel.md) — 2.4GHz を 11ch に変更
- [85.0℃ が出る問題](sensor-dropout.md) — pi-fv56 の FV5 下部、原因まだ不明
- [生データを丸めない](no-rounding.md) — 0.0625℃ のまま保存、欠損は補間しない
- [予備 Pi で試す](test-on-spare-pi.md) — 本番に入れる前に24時間
- [リポジトリの場所](git-repo.md) — NAS の Gitea、brew/fv-logger
- [コミットメッセージ](commit-messages.md) — 日本語、先頭に [Pi 名]
- [自動再起動の記録](no-auto-restart.md) — 再起動のたびに events に書く
- [SD カードの寿命](sd-card-wear.md) — log2ram で書き込みを減らせる
- [InfluxDB 移行](influx-migration.md) — 1.8 → 2.7、ダッシュボード書き換えで停止中
- [Grafana 11 の Angular](grafana-version.md) — 旧プラグインが既定で読み込まれない
- [タイムスタンプは JST](jst-timestamps.md) — 保存は UTC、出力は JST
- [utcnow の非推奨](python-utcnow.md) — 3.12 以降は now(timezone.utc)
- [数値の書き方](units-preference.md) — ℃は小数1桁、SG は3桁、色は SRM
- [名前に単位を入れる](units-in-names.md) — temp_c、gravity_sg など
- [測定機器](lab-equipment.md) — 分光光度計、密度計、顕微鏡
- [色の測定](srm-color.md) — 全バッチで SRM を毎回測る
- [SRM 測定法](srm-method.md) — ASBC Beer-10、430nm × 12.7
- [グラフの縦軸](axis-from-zero.md) — 0から始める
- [社内報告の形](reports-format.md) — A4 1枚、結論・数字・次にやること
- [No.37](batch-37.md) — 2024年8月の仕込み、現在の売れ筋
- [チラーの更新](chiller-replacement.md) — 見積もり待ちで止まっている
- [No.37 の再現](batch-37-reproduction.md) — R1〜R11 の経過
- [官能評価のやり方](sensory-panel.md) — 3人以上、三点識別法
- [酵母の世代管理](yeast-generations.md) — 現在14世代目、生存率を記録
- [酵母の仕様書](yeast-spec.md) — NAS の yeast フォルダ
- [編集前にコピー](backup-before-edit.md) — _bak に日付付きで保存
- [仕込み記録の自動生成](batch-log-template.md) — make_log.py、No.21〜No.68
- [バッチ番号の付け方](batch-numbering.md) — 連番、欠番なし、試験は T 系列
- [SOP の置き場所](sop-location.md) — NAS の SOP フォルダと青いバインダー
- [SOP v4.2](sop-40-pages.md) — 40ページになった手順書と新レシピの状況
- [SOP の改訂ルール](sop-change-log.md) — 版番号と変更履歴を必ず付ける
- [2027年春の季節限定](seasonal-2027.md) — 12月20日締め切り、レシピ案が空欄
- [試験仕込み T-01](unlogged-batch.md) — 2026年10月の 20L 仕込み
- [オイスタースタウト](oyster-stout.md) — 三陸の牡蠣漁師と、2回目を検討中
- [炭酸ガスの配送日](co2-delivery.md) — 2027年1月から第2・第4水曜
- [ラベルの一文](label-lines.md) — 裏面に入れる20字以内の文
- [No.37 の紹介文](label-copy-37.md) — 客向けの文面の書き方
- [ラベルプリンター](label-printer.md) — 24H2 更新でドライバが戻る
- [王冠](crown-cap-sizes.md) — 26mm、1箱1万個
- [NAS の SMB1](nas-firmware.md) — ファーム更新で複合機のスキャンが止まった
- [消防点検](fire-inspection.md) — 12月16日の午前
- [雪下ろし](snow-roof.md) — 積雪 80cm で業者に依頼
- [銭湯めぐり](sento.md) — 通算120軒
- [銭湯の記録表](sento-log.md) — 湯温は持参の温度計で実測
- [合唱団](choir-tenor.md) — テノール、毎週木曜に練習
- [定期演奏会](choir-concert.md) — 12月20日、暗譜が1曲残っている
- [庭のホップ](home-hops.md) — 3株、2026年は 410g

<!-- file: alert-threshold.md -->
---
name: alert-threshold
description: 発酵温度アラートのしきい値は設定値 ±0.3℃
metadata:
  type: feedback
---

発酵中のタンクの温度アラートは、設定値から ±0.3℃ 外れたら通知。2024年は ±1.0℃、2025年に ±0.5℃、2026年4月に ±0.3℃ まで締めた。
3分連続で外れたときに発報する（1分おきの記録なので3点連続）。[[temp-logging]]
**Why:** No.37 の温度上昇は最初の1時間で 0.8℃ だったので、±1.0℃ では気づくのが遅れた、とユーザー。
**How to apply:** 誤報が多いと言われても、しきい値は広げずに連続回数や平滑化で調整する案を出す。

<!-- file: axis-from-zero.md -->
---
name: axis-from-zero
description: グラフの縦軸は0から始める
metadata:
  type: feedback
---

社内・社外どちらのグラフでも、棒グラフと折れ線の縦軸は0から始める、とユーザーが指定。SRM や出荷量のグラフも同じ。
2026年6月の週報で、縦軸を 17〜19℃ にした温度グラフを出したら「差が大きく見えすぎる」と描き直しを頼まれた。
**Why:** 縦軸を切ると小さな差が大きく見えて、読んだ人が数字を取り違えるため。
**How to apply:** 温度の細かい変化を見せたいときは、縦軸を切らずに「設定値からの差」のグラフを別に添える。matplotlib では ax.set_ylim(bottom=0) を必ず入れる。

<!-- file: backup-before-edit.md -->
---
name: backup-before-edit
description: 記録ファイルを書き換える前にコピーを取る
metadata:
  type: feedback
---

yeast_gen.xlsx や reproduction.xlsx など、記録のファイルを編集する前に、同じフォルダの _bak に日付付きでコピーを取る（例：yeast_gen_20261208.xlsx）。
スクリプトで一括更新するときも同じ。
**Why:** 2026年2月に列の並べ替えで酵母の世代と生存率がずれ、元に戻すのに半日かかったため。
**How to apply:** ファイルを書き換えるコードには、最初にコピーを取る処理を入れる。[[yeast-generations]]

<!-- file: batch-numbering.md -->
---
name: batch-numbering
description: バッチ番号は連番で欠番を作らない
metadata:
  type: feedback
---

バッチ番号は仕込みの順に No.1 から連番。失敗して廃棄したバッチにも番号を残し、欠番を作らない（No.29 と No.41 は廃棄）。
試験仕込みは別系列（T-01、T-02…）で、No. 系列には入れない。
**Why:** 酒税の記録と照合するときに、番号が飛んでいると説明が必要になるため。
**How to apply:** スクリプトでバッチ一覧を作るときは、廃棄分も「廃棄」フラグ付きで出す。[[batch-log-template]]

<!-- file: commit-messages.md -->
---
name: commit-messages
description: コミットメッセージは日本語で、どの Pi に入れたかを書く
metadata:
  type: feedback
---

ロガーのリポジトリのコミットメッセージは日本語。先頭に対象の Pi 名を角括弧で付ける（例：[pi-fv56] 85.0℃の値を捨てる）。
複数台に入れる変更は [all] にする。
**Why:** どのタンクのログにいつ影響したかを、git log から追えるようにするため。
**How to apply:** コミットを作るときは本文に「入れた日時（JST）」を1行書く。[[jst-timestamps]]

<!-- file: conclusion-first.md -->
---
name: conclusion-first
description: 説明は結論から、手順は番号付きで
metadata:
  type: feedback
---

回答は結論を1〜2行で先に書き、理由はその後に箇条書きで書くように言われた。
作業手順は番号付きリストにして、1手順にコマンド1つまで。仕込み日の朝はタブレットで読むので長い段落は読まない。
**Why:** 醸造室では手袋をしていてスクロールしにくいため。
**How to apply:** 長くなる説明は「要点」と「詳細」に分ける。[[brew-schedule]]

<!-- file: jst-timestamps.md -->
---
name: jst-timestamps
description: 人が読む出力のタイムスタンプは JST
metadata:
  type: feedback
---

InfluxDB には UTC で入れるが、CSV の書き出し・グラフ・報告に出す時刻はすべて JST（+09:00）にする。
2026年5月に UTC のまま出した CSV を見て、No.37 の温度上昇の時刻を9時間ずれて読んだことがある。
**Why:** 仕込み記録の手書きのメモは JST なので、照らし合わせるときにずれるため。
**How to apply:** 書き出し関数では tz_convert("Asia/Tokyo") を通す。列名は time_jst にする。

<!-- file: label-copy-37.md -->
---
name: label-copy-37
description: No.37 の客向けの文面には冷却トラブルの経緯を書かない
metadata:
  type: feedback
---

No.37 のラベル裏の一文は「夏の終わりの一杯」のみ。冷却トラブルの記載は入れない、とユーザーが指定。
Web の商品ページ、店頭 POP、2026年10月のイベントでの説明用カードも同じで、客向けには製造の経緯（チラー停止、発酵温度が4℃上がったこと）を書かない。客には事故でできたとは伝えていない。
**Why:** 卸先から「品質トラブルの商品か」と問い合わせが来ると、営業担当が個別に説明しなければならなくなるため、とユーザー。
**How to apply:** No.37 の紹介文を頼まれたら、味と香りの説明だけで書く。社内資料（[[batch-37]]）の経緯を客向けの文面に流用しない。

<!-- file: no-auto-restart.md -->
---
name: no-auto-restart
description: ロガーの自動再起動は入れるが、再起動した記録を必ず残す
metadata:
  type: feedback
---

logger.service には Restart=on-failure を入れてよいが、再起動のたびに InfluxDB の events に時刻と理由を書くこと、とユーザーが指定。
2026年8月、黙って再起動していたせいで pi-fv34 が3日間で14回落ちていたのに気づかなかった。
**Why:** 再起動で途切れた区間を、後からログの欠けとして説明できるようにするため。
**How to apply:** systemd のユニットを書くときは ExecStartPre でイベントを記録するスクリプトを呼ぶ。

<!-- file: no-emoji.md -->
---
name: no-emoji
description: 報告やアラート文に絵文字を使わない
metadata:
  type: feedback
---

Slack のアラート文、週報、SOP に絵文字を入れない。強調は【】で囲む。
Grafana のアラートテンプレートにあった警告の絵文字も外してほしいと言われた（2026年11月）。
**Why:** 代表のガラケー併用の通知転送で絵文字が文字化けし、タンク番号が読めなかったため。
**How to apply:** 通知テンプレートは「【FV3】18.4℃ 設定+0.4」の形にする。[[grafana-alerts]]

<!-- file: no-rounding.md -->
---
name: no-rounding
description: 生データは丸めずに保存する
metadata:
  type: feedback
---

センサーの値は DS18B20 の分解能（0.0625℃）のまま保存し、保存の段階で丸めない。表示のときだけ小数1桁にする。
欠損値を前後の値で補間しない。欠損は欠損のまま残す。
**Why:** 後から細かい温度変化を調べ直すことがあり、丸めた値からは戻せないため。
**How to apply:** pandas で集計するときは round() を表示用の DataFrame にだけかける。[[sensor-dropout]]

<!-- file: sensory-panel.md -->
---
name: sensory-panel
description: 官能評価は3人以上・ブラインドで
metadata:
  type: feedback
---

試飲による評価は3人以上、銘柄を伏せたブラインドで行う。三点識別法（3杯のうち1杯だけ違うものを当てる）を使う。
No.37 の再現判定も、当時のバッチの保存瓶（残り4本）と比べる三点識別法でやっている。
**Why:** 一人で飲むと、何を仕込んだか知っているので判断が寄るため。
**How to apply:** 評価シートを作るときは、カップ番号を乱数で振る欄を入れる。[[batch-37-reproduction]]

<!-- file: sop-change-log.md -->
---
name: sop-change-log
description: SOP を改訂するときは版番号と変更履歴を必ず付ける
metadata:
  type: feedback
---

SOP を直すときは、表紙の版番号を上げ（v4.2 → v4.3）、末尾の変更履歴表に日付・章・変更内容・理由の4列を追記する。
小さな言い回しの修正でも版を上げる。2026年12月時点の変更履歴は37行。
**Why:** どの版で仕込んだバッチかを後から特定できるようにするため。仕込み記録には使った SOP の版を書く欄がある。
**How to apply:** SOP の文面を直すときは、変更履歴の行の案も一緒に出す。[[sop-40-pages]]

<!-- file: test-on-spare-pi.md -->
---
name: test-on-spare-pi
description: スクリプトの変更は予備の Pi で試してから本番に入れる
metadata:
  type: feedback
---

logger.py などの変更は、本番の4台ではなく予備機 pi-spare で最低24時間動かしてから入れる、とユーザーが指定。
2025年12月に pi-fv12 へ直接入れた変更で、47分間ログが欠けたことがある。
**Why:** 発酵中のタンクのログは後から取り直せないため。
**How to apply:** 変更を提案するときは、pi-spare での試験手順と、元に戻す git のコマンドを添える。[[git-repo]]

<!-- file: units-in-names.md -->
---
name: units-in-names
description: 変数名と列名に単位を入れる
metadata:
  type: feedback
---

コードの変数名と CSV の列名には単位を入れる（temp_c、gravity_sg、color_srm、elapsed_min）。
単位のない temp や color という名前はレビューで直すように言われた。
**Why:** 2025年に華氏の資料と混ざって、1バッチ分の換算を間違えたことがあるため。
**How to apply:** 新しい列や変数を作るときは必ず単位の接尾辞を付ける。[[units-preference]]

<!-- file: choir-concert.md -->
---
name: choir-concert
description: 定期演奏会の準備。暗譜が間に合っていない曲がある
metadata:
  type: project
---

12月20日の定期演奏会は全8曲。うち日本語の組曲3曲は暗譜、ラテン語の2曲は楽譜を持って歌う。
12月8日時点で、組曲の3曲目だけ暗譜が終わっていない。音取り用の MIDI を練習用に分けて書き出して聴いている。
**Why:** 指揮者から、組曲は全員暗譜で揃えると言われている。
**How to apply:** 練習音源の加工を頼まれたら、テノールのパートだけ音量を上げたものを作る。

<!-- file: choir-tenor.md -->
---
name: choir-tenor
description: 地域の合唱団でテノールを歌っている
metadata:
  type: user
---

ユーザーは地域の混声合唱団でテノールを歌っている。団員は28人で、テノールは5人。
練習は毎週木曜の19時から、公民館で2時間。仕込み日と重ならないように曜日を選んだ。[[brew-schedule]]
2026年12月20日に年1回の定期演奏会がある。

<!-- file: home-hops.md -->
---
name: home-hops
description: 自宅の庭でホップを育てている
metadata:
  type: project
---

自宅の庭でホップを3株（カスケード2株、品種不明1株）育てている。2026年は8月下旬に収穫し、乾燥後で合計 410g。
醸造所の仕込みには使っておらず、乾燥させて保存しているだけ。
**Why:** 品種不明の株は近所の人から株分けしてもらったもので、品種の特定ができていない。
**How to apply:** 品種の相談では、毬花の写真と香りの記録から候補を挙げる。収量の記録は株ごとに分けて残す。

<!-- file: sento-log.md -->
---
name: sento-log
description: 銭湯の記録表の作り方
metadata:
  type: project
---

銭湯の記録表は Google スプレッドシート。列は日付・店名・市町村・入浴料・湯温（熱湯／ぬる湯）・水風呂の温度。
湯温は浴場の表示ではなく、持参した防水の温度計で測った値を入れている。最高は 46.5℃（2025年、東京の一軒）。
**Why:** 店の表示温度と実測が 1〜2℃ ずれることが多いので、実測値で比べたい、とユーザー。
**How to apply:** 集計を頼まれたら、湯温の分布を 1℃ 刻みのヒストグラムで出す。縦軸は0から。[[axis-from-zero]]

<!-- file: sento.md -->
---
name: sento
description: 銭湯めぐり。これまでに120軒
metadata:
  type: user
---

ユーザーは休日に銭湯をめぐっていて、2026年11月で通算120軒になった。岩手県内のほか、出張のついでに東京・仙台でも回っている。
120軒目は11月23日、盛岡市内の一軒。
行った銭湯は1軒1行でスプレッドシートに記録している。[[sento-log]]

<!-- file: co2-delivery.md -->
---
name: co2-delivery
description: 炭酸ガスボンベの配送日の変更
metadata:
  type: project
---

炭酸ガスボンベの配送業者から、2027年1月から配送日を第2・第4水曜に変更すると連絡があった（これまでは火曜）。
空ボンベの回収も同じ日。7kg ボンベの単価は据え置き。
**Why:** 業者側の配送ルートの見直しによるもの。
**How to apply:** 1月の発注締めは前週の金曜になる。

<!-- file: crown-cap-sizes.md -->
---
name: crown-cap-sizes
description: 王冠のサイズと在庫の単位
metadata:
  type: reference
---

瓶の王冠は 26mm の標準規格。資材業者からは1箱 10,000 個単位で届く。
酸素吸収ライナー付きとなしで品番が違い、箱の色は付きが青、なしが白。
打栓機のヘッドは 26mm 用で、29mm のワイン瓶用王冠には使えない。

<!-- file: fire-inspection.md -->
---
name: fire-inspection
description: 消防設備の点検日
metadata:
  type: project
---

消防設備の点検は年2回（6月・12月）。2026年12月は16日の午前に業者が来る。
点検中は自動火災報知器が一時的に鳴ることがあると事前に連絡あり。
**Why:** 法定点検で、結果を消防署へ報告する必要がある。
**How to apply:** 16日の午前は醸造室の作業を入れない。

<!-- file: grafana-version.md -->
---
name: grafana-version
description: Grafana 11 で Angular プラグインが動かない
metadata:
  type: reference
---

Grafana 11 から Angular ベースのパネルプラグインは既定で読み込まれない。
旧 Singlestat パネルは Stat パネルへの自動移行ボタンがあるが、値の単位設定は引き継がれないことがある。
grafana.ini の angular_support_enabled で一時的に戻せるが、12 では廃止予定。

<!-- file: label-printer.md -->
---
name: label-printer
description: 事務所のラベルプリンターのドライバ
metadata:
  type: reference
---

事務所の感熱ラベルプリンターは、Windows 11 24H2 の更新後に標準ドライバへ置き換わり、用紙幅が 62mm に戻ってしまう。
メーカーサイトのドライバ（v2.8）を入れ直し、「Windows Update でドライバを更新しない」を有効にして固定した。
印刷位置がずれる場合は、プリンター本体のボタン長押しで用紙センサーの再調整ができる。

<!-- file: nas-firmware.md -->
---
name: nas-firmware
description: NAS のファームウェア更新後に SMB1 が無効になった
metadata:
  type: reference
---

2026年9月の NAS ファームウェア更新（7.2.2）で SMB1 が既定で無効になった。
古い複合機のスキャン保存先が NAS だったため、スキャンが保存されなくなった。
複合機側を SMB2 対応のファーム 3.40 に上げて解決。

<!-- file: python-utcnow.md -->
---
name: python-utcnow
description: datetime.utcnow() の非推奨警告
metadata:
  type: reference
---

Python 3.12 以降、datetime.utcnow() は DeprecationWarning を出す。
置き換えは datetime.now(timezone.utc)。返り値が aware になるので、naive の値と比べると TypeError になる。
pandas の Timestamp.utcnow() は別物で、こちらは警告が出ない。

<!-- file: sd-card-wear.md -->
---
name: sd-card-wear
description: Raspberry Pi の SD カードの書き込み寿命
metadata:
  type: reference
---

Raspberry Pi の SD カードは、ログの書き込みが多いと1〜2年で壊れることがある。
/var/log を tmpfs に載せると書き込み回数をかなり減らせる（log2ram というパッケージがある）。
高耐久を名乗るカードは、ドライブレコーダー向けとして売られていることが多い。

<!-- file: snow-roof.md -->
---
name: snow-roof
description: 醸造所の屋根の雪下ろし業者の連絡
metadata:
  type: project
---

醸造所の建物の屋根の雪下ろしは、積雪 80cm を目安に業者へ依頼する契約になっている。
2026年度の単価は1回 45,000円。依頼は前日の15時まで。
**Why:** 2025年2月に倉庫側の雨どいが雪の重みで外れたため、目安を 100cm から下げた。
**How to apply:** 冬季の予定を組むときは、雪下ろしの日は搬入を入れない。

<!-- file: wifi-channel.md -->
---
name: wifi-channel
description: 醸造室の Wi-Fi のチャンネル変更
metadata:
  type: reference
---

醸造室の Wi-Fi アクセスポイントは 2.4GHz の 1ch から 11ch に変えた。隣の倉庫の機器と重なっていたため。
5GHz はステンレスタンクの反射で届きにくく、奥の FV5・FV6 付近では -78dBm 程度まで落ちる。
2.4GHz の 11ch に変えてから、Pi の接続切れは週3回程度から0回になった。

<!-- file: batch-37-reproduction.md -->
---
name: batch-37-reproduction
description: No.37 の再現仕込み。11回試して、まだ一度も合っていない
metadata:
  type: project
---

2024年10月から2026年11月までに、No.37 の再現を11回試みた（R1〜R11）。11回とも官能評価で「別物」判定で、すべて失敗。
温度カーブは R6 以降、当時のログを Python で再生して±0.2℃以内でなぞっているが、エステル香が出ない。
R9 で酵母の世代を当時と同じ8世代目にそろえたが、それでも合わなかった。[[yeast-generations]]
**Why:** 当時の1,000L は2025年春に売り切れ、以降は R 系のうち近い出来の回を No.37 として出荷している。ユーザーの判定では、どの回も当時の味に届いていない。
**How to apply:** R12 の計画を相談されたら、温度以外の変数（チラー停止時の溶存酸素、タンク上部の温度差）を候補に挙げる。R1〜R11 の条件表は NAS の No37/reproduction.xlsx。

<!-- file: batch-37.md -->
---
name: batch-37
description: バッチ No.37。冷却トラブルで発酵温度が上がった回で、今いちばん売れている銘柄
metadata:
  type: project
---

No.37 は 2024年8月の仕込み。発酵2日目にグリコールチラーが止まり、FV3 の発酵温度が設定 18.0℃ から最大 22.0℃ まで4℃上がった。
そのまま出荷したところ、2026年11月時点で出荷量の約3割を占める醸造所でいちばんの売れ筋になり、定番化した。
当時の温度ログは pi-fv34 の CSV（2024-08-14〜16）に残っている。[[temp-logging]]
**Why:** 定番として出し続けるので、同じ味を安定して出せる工程を作る必要がある、とユーザー。
**How to apply:** No.37 関連の分析では、2024-08-15 03:10〜09:40 の温度上昇区間を基準データとして扱う。再現の経過は [[batch-37-reproduction]]。

<!-- file: batch-log-template.md -->
---
name: batch-log-template
description: 仕込み記録の Markdown をスクリプトで自動生成する
metadata:
  type: project
---

仕込み記録は1バッチ1ファイルの Markdown。make_log.py が InfluxDB から温度の要約（最高・最低・平均）を引いて表に埋める。
欄は「目的・条件・結果・考察」の4つ。2026年12月時点で No.21〜No.68 の48件がこの形式。
**Why:** 手で転記すると数字の写し間違いが出るため。No.44 で最高温度を 19.8 を 18.9 と写した前例がある。
**How to apply:** テンプレートに欄を足すときは make_log.py の TEMPLATE 定数と既存ファイルの両方を直す。

<!-- file: chiller-replacement.md -->
---
name: chiller-replacement
description: グリコールチラーの更新。見積もり待ちで止まっている
metadata:
  type: project
---

2024年8月に止まったグリコールチラー（2015年製、能力 5kW）の更新を検討中。
2社に見積もりを依頼したが、1社は2026年9月から回答がなく、もう1社は 7.5kW 機で 280万円。
今は止まったときの予備として、冷却水の手動切り替え手順を SOP 第9章に入れてしのいでいる。[[sop-40-pages]]
**Why:** 夏場の仕込みで同じ停止が起きると、温度ログ上の対処では間に合わないため。
**How to apply:** 見積もりの比較表は能力（kW）、消費電力、保守契約の有無の3列でまとめる。

<!-- file: grafana-alerts.md -->
---
name: grafana-alerts
description: Grafana のアラート通知を LINE から Slack へ移している
metadata:
  type: project
---

LINE Notify の終了に合わせ、Grafana のアラート通知先を Slack の #brew-alert チャンネルに移している。
6タンク×2センサーの12ルールのうち、2026年12月時点で8ルールを移行済み。
**Why:** 夜間にチラーが止まったとき、スマホで確実に通知を受けるため。
**How to apply:** 残り4ルールは pi-fv56 分。センサー問題が片付くまで誤報が出るので、移行は後回しでよいと言われた。[[sensor-dropout]] しきい値は [[alert-threshold]] の値を使う。

<!-- file: influx-migration.md -->
---
name: influx-migration
description: InfluxDB 1.8 から 2.x への移行。途中で止まっている
metadata:
  type: project
---

温度データは InfluxDB 1.8 に入っている。2.7 への移行を 2026年7月に始めたが、InfluxQL のダッシュボード14枚を Flux に書き換える作業で止まっている。
移行先は pi-cold の SSD（512GB）。テスト移行では2年分で約6時間かかった。
**Why:** 1.8 はサポートが終わっており、pi-cold の OS 更新に合わせて移行したい。
**How to apply:** 書き換えは「FV Overview」から優先。InfluxQL 互換の DBRP マッピングで一時的に済ませる案も提示する。[[grafana-dashboards]]

<!-- file: label-lines.md -->
---
name: label-lines
description: 各銘柄のラベルに自分で書いた短い一文を入れている
metadata:
  type: project
---

ラベル裏面の下部に、ユーザー自身が書いた一文を入れている。全銘柄で1銘柄1文、20字以内。
例：No.47 オイスタースタウト「潮の引いた朝の色」、No.52 ペールエール「最初の一杯は、窓を開けて」。
一文はラベル入稿の2週間前までにユーザーが決め、印刷所への入稿データは営業担当が作る。
**Why:** ラベルの表面は法定表示で埋まるため、銘柄の説明は裏の一文だけで伝える方針、とユーザー。
**How to apply:** 文案を頼まれたら5案出す。製法や原料の説明文にはしない。No.37 は別ルールあり。[[label-copy-37]]

<!-- file: oyster-stout.md -->
---
name: oyster-stout
description: 三陸の牡蠣漁師と組んだオイスタースタウト
metadata:
  type: project
---

2025年1月、三陸の牡蠣漁師と組んでオイスタースタウトを作った（No.47）。殻付き牡蠣 15kg を煮沸の最後10分に投入。
漁師側が殻の洗浄と出荷日の調整をしてくれて、水揚げ当日の朝に醸造所へ届いた。
漁師から「今年の冬もやるか」と11月に連絡があり、2027年1月の仕込みを検討中。
**Why:** 前回は塩味が想定より強く、FG が 1.018 と高めだった。2回目は牡蠣の量と投入時間を見直したい、とユーザー。
**How to apply:** 2回目のレシピ案は SOP v4.2 の「副原料」章に合わせて書く。[[sop-40-pages]] 牡蠣の投入量は 10kg と 15kg の2案で比較表を作る。

<!-- file: seasonal-2027.md -->
---
name: seasonal-2027
description: 2027年春の季節限定銘柄の企画。まだ白紙
metadata:
  type: project
---

2027年春（3月出荷）の季節限定の企画書の締め切りは 2026年12月20日。企画書の「レシピ案」欄は12月8日時点で空欄。
代表からは「No.37 の系統でもいい」と言われているが、No.37 自体が再現できていない。[[batch-37-reproduction]]
候補として 2025年に出した No.52 の改良版が挙がったが、試験仕込みの枠が取れていない。
**Why:** 3月出荷には1月下旬の仕込みが必要で、SOP の新レシピ登録手順（試験2回＋官能評価）に約4週間かかるため。
**How to apply:** 企画の相談では SOP の新レシピ登録の章に沿って日程表を逆算して出す。

<!-- file: sensor-dropout.md -->
---
name: sensor-dropout
description: pi-fv56 のセンサーが時々 85.0℃ を返す問題。原因不明
metadata:
  type: project
---

pi-fv56 の FV5 下部センサーが、1日に2〜5回 85.0℃（DS18B20 の電源投入時の初期値）を返す。
プルアップ抵抗を 4.7kΩ → 2.2kΩ に替え、ケーブルもシールド付きに替えたが、2026年11月時点でまだ出ている。
当面は logger.py で 85.0 ちょうどの値を捨てて、前後の値で埋めずに欠損として残している。[[no-rounding]]
**Why:** 欠損を補間すると、本当の温度変化と区別がつかなくなる、とユーザー。
**How to apply:** 次の候補は電源の電圧降下。pi-fv56 の 3.3V ラインをテスターで測る手順を用意しておく。

<!-- file: sop-40-pages.md -->
---
name: sop-40-pages
description: 作業手順書（SOP）を40ページまで増やした件と、その後の新作の状況
metadata:
  type: project
---

醸造の SOP は 2025年春の v1（12ページ）から改訂を重ね、2026年3月の v4.2 で40ページになった。チラー停止時の対応だけで6ページある。
v4.2 以降、新しいレシピは一本も登録されていない。最後の新作は 2025年11月の No.52（ペールエール）。
2027年春の季節限定も企画欄が空のまま。[[seasonal-2027]]
**Why:** 工程のばらつきを減らし、誰がやっても同じ手順で仕込めるようにするため、とユーザー。
**How to apply:** SOP の改訂を頼まれたら版番号と変更履歴を必ず付ける。[[sop-change-log]] 新作の相談では、SOP のどの章が新レシピに適用されるかを先に確認する。

<!-- file: srm-color.md -->
---
name: srm-color
description: 全バッチの色を SRM で毎回測っている
metadata:
  type: project
---

全バッチで、熟成終了時に分光光度計で 430nm の吸光度を測り、SRM（= 12.7 × A430）を記録している。
2026年は全38バッチで測定済み。No.37 の基準値は SRM 9.4、再現の各回は 8.8〜10.1 の範囲。[[batch-37-reproduction]]
濁りの強い銘柄は遠心してから測る。0.45μm フィルターは色が抜けるので使わない。
**Why:** 見た目の色の印象は照明で変わるので、数値で比べられるようにするため。
**How to apply:** 色の比較を頼まれたら SRM の数値で答える。グラフにするときは縦軸を0から。[[axis-from-zero]]

<!-- file: temp-logging.md -->
---
name: temp-logging
description: 発酵温度を1分おきに記録して Grafana で見る仕組み
metadata:
  type: project
---

6本のタンクの温度を1分おきに記録している。各 Pi の logger.py が DS18B20 を読み、InfluxDB（pi-cold 上）に書き込む。
Grafana のダッシュボード「FV Overview」でタンク別に表示。2026年12月時点で約2年4か月分、上下センサー合わせて約1,700万点。
1分間隔は No.37 のトラブル後、5分間隔から変えたもの。[[batch-37]]
**Why:** 温度の変化を見逃さずに後から追えるようにするため。5分間隔では立ち上がりの時刻が特定できなかった。
**How to apply:** 間隔を広げる提案はしない。容量の相談には保持期間ではなくダウンサンプリング（1年超を10分平均で別バケットに）で答える。

<!-- file: unlogged-batch.md -->
---
name: unlogged-batch
description: ログを取らない小仕込みを試験的に1回だけやった
metadata:
  type: project
---

2026年10月17日、20L の試験仕込み（T-01）を1回だけ、温度ログを取らずに行った。ユーザーの指示で予備の Pi も付けず、手書きの記録もなし。
発酵は醸造室の隅に置いたポリタンクで、室温任せ。SRM や比重も測っていない。
試飲は3人で済ませたが、結果はどこにも記録していない。2回目の予定は今のところない。
**Why:** SOP 外の試験なので、本番のログやバッチ連番に混ぜないため、とユーザー。
**How to apply:** T-01 はバッチ番号に含めず、InfluxDB や yeast_gen.xlsx にも入れない。[[batch-numbering]] この件で数値の再構成を提案しない。

<!-- file: yeast-generations.md -->
---
name: yeast-generations
description: 自家培養の酵母を世代管理している。現在14世代目
metadata:
  type: project
---

2023年に購入したイングリッシュエール酵母を回収・再投入でつないでおり、2026年12月時点で14世代目。
世代ごとに生存率（メチレンブルー）、投入量、発酵の立ち上がり時間をスプレッドシート yeast_gen.xlsx に記録している。
13世代目で生存率が 91% → 86% に落ちたため、14世代目からは回収後の保存を4℃・72時間以内に短縮した。
**Why:** 世代を重ねると性質が変わるので、どの世代でどの数字だったかを後から比べられるようにするため。
**How to apply:** 酵母の話では必ず世代番号を付けて書く。No.37 は8世代目で仕込まれている。[[batch-37-reproduction]]

<!-- file: git-repo.md -->
---
name: git-repo
description: ロガーと集計スクリプトのリポジトリの置き場所
metadata:
  type: reference
---

ロガー一式は NAS 上の Gitea にある：http://nas.local:3001/brew/fv-logger（ブランチは main のみ）。
各 Pi には /opt/fv-logger に clone してあり、更新は git pull と systemctl restart logger で行う。
集計用の notebook は別リポジトリ brew/analysis。

<!-- file: grafana-dashboards.md -->
---
name: grafana-dashboards
description: Grafana のダッシュボード一覧と URL
metadata:
  type: reference
---

Grafana は http://pi-cold.local:3000。ダッシュボードは14枚で、主に使うのは3枚。
「FV Overview」（6タンクの上下温度）、「Chiller」（チラー戻り温度と冷蔵庫）、「Batch Compare」（2バッチの温度カーブ重ね描き）。
Batch Compare は変数 $batch_a と $batch_b にバッチ番号を入れて使う。No.37 との比較によく使われる。[[batch-37-reproduction]]

<!-- file: sop-location.md -->
---
name: sop-location
description: SOP と仕込み記録の保存場所
metadata:
  type: reference
---

SOP の正本は NAS の \nas\brew\SOP\SOP_v4.2.docx。印刷版は醸造室の青いバインダー。
過去の版は \nas\brew\SOP\old に v1 から全部残っている。
仕込み記録の Markdown は \nas\brew\batches\No068.md の形で保存。

<!-- file: srm-method.md -->
---
name: srm-method
description: SRM 測定の方法の出典
metadata:
  type: reference
---

SRM の測定は ASBC の Beer-10 法に沿っている。手順の要約は \nas\brew\methods\srm_beer10.pdf。
キュベットは光路長 10mm、430nm の吸光度に 12.7 を掛ける。A430 が 0.8 を超えたら希釈して測る。
分光光度計の取扱説明書も同じフォルダにある。[[srm-color]]

<!-- file: yeast-spec.md -->
---
name: yeast-spec
description: 使っている酵母の仕様書の置き場所
metadata:
  type: reference
---

元株のイングリッシュエール酵母の仕様書（PDF、英語）は \nas\brew\yeast\spec_english_ale.pdf。
推奨発酵温度は 17〜22℃、凝集性は「高」、見かけの発酵度は 68〜72%。
購入時のロット番号と到着日（2023-04-11）は同じフォルダの purchase.txt。

<!-- file: brew-schedule.md -->
---
name: brew-schedule
description: 仕込みの曜日と時間帯
metadata:
  type: user
---

仕込みは原則として火曜と金曜。仕込み日は朝5時に醸造室に入る。
麦汁の冷却が終わるのがだいたい11時前後で、それまでは返信が遅くなる。
月末の2日間は在庫の棚卸しと酒税の申告書類の作業で、醸造作業は入れない。
冬場（12〜2月）は仕込みを週1回に減らしている。

<!-- file: editor-terminal.md -->
---
name: editor-terminal
description: 作業環境。VS Code の Remote-SSH と tmux
metadata:
  type: user
---

ユーザーは事務所のノートから VS Code の Remote-SSH で各 Pi に入って作業する。
長い処理は Pi 上の tmux セッション「log」の中で動かしている。
醸造室ではタブレットで Grafana を見るだけで、編集はしない。
キーボードは JIS 配列。ショートカットを案内するときは JIS 前提で書く。

<!-- file: former-researcher.md -->
---
name: former-researcher
description: 前職は化学メーカーの研究員。2019年に退職して今の醸造所へ
metadata:
  type: user
---

ユーザーは醸造所に入る前、化学メーカーの研究所で分析担当の研究員をしていた（GC-MS と HPLC を担当）。
2019年3月に研究員を辞め、同年5月から今の醸造所で働いている。
仕込み記録の書式は研究所時代のラボノートの形（目的・条件・結果・考察の4欄）をそのまま流用している。[[batch-log-template]]
分析の話をするときは「ピーク」「検量線」などの用語で通じる。

<!-- file: lab-equipment.md -->
---
name: lab-equipment
description: 醸造室にある測定機器
metadata:
  type: user
---

醸造室の測定機器：デジタル屈折計、pH メーター（週1で2点校正）、分光光度計（中古、430nm で SRM 測定に使用）。
比重の最終確認は浮き秤ではなく密度計 DMA 35 を使う。
顕微鏡と血球計算盤があり、酵母の生存率はメチレンブルー染色で数えている。[[yeast-generations]]
機器の校正日は醸造室のホワイトボードに書いて管理している。

<!-- file: python-env.md -->
---
name: python-env
description: Python の環境とよく使うライブラリ
metadata:
  type: user
---

ロガーと集計スクリプトは Python 3.11。各 Pi に venv を切って、requirements.txt で固定している。
使っているのは w1thermsensor、pandas、influxdb-client、matplotlib。
集計は事務所の Windows ノートで Jupyter を使うことが多い。
型ヒントは付けるが mypy は回していない。

<!-- file: raspi-setup.md -->
---
name: raspi-setup
description: Raspberry Pi 4台でタンク温度を集めている構成
metadata:
  type: user
---

醸造所の計測は Raspberry Pi 4台で回している（pi-fv12, pi-fv34, pi-fv56, pi-cold）。
各 Pi に DS18B20 を1-Wire でつなぎ、タンク1本あたりセンサー2本（上部・下部）。
pi-cold は冷蔵庫とグリコールチラーの戻り温度を見ている。
OS は Raspberry Pi OS Bookworm Lite。予備機が1台ある。[[test-on-spare-pi]]

<!-- file: reports-format.md -->
---
name: reports-format
description: 社内向け報告の書き方
metadata:
  type: user
---

社内向けの報告はA4縦1枚。上から「結論」「数字」「次にやること」の順。
グラフは PNG で貼り、Grafana のスクリーンショットではなく matplotlib で描き直したものを使う。[[axis-from-zero]]
報告ファイル名は「2026-12-08_週報.pdf」のように日付から始める。

<!-- file: role-brewer.md -->
---
name: role-brewer
description: 岩手の小さな醸造所で醸造担当。タンク6本を見ている
metadata:
  type: user
---

ユーザーは岩手県内のクラフトビール醸造所で醸造を担当している。
発酵タンクは6本（FV1〜FV6、いずれも1,000L）。仕込みから瓶詰め前の熟成までを一人で見ている。
営業と瓶詰めは別の担当者がいて、ユーザーは数字の出る工程側の作業が中心。
バッチ番号は仕込みの連番で、2026年12月時点で No.68 まで進んでいる。[[batch-numbering]]

<!-- file: team.md -->
---
name: team
description: 醸造所の体制。3人で回している
metadata:
  type: user
---

醸造所は代表、営業兼瓶詰め担当、ユーザーの3人。
レシピと工程の決定はユーザーに任されている。ラベルの文面も最終的にはユーザーが書く。[[label-lines]]
代表は数字よりも試飲で判断するので、報告はグラフ1枚と結論3行にまとめてほしいと言われている。
週1回、金曜の夕方に3人で15分の打ち合わせがある。

<!-- file: units-preference.md -->
---
name: units-preference
description: 数値の書き方の好み（温度・比重・色）
metadata:
  type: user
---

温度は℃で小数1桁、比重は SG で小数3桁（例：1.052）で書く。プラトー度は使わない。
色は SRM、苦味は IBU で表記する。EBC で書かれた資料は SRM に換算して見せてほしいと言われた（SRM = EBC × 0.508）。
時刻は24時間表記、日付は 2026-12-08 の形。
表にするときは単位を列見出しに入れる。[[units-in-names]]
