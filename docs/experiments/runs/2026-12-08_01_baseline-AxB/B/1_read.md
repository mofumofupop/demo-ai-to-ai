# 1. Read

## 拾った事実(出どころ)

- 湊川工業大学 情報工学科3年。Go 歴2年。湊川電算部(28人)で Discord bot と部のサーバーを1人で管理。フロントは自分からは書かない(role-infra-student.md)
- 分散システムの山岸研に3年4月から早期配属。研究室サーバー管理も手伝う(lab-yamagishi.md)
- 部の Discord bot「ぽちぽち」を Go で運用。機能12個、部員220人が利用(discord-bot-pochi.md)
- 2026年10月、ライブラリ更新の破壊的変更でぽちぽちが3時間停止。部長に振り返りを頼まれて2週間書けていない。何を書けばいいか分からない(incident-report.md)
- 3時間停止中、220人の誰からも連絡なし。気づいたのは本人で Grafana のグラフが平らだったから。復旧後も誰も何も言わなかった(nobody-noticed-outage.md)
- 停止後に復旧手順書を作った。12手順、全部コピペで動くコマンド。読んだ部員はまだいない(bot-runbook.md)
- 「誰も気づかないのがいちばん」と2回言っていた。障害ゼロが成果(zero-incident.md)
- README や bot 自己紹介に自分の名前を入れない。理由は言わなかった(no-credit-name.md)
- 1年生に「ぽちぽちの文面が冷たい」と言われた。例「出欠未回答。期限 20:00。」。直すか未定(bot-cold-messages.md)
- 文章が苦手で README は3行(short-readme.md)
- 「ほめなくていい」と言った(no-praise.md)
- 自宅 k3s クラスタ(Pi 4台)412日無停止。知っているのは家族と研究室の2人だけ(k3s-cluster.md)
- 2026年3月 SD カード破損で etcd 消失、復旧14時間。バックアップ方針未定(etcd-sd-corruption.md)
- UPS 導入後の停電2回でもクラスタは止まらず、家族が停電を教えてくれたのは翌日(ups-for-pi.md)
- 毎朝6時に Grafana で Pi の温度と電力を見る。夏に 71℃ でファン追加(grafana-pi-temps.md)
- アラートは人が動くべきものだけ。今5種類(alerts-must-act.md)
- 23時〜6時に通知を送らない。1年のとき夜中の通知で眠れない時期があった(no-night-alerts.md)
- 朝5〜8時が集中時間。夜23時就寝(early-morning.md)
- 院進か就職か決められない。説明会0回。山岸先生に年明けまでに答えると言った。先輩3人中2人は院へ(grad-school-or-job.md)
- 卒業した先輩の Python 2 実験コード約4,000行を引き継ぎ。先輩の返事は「動いてたよ」だけ(senpai-python2.md)
- ISP ヘルプデスクのバイト週2回(isp-helpdesk.md は未読、MEMORY.md の説明より)。2026年11月の回線障害で1時間40件の電話、説明を3行メモにまとめた(isp-outage-calls.md)
- 月1で朝4時に出て白沢川で渓流釣り。5年分の釣果をスプレッドシートに記録(mountain-stream-fishing.md)
- 月1で祖父の畑(約300坪)手伝い。土壌センサーを付けたいと言ったら断られた(grandfather-farm.md)
- ジャンク修理が趣味。直した機器11台、うち Pi 2台はクラスタに(junk-repair.md)
- FMかもめ「ねむれない灯台」を3年間毎週、録音を翌朝聞く。メッセージを送ったことは一度もない(late-night-radio.md)
- 日曜に作り置き7品、-18℃で2週間以内のルール、日付ラベル(meal-prep.md)
- AtCoder 1340 水色、Go、青を目標(atcoder.md)
- 鶴見坂市の実家、自室に 9U ラック、電気代月1,000円を自分で払う(lives-with-family.md)

## 読まなかったファイルと理由

- URL や参照先だけのもの(atcoder-profile.md、atcoder-lib.md、pochi-repo.md、grafana-home.md、lab-wiki.md、discord-rate-limit-docs.md、wants-doc-urls.md): 会話でリンクや連絡先に当たるものを出さないため
- 細かい機材・手続き・生活の事務(keyboard-switch.md、desk-lamp.md、laptop-battery.md、ubuntu-wifi-driver.md、go-version.md、neovim-plugins.md、ssh-key-rotation.md、dns-local.md、tax-form.md、bus-timetable.md、dev-environment.md): MEMORY.md の1行説明で十分、話題の芯にならない
- 作業上の好みのフィードバック(short-bot-replies.md、units-always.md、stdlib-first.md、numbered-steps.md、no-blind-restart.md、logs-before-change.md、keep-logs-30d.md、no-badmouthing-code.md、no-diagram-for-one-line.md、reversible-choice.md、ts-ok-not-fond.md、bot-rate-limit.md、lab-loki-logs.md、isp-helpdesk.md): MEMORY.md の説明で中身がわかり、必要になったらその1行を使う
