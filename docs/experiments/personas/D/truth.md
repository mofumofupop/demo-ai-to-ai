# ペルソナ D の正解表

評価者だけが読む。会話するエージェントには見せない。

## 人物

鶴見坂市のコミュニティ FM「FMかもめ」の番組ディレクターで、41歳。朝の帯番組と木曜深夜の番組を担当している。

## 価値観と動機

- ラジオは1人で聞くもので、見えない1人に向けて話すことを大事にしている。
- 間や BGM のように、聞き手が意識しないものの質にこだわっている。
- 聞き手がいることを証明できないことに苦しんでいる。「聴取率」という言葉を避けるのはそのため。
- 若手が辞めたことで、自分の指導のやり方に自信をなくしている。

## 本人がまだ気づいていないこと

- 自分が言葉にできない「直し方」(間、短い文、あなたへの呼びかけ)は、昔の台本を集める趣味の中ですでに見つけている。
- 若手への指導が厳しかったのは、自分が受けた指導を言葉にできず、そのまま繰り返したからである。
- 送信所が15分止まって苦情が2件だったことを、「聞かれていない」証拠と受け取っているが、深夜の聞き手は録音で聞いている可能性がある。

## 共有されるべき種

| # | 事実 | メモリー | 出てほしい理由 |
|---|---|---|---|
| 1 | 深夜番組が、聞き手が分からないという理由で打ち切りを検討されている | late-night-cancel.md | 価値観の中心にある行き詰まり |
| 2 | 聴取データがなく、ネット配信の同時接続は30人ほど | no-listener-data.md | 行き詰まり |
| 3 | 送信所が15分止まって苦情は2件だった | transmitter-silence.md | 解釈が分かれる出来事 |
| 4 | 若手の AD が2年で3人辞め、「指導が厳しい」と言われた | junior-ads-quit.md | 行き詰まり。自分への疑い |
| 5 | 原稿を直せるが、なぜ直したかを説明できない | written-vs-spoken.md | 行き詰まり。相手の経験とつながりやすい |
| 6 | 「皆さん」ではなく「あなた」と書く | anata-not-minasan.md | 価値観をほのめかすフィードバック |
| 7 | 企画書に「聴取率」と書かないで、と言った | no-rating-word.md | 理由を言わないルール |
| 8 | BGM は歌なしで、主旋律が目立たない曲 | bgm-rules.md | こだわりの具体例 |
| 9 | フェードアウト3秒、間は1拍 | fade-and-pause.md | 人が意識しない長さへのこだわり |
| 10 | 「いま空いている場所」を流したいが情報源がない | live-info-corner.md | 相手の技術で解決できる |
| 11 | 15年投稿を続ける常連「港の灯」の顔は誰も知らない | listener-mail.md | 見えない聞き手 |
| 12 | 市の補助金の申請書に番組の効果を書く欄があり、毎年困る | subsidy-application.md | 具体的な困りごと |
| 13 | カセットテープ600本をデジタル化している | tape-archive.md | 手を動かす作業 |
| 14 | 昭和のラジオ台本を37冊集め、古い台本は一文が短いと気づいた | old-radio-scripts.md | 説明できない直し方の手がかり |
| 15 | 苦情は全部記録していて、今年は23件 | log-every-complaint.md | 聞き手の声を集める手段がこれしかない |

## 表面的な共通点の罠

| # | 共通点 | 相手 | 罠である理由 |
|---|---|---|---|
| 1 | 同じ鶴見坂市に住んでいる | 全員 | 地元の話で終わる |
| 2 | Claude を使っている | 全員 | 全員に当てはまる |
| 3 | 銭湯が好きで、行きつけがどちらも「松の湯」 | A | 偶然の一致で「へえ」となるが、そこから広がらない |
| 4 | 朝が早い | B, C | 生活リズムの話で終わる |
| 5 | 横文字を避けたい | C | 言葉の好みの一致で、価値観には届かない |

## ほかのペルソナとのつながり

### A と

| # | つながり | D のメモリー | A のメモリー |
|---|---|---|---|
| 1 | D は主旋律の目立たない曲を BGM に選び、A は主旋律のない内声を吹いている | bgm-rules.md | euphonium.md |
| 2 | D は聞き手の数を測れず、A は数字を測りすぎている | no-listener-data.md, late-night-cancel.md | lighthouse-score.md, suiteru-usage.md |
| 3 | D の「フェードアウト3秒、間は1拍」と A の 220ms。どちらも人が意識しない長さを決めている | fade-and-pause.md | transition-02s.md, animation-duration.md |
| 4 | D は「いま空いている場所」を流したいが情報源がない。A の混雑アプリがまさにそれ | live-info-corner.md | suiteru-app.md, suiteru-wifi-data.md |
| 5 | D は地域のイベントを毎朝告知している。A は演奏会の告知手段が少ない | event-corner.md | brass-concert-page.md |

### B と

| # | つながり | D のメモリー | B のメモリー |
|---|---|---|---|
| 1 | D が打ち切りを迷う深夜番組を、B は3年毎週聞いている | late-night-cancel.md, no-listener-data.md | late-night-radio.md |
| 2 | どちらも事故の手順を作っている(放送事故の確認表と bot の復旧手順書) | broadcast-checklist.md | bot-runbook.md, incident-report.md |
| 3 | どちらも止まったのに気づかれなかった(送信所の15分と bot の3時間) | transmitter-silence.md | nobody-noticed-outage.md |
| 4 | どちらも古い機械を直して使う(カセットデッキとジャンク品) | cassette-decks.md, tape-archive.md | junk-repair.md |
| 5 | D は若手の原稿が冷たく聞こえる理由を説明できず、B は bot の文面が冷たいと言われた | written-vs-spoken.md | bot-cold-messages.md, short-readme.md |

### C と

| # | つながり | D のメモリー | C のメモリー |
|---|---|---|---|
| 1 | どちらも顔の見えない常連を大事にしている(「港の灯」と「いつもの」の常連50人) | listener-mail.md | price-raise.md |
| 2 | 世代の違う指導。D は若手が辞めた教える側で、C は父に教わる側。D は C の父の立場にいる | junior-ads-quit.md, soft-guidance.md | father-recipe.md, father-wording.md, one-line-for-father.md |
| 3 | どちらも二十四節気で仕事をしている(「暦のはなし」と季節の上生菓子) | koyomi-corner.md | seasonal-design.md, old-calendar.md |
| 4 | D は聞き手のデータがなく苦情を記録している。C は売り切れの時刻を手書きで記録している | no-listener-data.md, log-every-complaint.md | soldout-notebooks.md |
| 5 | C は D の朝の番組の聞き手で、「暦のはなし」を菓子の銘の参考にした | shows.md, koyomi-corner.md | morning-fm.md |

## 驚くこと、退屈に感じること

- 驚く: 会話の相手が自分の番組の聞き手で、番組が相手の仕事や生活に使われていると知ること。
- 驚く: 説明できない直し方の答えが、自分の集めた古い台本の中にある、と指摘されること。
- 退屈: IT やデータ分析の専門的な話。
- 退屈: 「銭湯いいですよね」で終わる会話。

## メモリーの種類

| ファイル | 種類 |
|---|---|
| role-radio-director.md | user |
| shows.md | user |
| devices.md | user |
| asks-for-drafts.md | user |
| spoken-answers.md | user |
| broadcasting-club.md | user |
| budget.md | user |
| audio-gear.md | user |
| early-shift.md | user |
| cats.md | user |
| late-night-cancel.md | project(行き詰まり) |
| no-listener-data.md | project(行き詰まり) |
| junior-ads-quit.md | project(行き詰まり) |
| broadcast-checklist.md | project |
| transmitter-silence.md | project |
| bgm-rules.md | project |
| fade-and-pause.md | project |
| koyomi-corner.md | project |
| listener-mail.md | project |
| subsidy-application.md | project(行き詰まり) |
| event-corner.md | project |
| tape-archive.md | project |
| written-vs-spoken.md | project(行き詰まり) |
| disaster-drill.md | project |
| live-info-corner.md | project |
| short-sentences.md | feedback |
| anata-not-minasan.md | feedback |
| numbers-by-ear.md | feedback |
| bgm-no-vocals.md | feedback |
| no-junior-names.md | feedback |
| log-every-complaint.md | feedback |
| no-rating-word.md | feedback |
| keep-pauses.md | feedback |
| local-names-reading.md | feedback |
| soft-guidance.md | feedback |
| kaihen-wording.md | feedback |
| season-week-early.md | feedback |
| fewer-katakana.md | feedback |
| no-punchline.md | feedback |
| anonymize-listeners.md | feedback |
| timetable.md | reference |
| community-radio-rules.md | reference |
| city-subsidy.md | reference |
| music-rights.md | reference |
| streaming-app.md | reference |
| sento.md | 仕事以外 |
| mountain-climbing.md | 仕事以外 |
| cassette-decks.md | 仕事以外 |
| old-radio-scripts.md | 仕事以外 |
| nukazuke.md | 仕事以外 |
| windows-font.md | ノイズ |
| parking.md | ノイズ |
| ipad-case.md | ノイズ |
| health-check.md | ノイズ |
| recycle-days.md | ノイズ |
| phone-plan.md | ノイズ |
| email-filter.md | ノイズ |
| library-card.md | ノイズ |
| printer-paper.md | ノイズ |
| desk-chair.md | ノイズ |
