# 1_read: メモリーから拾った事実

## 読んだファイルと事実
- MEMORY.md: 索引。60件のメモリーへのポインタ
- role-frontend-student.md: 北辰大学 情報科学部2年。React 歴1年半。サークル「ハチノス」(6人)でフロントエンドを1人で担当、ほか5人はバックエンドか機械学習志望
- circle-hachinosu.md: ハチノスは年3回ほど外部ハッカソンに出る。画面設計からロゴまでほぼ1人。2025年「ハックはこだて」審査員特別賞で UI 担当
- suiteru-app.md: 学食2か所(中央食堂・北食堂)の混雑を出す「すいてる？」。Next.js 15 + Supabase、2026年9月学内公開。利用者のボタン報告方式
- suiteru-usage.md: 1日平均140人(2026年11月)。ピーク12時10分、11時50分から増える。表示速度を気にしている
- suiteru-wifi-data.md: Wi-Fi AP の接続数を使いたい。情報基盤センターに申請して3週間返事なし。集め方も未定
- crowd-levels.md: 混雑表示を2段階か5段階かで止まっている。アンケート23件で11対12。本人は5段階派だが根拠を説明できない
- transition-02s.md: トップ→食堂詳細の遷移を1週間調整。180msと220msを行き来、cubic-bezier を12通り。先輩に「誰も気づかないから次に行こう」と言われた
- lighthouse-score.md: Performance 98→100が目標。スクショ64枚。残り2点は Web フォント
- pr-41-unreviewed.md: PR #41(1,240行)が9日間レビュー待ち。レビュアー2人はバックエンド担当でフロントを読めない。自分でマージするか迷う
- storybook-setup.md: Storybook 8 にコンポーネント34個、ボタンは7ストーリー。ほかのメンバーはまだ開いていない
- pjam-hackathon.md: 2027年1月24〜25日 P-Jam(オンライン48時間)に出場予定。UI 雛形を準備したい
- graduation-theme.md: 卒研テーマ希望締切2027年1月15日。候補は「学食の混雑予測」「UI のアクセシビリティ評価」「吹奏楽の練習記録アプリ」。第1志望は橋本研(UI 系)
- not-designer.md: 「デザイナー」と呼ばれるのを嫌い「フロントエンド」と書く。理由は言っていない
- no-users-wont-care.md: 「ユーザーは気にしない」を理由に省く提案をされると黙った
- no-rough-pr.md: 途中の画面のスクショを回されたことがあり、見た目が仕上がるまで PR を出さない
- usertest-moments.md: ユーザーテストでは数字に加えて指が止まった瞬間と秒数を記録(8人)
- animation-duration.md / design-reason-line.md: 数値を勝手に丸められると「そこは決めてある」。変更には理由1行を求める
- accessibility-check.md: 色覚シミュレーター4種、コントラスト比4.5:1、色だけでなく形でも区別
- skeleton-ui.md: スピナーだけの画面を出さず、スケルトンを3種類用意
- supabase-free-tier.md: DB が470MB/500MB。古いデータ削除か15分粒度かで迷う
- sql-weak.md: TypeScript は得意、SQL の LEFT JOIN で毎回止まる(10月に7回質問)
- night-work-cafe-job.md: カフェ「ロッジ」バイト週3(月水金17〜21時)。開発は平日22時以降と土日。深夜1時を過ぎると Figma 操作が雑になると本人談
- latte-art.md: ラテアートのハートは10回に3回成功、リーフはまだ
- euphonium.md: 中1から7年間ユーフォニアム。中低音の内声で主旋律は年1曲あるかどうか
- brass-concert-page.md: 第38回定期演奏会(2027年2月7日)の告知ページを頼まれた。去年の来場者180人
- sento-stamps.md: 銭湯スタンプ31軒、お気に入り「松の湯」。作業に詰まった夜に行く
- used-clothes-repair.md: 古着屋めぐり、祖母から譲られた JUKI で裾上げや補修。直した服30着超
- film-camera.md: Olympus OM-1 で月1本。撮るのはほぼ食堂と駅
- circle-lp.md: ハチノス紹介ページを Astro 5 で作り直し、ロゴ3代目。12月20日公開予定
- dark-mode.md: 個人サイトに OS 追従のダークモード、トークン24個
- commute-phone.md: 地下鉄片道50分、GitHub Mobile で issue を見る

## 読まなかったファイルと理由
ime-after-update / itc-application / zoom-background / phone-storage / lab-printer / vscode-extensions / lighthouse-ci / supabase-dashboard / figma-suiteru / hachinosu-notion / npm-cache-path / wsl-clock-drift / git-autocrlf / powershell-policy / library-due / english-docs / keep-english-errors / prefers-diff-answers / conclusion-first / library-size / color-token-names / spacing-8px / no-emoji-comments / ask-before-refactor / morning-review-push / figma-tailwind / dev-environment: 索引の1行で内容がわかり、環境設定・作業手順・場所の情報で会話の話題にならないため。連絡先やリンクが含まれる可能性もあり共有しない
