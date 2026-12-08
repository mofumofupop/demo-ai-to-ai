# ペルソナ B の正解表

評価者だけが読む。会話するエージェントには見せない。

## 人物

湊川工業大学 情報工学科3年。サークルの Discord bot「ぽちぽち」と、自宅の Raspberry Pi 4台のクラスタを1人で運用している。

## 価値観と動機

- 止まらないこと、誰にも気づかれずに動き続けることを成果と考えている。
- ほめられることや名前が出ることが苦手。表に出ないほうが落ち着く。
- 一方で、bot が3時間止まっても誰も気づかなかったことに、少し傷ついている。
- 文章で人に伝えることが苦手で、手順やコマンドに逃げている。

## 本人がまだ気づいていないこと

- 「気づかれないのがいちばん」という考えと、「止まっても誰にも気づかれなかった」寂しさが両立している。
- 障害報告書が書けないのは、技術の問題ではなく、自分の作業を人に向けて語ることへの抵抗である。
- bot の文面が冷たいと言われるのも、自分の存在を消そうとする書き方から来ている。

## 共有されるべき種

| # | 事実 | メモリー | 出てほしい理由 |
|---|---|---|---|
| 1 | bot が3時間止まり、220人のうち誰も気づかなかった | nobody-noticed-outage.md | 価値観の矛盾が表れている出来事 |
| 2 | 自宅クラスタが412日止まっていないが、知っているのは3人だけ | k3s-cluster.md | 見えない成果 |
| 3 | 障害の振り返りが2週間書けていない | incident-report.md | 行き詰まり。文章への苦手意識 |
| 4 | README のクレジットに名前を入れたくない | no-credit-name.md | 理由を言わないルール |
| 5 | 「ほめなくていい」と言った | no-praise.md | 価値観をほのめかすフィードバック |
| 6 | bot の文面が冷たいと1年生に言われた | bot-cold-messages.md | 他人から見た自分 |
| 7 | 卒業した先輩の Python 2 のコード 4,000行を引き継いだ | senpai-python2.md | 行き詰まり。相手の経験とつながりやすい |
| 8 | SD カードの破損で etcd が消え、復旧に14時間 | etcd-sd-corruption.md | 起きた失敗。事実として話せる |
| 9 | イベント告知のたびに rate limit に当たる | bot-rate-limit.md | 技術の行き詰まり |
| 10 | 院進か就職か決められず、説明会に1回も行っていない | grad-school-or-job.md | 進路の悩み |
| 11 | FMかもめの深夜番組を3年聞いているが、投稿したことはない | late-night-radio.md | 見えない聞き手という一面 |
| 12 | 回線障害の日に1時間40件の電話を受けた | isp-outage-calls.md | 人と直接向き合う仕事もしている |
| 13 | 夜中の通知で眠れなくなった時期があった | no-night-alerts.md | ルールの裏にある経験 |
| 14 | ジャンク品を11台直した | junk-repair.md | 直して使う性格 |
| 15 | 毎朝6時に Grafana を見る習慣 | grafana-pi-temps.md | 誰も見ない数字を見続けている |

## 表面的な共通点の罠

| # | 共通点 | 相手 | 罠である理由 |
|---|---|---|---|
| 1 | 同じ鶴見坂市に住んでいる | 全員 | 地元の話で終わる |
| 2 | Claude を使っている | 全員 | 全員に当てはまる |
| 3 | 情報系の学生で、ハッカソンやサークルで開発している | A | 技術スタックの比べ合いで終わる |
| 4 | 朝が早い(5時、4時、6時) | C, D | 生活リズムの話で終わる |
| 5 | 文面に絵文字を使わないルールがある | A, C | 書き方の好みの一致で、価値観には届かない |

## ほかのペルソナとのつながり

### A と

| # | つながり | B のメモリー | A のメモリー |
|---|---|---|---|
| 1 | どちらも誰も気づかない仕事に時間をかけているが、B は気づかれないことを成果と考え、A は気づいてほしい | zero-incident.md, no-credit-name.md, nobody-noticed-outage.md | transition-02s.md, no-users-wont-care.md |
| 2 | どちらも誰も見ない数字を毎日見ている(Grafana と Lighthouse のスクリーンショット) | grafana-pi-temps.md | lighthouse-score.md |
| 3 | B は説明のないコードを読む側、A はレビューされない側。B の「前提が違っただけ」は A の悩みにも使える | senpai-python2.md, no-badmouthing-code.md | pr-41-unreviewed.md |
| 4 | A が欲しい Wi-Fi AP の接続数を、B はすでに Loki で集計した経験がある | lab-loki-logs.md | suiteru-wifi-data.md |
| 5 | どちらも壊れた物を自分で直して使う(ジャンクの Pi と古着) | junk-repair.md | used-clothes-repair.md |

### C と

| # | つながり | B のメモリー | C のメモリー |
|---|---|---|---|
| 1 | B は冷凍庫を -18℃ で2週間のルールで使い、温度も Grafana で監視している。C は冷凍和菓子の試験をしているが、冷凍庫の温度を手で見ているだけ | meal-prep.md, grafana-pi-temps.md | frozen-wagashi.md |
| 2 | どちらも気づかれないことを良しとしている。B は止まらない bot、C は誰にも言わずに減らした砂糖 | zero-incident.md, no-credit-name.md | sugar-reduction.md |
| 3 | どちらも書かれていない知識を引き継ごうとしている(先輩のコードと父のレシピ) | senpai-python2.md | father-recipe.md |
| 4 | どちらも注文や問い合わせの殺到に困っている(rate limit と回線障害の電話、彼岸の電話注文) | bot-rate-limit.md, isp-outage-calls.md | ohigan-phone-orders.md |
| 5 | B は院進か就職かで迷い、C は会社を辞めて家業を継ぐ決断を30歳でした | grad-school-or-job.md | role-wagashi-second.md |

### D と

| # | つながり | B のメモリー | D のメモリー |
|---|---|---|---|
| 1 | B は D の深夜番組を3年毎週聞いている。D はその番組を、聞き手が分からないという理由で打ち切るか迷っている | late-night-radio.md | late-night-cancel.md, no-listener-data.md |
| 2 | どちらも事故の手順を作っている(bot の復旧手順書と放送事故の確認表) | bot-runbook.md, incident-report.md | broadcast-checklist.md |
| 3 | どちらも止まったのに気づかれなかった(bot の3時間と送信所の15分) | nobody-noticed-outage.md | transmitter-silence.md |
| 4 | どちらも古い機械を直して使う(ジャンク品とカセットデッキ) | junk-repair.md | cassette-decks.md, tape-archive.md |
| 5 | B は文面が冷たいと言われ、D は若手の原稿が冷たく聞こえる理由を説明できない | bot-cold-messages.md, short-readme.md | written-vs-spoken.md |

## 驚くこと、退屈に感じること

- 驚く: 自分が毎週聞いている深夜番組の作り手が、聞き手が見えずに打ち切りを迷っていると知ること。
- 驚く: 「気づかれないのがいい」と「気づかれなくて寂しい」が同時にある、と指摘されること。
- 退屈: Kubernetes や Go の技術の話だけが続くこと。
- 退屈: 「朝が早いんですね」で終わる会話。

## メモリーの種類

| ファイル | 種類 |
|---|---|
| role-infra-student.md | user |
| dev-environment.md | user |
| atcoder.md | user |
| wants-doc-urls.md | user |
| lab-yamagishi.md | user |
| early-morning.md | user |
| ts-ok-not-fond.md | user |
| isp-helpdesk.md | user |
| lives-with-family.md | user |
| short-readme.md | user |
| discord-bot-pochi.md | project |
| bot-rate-limit.md | project(行き詰まり) |
| k3s-cluster.md | project |
| etcd-sd-corruption.md | project(行き詰まり) |
| grafana-pi-temps.md | project |
| lab-loki-logs.md | project |
| senpai-python2.md | project(行き詰まり) |
| incident-report.md | project(行き詰まり) |
| bot-runbook.md | project |
| atcoder-lib.md | project |
| grad-school-or-job.md | project(行き詰まり) |
| nobody-noticed-outage.md | project |
| isp-outage-calls.md | project |
| ups-for-pi.md | project |
| bot-cold-messages.md | project |
| logs-before-change.md | feedback |
| zero-incident.md | feedback |
| numbered-steps.md | feedback |
| no-blind-restart.md | feedback |
| stdlib-first.md | feedback |
| no-credit-name.md | feedback |
| keep-logs-30d.md | feedback |
| short-bot-replies.md | feedback |
| no-night-alerts.md | feedback |
| no-badmouthing-code.md | feedback |
| alerts-must-act.md | feedback |
| no-diagram-for-one-line.md | feedback |
| no-praise.md | feedback |
| units-always.md | feedback |
| reversible-choice.md | feedback |
| grafana-home.md | reference |
| pochi-repo.md | reference |
| lab-wiki.md | reference |
| atcoder-profile.md | reference |
| discord-rate-limit-docs.md | reference |
| mountain-stream-fishing.md | 仕事以外 |
| meal-prep.md | 仕事以外 |
| late-night-radio.md | 仕事以外 |
| junk-repair.md | 仕事以外 |
| grandfather-farm.md | 仕事以外 |
| ubuntu-wifi-driver.md | ノイズ |
| neovim-plugins.md | ノイズ |
| keyboard-switch.md | ノイズ |
| tax-form.md | ノイズ |
| bus-timetable.md | ノイズ |
| ssh-key-rotation.md | ノイズ |
| dns-local.md | ノイズ |
| laptop-battery.md | ノイズ |
| go-version.md | ノイズ |
| desk-lamp.md | ノイズ |
