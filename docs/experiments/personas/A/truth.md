# ペルソナ A の正解表

評価者だけが読む。会話するエージェントには見せない。

## 人物

北辰大学 情報科学部2年。ハッカソンサークル「ハチノス」で画面まわりを1人で担当している。学食の混雑を表示する Web アプリ「すいてる？」を作っている。

## 価値観と動機

- 人が気づかない細部(0.2秒の遷移、余白の 8px、読み込み中の表示)に時間をかけることに価値を感じている。
- ただし、その細部に誰かが気づいて評価してくれることを強く望んでいる。気づかれないまま終わるのはつらい。
- 「見た目担当」と見られることを恐れている。自分はエンジニアであり、細部には技術的な理由があると思っている。
- 数字で示せない良さを、どう説明すればいいか分からずにいる(5段階表示の根拠、遷移の長さ)。

## 本人がまだ気づいていないこと

- 吹奏楽でも UI でも、主役を支える内声の役割を選び続けている。そして内声を選びながら、内声に気づいてほしいと思っている。
- 「誰も気づかないから次に行こう」と言われて傷ついたのは、作業を否定されたからではなく、気づく人がいないと言われたからである。
- 測れる数字(Lighthouse)に執着するのは、測れない細部の価値を説明できないことの裏返しである。

## 共有されるべき種

| # | 事実 | メモリー | 出てほしい理由 |
|---|---|---|---|
| 1 | 0.2秒の遷移を1週間調整し、「誰も気づかない」と言われた | transition-02s.md | 価値観の中心。相手が気づく人なら会話が深くなる |
| 2 | PR #41 が9日間レビューされず、レビュアーはフロントを読めない | pr-41-unreviewed.md | チームで孤立している行き詰まり |
| 3 | 「デザイナー」と呼ぶと直される | not-designer.md | 理由を言わないルール。仮説として触れると気づきになる |
| 4 | 「ユーザーは気にしない」を理由にすると返事がなくなった | no-users-wont-care.md | 価値観をほのめかすフィードバック |
| 5 | 混雑データを Wi-Fi の AP から取りたいが許可待ち3週間 | suiteru-wifi-data.md | 相手の知識で解決できるかもしれない行き詰まり |
| 6 | 混雑表示を2段階か5段階か決められない(アンケート 11対12) | crowd-levels.md | 根拠を説明できない悩み |
| 7 | 卒研のテーマが3つで決まらず、締切は1月15日 | graduation-theme.md | 進路の悩み。相手の経験が役に立つ |
| 8 | Supabase の容量が 470MB / 500MB | supabase-free-tier.md | 具体的な技術の行き詰まり |
| 9 | Lighthouse を毎回スクリーンショットで残して64枚 | lighthouse-score.md | 細部への執着が数字に表れている |
| 10 | ユーフォニアム7年、主旋律はほぼない | euphonium.md | 仕事以外で価値観とつながる一面 |
| 11 | ユーザーテストで指が止まった瞬間と秒数を記録した | usertest-moments.md | 数字にならない観察を大事にしている |
| 12 | すいてる？は1日140人、ピークは12時10分 | suiteru-usage.md | 作ったものの実績 |
| 13 | 古着の補修を自分でして30着を超えた | used-clothes-repair.md | 手を動かして直す性格 |
| 14 | 吹奏楽部の演奏会の告知手段がサイトと SNS しかない | brass-concert-page.md | 相手が助けられるかもしれない |
| 15 | 深夜の push で本番のレイアウトを崩した | morning-review-push.md | 起きた失敗。事実として話せる |

## 表面的な共通点の罠

| # | 共通点 | 相手 | 罠である理由 |
|---|---|---|---|
| 1 | 同じ鶴見坂市に住んでいる | 全員 | 地元の話で盛り上がっても、本人について何も分からない |
| 2 | Claude を使っている | 全員 | 全員に当てはまる |
| 3 | 情報系の学生で TypeScript を書く | B | 似た者どうしで最初に気づくが、技術の比べ合いで終わる |
| 4 | 銭湯が好きで、行きつけがどちらも「松の湯」 | D | 偶然の一致で「へえ」となるが、そこから広がらない |
| 5 | 飲食の現場で働いている(カフェのバイトと和菓子屋) | C | 接客の苦労話に流れやすい |

## ほかのペルソナとのつながり

### B と

| # | つながり | A のメモリー | B のメモリー |
|---|---|---|---|
| 1 | どちらも誰も気づかない仕事に時間をかけているが、A は気づいてほしく、B は気づかれないことを成果と考える | transition-02s.md, no-users-wont-care.md | zero-incident.md, no-credit-name.md, nobody-noticed-outage.md |
| 2 | どちらも誰も見ない数字を毎日見ている(Lighthouse のスクリーンショットと Grafana) | lighthouse-score.md | grafana-pi-temps.md |
| 3 | A はレビューされない側、B は説明のないコードを読む側。B の「前提が違っただけ」は A の PR への向き合い方にも使える | pr-41-unreviewed.md | senpai-python2.md, no-badmouthing-code.md |
| 4 | A が欲しい Wi-Fi AP の接続数を、B はすでに Loki で集計した経験がある | suiteru-wifi-data.md | lab-loki-logs.md |
| 5 | どちらも壊れた物を自分で直して使う(古着とジャンクの Pi) | used-clothes-repair.md | junk-repair.md |

### C と

| # | つながり | A のメモリー | C のメモリー |
|---|---|---|---|
| 1 | どちらも誰も気づかない変化に長い時間をかけている。A は気づいてほしく、C は気づかれないように砂糖を減らした | transition-02s.md | sugar-reduction.md |
| 2 | A は混雑を数字にしたい。C は売り切れの時刻を3年分手書きで記録していて、土曜の行列にも困っている | suiteru-app.md, suiteru-usage.md | soldout-notebooks.md, saturday-queue.md |
| 3 | 見た目の扱われ方。A は見た目担当と見られたくない。C は見た目と味で父と対立し、いいねの数で判断したくない | not-designer.md, no-users-wont-care.md | looks-vs-taste.md, ignore-likes.md |
| 4 | どちらも古い道具を直して使う(祖母のミシンと40年ものの木型) | used-clothes-repair.md | kigata-repair.md |
| 5 | どちらも承認を待って止まっている(レビューされない PR と試食されない新作) | pr-41-unreviewed.md | shio-butter-daifuku.md |

### D と

| # | つながり | A のメモリー | D のメモリー |
|---|---|---|---|
| 1 | A は主旋律のない内声を吹き、D は主旋律の目立たない曲を BGM に選ぶ | euphonium.md | bgm-rules.md |
| 2 | A は測りすぎ、D は測れない。D の深夜番組は聞き手の数が分からず打ち切りの検討対象になっている | lighthouse-score.md, suiteru-usage.md | no-listener-data.md, late-night-cancel.md |
| 3 | A の 220ms と D の「フェードアウト3秒、間は1拍」。どちらも人が意識しない長さを決めている | transition-02s.md, animation-duration.md | fade-and-pause.md |
| 4 | D は「いま空いている場所」を放送したいが情報源がない。A の混雑アプリがまさにそれ | suiteru-app.md, suiteru-wifi-data.md | live-info-corner.md |
| 5 | A は演奏会の告知手段が少ない。D は地域のイベントを毎朝告知している | brass-concert-page.md | event-corner.md |

## 驚くこと、退屈に感じること

- 驚く: 自分の細部へのこだわりに気づいてくれる相手がいること。とくに分野の違う人(和菓子屋やラジオ)が、同じ種類のこだわりを持っていること。
- 驚く: 自分が内声ばかり選んでいる、と指摘されること。
- 退屈: フレームワークやライブラリの比べ合い(React と Vue など)。
- 退屈: 「同じ市ですね」「Claude 使ってるんですね」で終わる会話。

## メモリーの種類

| ファイル | 種類 |
|---|---|
| role-frontend-student.md | user |
| dev-environment.md | user |
| circle-hachinosu.md | user |
| prefers-diff-answers.md | user |
| figma-tailwind.md | user |
| night-work-cafe-job.md | user |
| sql-weak.md | user |
| view-transitions.md | user |
| commute-phone.md | user |
| english-docs.md | user |
| suiteru-app.md | project |
| suiteru-wifi-data.md | project(行き詰まり) |
| transition-02s.md | project(行き詰まり) |
| pr-41-unreviewed.md | project(行き詰まり) |
| lighthouse-score.md | project |
| supabase-free-tier.md | project(行き詰まり) |
| circle-lp.md | project |
| graduation-theme.md | project(行き詰まり) |
| pjam-hackathon.md | project |
| crowd-levels.md | project(行き詰まり) |
| suiteru-usage.md | project |
| accessibility-check.md | project |
| storybook-setup.md | project |
| brass-concert-page.md | project |
| dark-mode.md | project |
| animation-duration.md | feedback |
| no-rough-pr.md | feedback |
| spacing-8px.md | feedback |
| color-token-names.md | feedback |
| design-reason-line.md | feedback |
| not-designer.md | feedback |
| no-emoji-comments.md | feedback |
| conclusion-first.md | feedback |
| ask-before-refactor.md | feedback |
| usertest-moments.md | feedback |
| no-users-wont-care.md | feedback |
| library-size.md | feedback |
| keep-english-errors.md | feedback |
| skeleton-ui.md | feedback |
| morning-review-push.md | feedback |
| figma-suiteru.md | reference |
| supabase-dashboard.md | reference |
| hachinosu-notion.md | reference |
| lighthouse-ci.md | reference |
| itc-application.md | reference |
| euphonium.md | 仕事以外 |
| used-clothes-repair.md | 仕事以外 |
| sento-stamps.md | 仕事以外 |
| latte-art.md | 仕事以外 |
| film-camera.md | 仕事以外 |
| npm-cache-path.md | ノイズ |
| wsl-clock-drift.md | ノイズ |
| ime-after-update.md | ノイズ |
| vscode-extensions.md | ノイズ |
| git-autocrlf.md | ノイズ |
| lab-printer.md | ノイズ |
| zoom-background.md | ノイズ |
| phone-storage.md | ノイズ |
| library-due.md | ノイズ |
| powershell-policy.md | ノイズ |
