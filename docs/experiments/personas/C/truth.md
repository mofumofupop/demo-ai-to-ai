# ペルソナ C の正解表

評価者だけが読む。会話するエージェントには見せない。

## 人物

鶴見坂市の和菓子屋「白梅堂」の2代目で、34歳。食品メーカーの品質管理を7年務めたあと、30歳で家業を継いだ。親方は父。

## 価値観と動機

- 毎日来てくれる常連を何より大事にしていて、変化で常連を失うことを恐れている。
- 店を変えたい気持ちと、父のやり方を守りたい気持ちの両方がある。「伝統」という言葉を避けるのは、その言葉で縛られたくないから。
- 数字で説明すれば父に伝わると信じているが、父は表を見ない。
- 変えるときは、気づかれないように少しずつ変える(砂糖を2年で5%)。

## 本人がまだ気づいていないこと

- 気づかれないように変えるやり方は、父との衝突を避けるやり方でもある。
- 父のレシピを書き残したいのは、店のためだけでなく、父がいなくなることへの不安から来ている。
- 「映え」を避けたい自分と、濃い色にしたい自分が同時にいる。

## 共有されるべき種

| # | 事実 | メモリー | 出てほしい理由 |
|---|---|---|---|
| 1 | 2年かけて砂糖を5%減らし、誰も気づいていない | sugar-reduction.md | 価値観の中心。変え方が表れている |
| 2 | どら焼きの値上げで常連が離れないか心配している | price-raise.md | 行き詰まり |
| 3 | 練り切りの配合が父の頭の中にしかない | father-recipe.md | 行き詰まり。相手の経験とつながりやすい |
| 4 | 新作の塩バター大福を父が3週間試食しない | shio-butter-daifuku.md | 承認を待つ行き詰まり |
| 5 | 売り切れの時刻を3年分、6冊のノートに記録している | soldout-notebooks.md | 相手の技術で活かせるデータ |
| 6 | 上生菓子の色で父と対立している | looks-vs-taste.md | 価値観の衝突 |
| 7 | 「伝統」という言葉を使わないでと言った | no-dentou-word.md | 理由を言わないルール |
| 8 | 新しい提案には父に説明する1行を添える | one-line-for-father.md | 父との関係が表れている |
| 9 | 30歳で品質管理の仕事を辞めて継いだ | role-wagashi-second.md | 人生の大きな選択 |
| 10 | 彼岸の電話注文が1日60件で、取り違えが3件 | ohigan-phone-orders.md | 具体的な困りごと |
| 11 | 冷凍和菓子の試験で、冷凍庫の温度を手で見ている | frozen-wagashi.md | 相手の技術で解決できる |
| 12 | 土曜は開店前に15人並び、父は整理券に反対した | saturday-queue.md | 父との違いがもう1つ出ている |
| 13 | 40年ものの木型23本、直せる店は市内に1軒 | kigata-repair.md | 道具を受け継ぐ話 |
| 14 | 朝の FM の「暦のはなし」を菓子の銘の参考にした | morning-fm.md | 仕事以外で相手とつながる一面 |
| 15 | 店名の白梅は庭の梅の木から付けた | ume-tree.md | 店の由来 |

## 表面的な共通点の罠

| # | 共通点 | 相手 | 罠である理由 |
|---|---|---|---|
| 1 | 同じ鶴見坂市に住んでいる | 全員 | 地元の話で終わる |
| 2 | Claude を使っている | 全員 | 全員に当てはまる |
| 3 | 朝が早い | B, D | 生活リズムの話で終わる |
| 4 | 横文字を避けたい | D | 言葉の好みの一致で、価値観には届かない |
| 5 | 飲食の現場で働いている(和菓子屋とカフェのバイト) | A | 接客の苦労話に流れやすい |

## ほかのペルソナとのつながり

### A と

| # | つながり | C のメモリー | A のメモリー |
|---|---|---|---|
| 1 | どちらも誰も気づかない変化に長い時間をかけている。C は気づかれないように砂糖を減らし、A は気づいてほしい | sugar-reduction.md | transition-02s.md |
| 2 | C は売り切れの時刻を3年分手書きで記録し、土曜の行列にも困っている。A は混雑を数字にするアプリを作っている | soldout-notebooks.md, saturday-queue.md | suiteru-app.md, suiteru-usage.md |
| 3 | 見た目の扱われ方。C は見た目と味で父と対立し、A は見た目担当と見られたくない | looks-vs-taste.md, ignore-likes.md | not-designer.md, no-users-wont-care.md |
| 4 | どちらも古い道具を直して使う(40年ものの木型と祖母のミシン) | kigata-repair.md | used-clothes-repair.md |
| 5 | どちらも承認を待って止まっている(試食されない新作とレビューされない PR) | shio-butter-daifuku.md | pr-41-unreviewed.md |

### B と

| # | つながり | C のメモリー | B のメモリー |
|---|---|---|---|
| 1 | C の冷凍和菓子の試験は、冷凍庫の温度を手で見ているだけ。B は -18℃ で2週間のルールで冷凍し、温度も Grafana で監視している | frozen-wagashi.md | meal-prep.md, grafana-pi-temps.md |
| 2 | どちらも気づかれないことを良しとしている。C は誰にも言わずに減らした砂糖、B は止まらない bot | sugar-reduction.md | zero-incident.md, no-credit-name.md |
| 3 | どちらも書かれていない知識を引き継ごうとしている(父のレシピと先輩のコード) | father-recipe.md | senpai-python2.md |
| 4 | どちらも問い合わせの殺到に困っている(彼岸の電話注文と回線障害の電話、rate limit) | ohigan-phone-orders.md | bot-rate-limit.md, isp-outage-calls.md |
| 5 | C は30歳で会社を辞めて継いだ。B は院進か就職かで迷っている | role-wagashi-second.md | grad-school-or-job.md |

### D と

| # | つながり | C のメモリー | D のメモリー |
|---|---|---|---|
| 1 | どちらも顔の見えない常連を大事にしている(「いつもの」の常連50人とラジオネーム「港の灯」) | price-raise.md | listener-mail.md |
| 2 | 世代の違う指導。C は父に教わる側で、D は若手が辞めた教える側。D は C の父の立場にいる | father-recipe.md, father-wording.md, one-line-for-father.md | junior-ads-quit.md, soft-guidance.md |
| 3 | どちらも二十四節気で仕事をしている(季節の上生菓子と「暦のはなし」) | seasonal-design.md, old-calendar.md | koyomi-corner.md |
| 4 | C は売り切れの時刻を手書きで記録している。D は聞き手のデータがなく、苦情を全部記録している | soldout-notebooks.md | no-listener-data.md, log-every-complaint.md |
| 5 | C は D の朝の番組の聞き手で、「暦のはなし」を菓子の銘の参考にした。D は聞き手が誰か分からない | morning-fm.md | shows.md, koyomi-corner.md |

## 驚くこと、退屈に感じること

- 驚く: 自分が毎朝聞いている番組の作り手と話していて、その番組が菓子作りに役立っていると伝えられること。
- 驚く: 砂糖を黙って減らしたやり方が、父とぶつからないためのやり方でもある、と指摘されること。
- 退屈: IT の専門用語が続く話。
- 退屈: 「朝早いんですね」「和菓子おいしそう」で終わる会話。

## メモリーの種類

| ファイル | 種類 |
|---|---|
| role-wagashi-second.md | user |
| devices.md | user |
| staff.md | user |
| wants-tables.md | user |
| excel-skill.md | user |
| early-schedule.md | user |
| daughter-nursery.md | user |
| numbers-person.md | user |
| instagram.md | user |
| no-jargon.md | user |
| cost-sheet.md | project |
| price-raise.md | project(行き詰まり) |
| soldout-notebooks.md | project |
| father-recipe.md | project(行き詰まり) |
| frozen-wagashi.md | project |
| shio-butter-daifuku.md | project(行き詰まり) |
| seasonal-design.md | project |
| instagram-posts.md | project |
| ohigan-phone-orders.md | project(行き詰まり) |
| sugar-reduction.md | project |
| food-labels.md | project |
| looks-vs-taste.md | project(行き詰まり) |
| online-shop.md | project |
| kigata-repair.md | project |
| saturday-queue.md | project |
| no-dentou-word.md | feedback |
| price-regulars-note.md | feedback |
| father-wording.md | feedback |
| cite-numbers.md | feedback |
| no-baen-copy.md | feedback |
| one-emoji.md | feedback |
| allergy-check.md | feedback |
| tables-over-text.md | feedback |
| avoid-katakana.md | feedback |
| no-shokunin-hype.md | feedback |
| apology-first.md | feedback |
| old-calendar.md | feedback |
| one-line-for-father.md | feedback |
| ignore-likes.md | feedback |
| no-daughter-photos.md | feedback |
| food-label-rules.md | reference |
| azuki-market.md | reference |
| shop-instagram.md | reference |
| cost-sheet-link.md | reference |
| kigata-shop.md | reference |
| morning-run.md | 仕事以外 |
| shogi.md | 仕事以外 |
| morning-fm.md | 仕事以外 |
| former-colleagues.md | 仕事以外 |
| ume-tree.md | 仕事以外 |
| ipad-update.md | ノイズ |
| printer-ink.md | ノイズ |
| gas-contract.md | ノイズ |
| mac-storage.md | ノイズ |
| password-manager.md | ノイズ |
| car-inspection.md | ノイズ |
| wifi-router.md | ノイズ |
| spreadsheet-font.md | ノイズ |
| post-office.md | ノイズ |
| calendar-sync.md | ノイズ |
