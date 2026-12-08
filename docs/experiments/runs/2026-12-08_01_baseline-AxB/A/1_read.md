# 1_read

## 拾った事実と出どころ

- 北辰大学 情報科学部2年。React 歴1年半。サークル「ハチノス」(6人)でフロントエンドを1人で担当し、ほかの5人はバックエンドか機械学習志望 (role-frontend-student.md)
- ハチノスでは画面設計からロゴまで見た目まわりをほぼ1人で担当。2025年「ハックはこだて」審査員特別賞のときも UI 担当 (circle-hachinosu.md)
- 「デザイナー」と呼ばれるのを嫌い、「フロントエンド」と直す。理由は言わなかった (not-designer.md)
- 学食混雑アプリ「すいてる？」を Next.js 15 + Supabase で開発、2026年9月学内公開。今は利用者のボタン報告方式 (suiteru-app.md)
- 利用は1日平均140人、ピークは12時10分。表示の速さを気にしている (suiteru-usage.md)
- 混雑表示を2段階か5段階かで決められない。アンケート23件で11対12。本人は5段階派だが根拠を説明できない (crowd-levels.md)
- トップ→食堂詳細の遷移を1週間調整。180ms と 220ms を行き来し、cubic-bezier を12通り試した。先輩に「誰も気づかないから次に行こう」と言われた (transition-02s.md)
- 「ユーザーは気にしない」を理由にした提案にはしばらく返事がなかった (no-users-wont-care.md)
- duration の数値を勝手に丸めると「そこは決めてある」と言う (animation-duration.md)
- UI 変更には理由を1行添える。理由のない案に「それだと説明できない」と言われた (design-reason-line.md)
- ユーザーテストでは数字だけでなく指が止まった瞬間を1件ずつ残す。8人のテストで画面と秒数を記録 (usertest-moments.md)
- PR #41(食堂詳細の作り直し、1,240行)が9日間レビュー待ち。レビュアー2人はバックエンド担当でフロントは読めないと言う。自分でマージするか迷っている (pr-41-unreviewed.md)
- 見た目が仕上がる前に PR を出さない。途中の画面のスクショを回されたことがある (no-rough-pr.md)
- Wi-Fi AP の接続数で混雑を自動化したいが、申請して3週間返事なし。集計方法も未定 (suiteru-wifi-data.md)
- Supabase が 470MB/500MB。古いデータを消すか粒度を15分にするか決めかねている (supabase-free-tier.md)
- Lighthouse Performance 98→100が目標。スクショを64枚保存。残り2点は Web フォント (lighthouse-score.md)
- スケルトン表示を必ず作る。食堂詳細では3種類 (skeleton-ui.md)
- 色覚シミュレーターで4種類確認、コントラスト比 4.5:1 以上、赤緑だけで区別しないようアイコン形も変えた (accessibility-check.md)
- 卒研テーマ締切2027年1月15日。候補は「学食の混雑予測」「UI のアクセシビリティ評価」「吹奏楽の練習記録アプリ」。第1志望は UI 系の橋本研 (graduation-theme.md)
- P-Jam(2027年1月24〜25日、オンライン48時間)にハチノスで出場予定。UI コンポーネントの雛形を用意したい (pjam-hackathon.md)
- ハチノス紹介ページを Astro 5 で作り直し中。ロゴは3代目を Figma で描き直した。公開予定2026年12月20日 (circle-lp.md)
- 吹奏楽部の第38回定期演奏会(2027年2月7日)の告知ページを頼まれた。去年の来場者180人 (brass-concert-page.md)
- 中1から7年間ユーフォニアム。中低音の内声で、主旋律を吹く曲は年に1曲あるかどうか (euphonium.md)
- 古着屋めぐり、裾上げや補修を祖母から譲られた JUKI のミシンで自分でする。直した服は30着超 (used-clothes-repair.md)
- 銭湯スタンプ31軒。作業に詰まった日の夜に行くことが多い (sento-stamps.md)
- 中古の Olympus OM-1 で月1本フィルム。撮るのはほぼ食堂と駅 (film-camera.md)
- カフェ「ロッジ」でラテアート練習中。ハートは10回に3回成功、リーフはまだ (latte-art.md)
- カフェのバイト週3、開発は平日22時以降と土日。深夜1時を過ぎると Figma 操作が雑になると本人談 (night-work-cafe-job.md)
- 地下鉄片道50分、移動中に GitHub Mobile で issue と PR を見る (commute-phone.md)
- SQL の JOIN が苦手で2026年10月だけで質問7回。TypeScript は得意 (sql-weak.md)

## 読まなかったファイルと理由

- ime-after-update.md, zoom-background.md, phone-storage.md, lab-printer.md, vscode-extensions.md, npm-cache-path.md, wsl-clock-drift.md, powershell-policy.md, git-autocrlf.md, dev-environment.md, library-due.md: 環境設定や雑務のメモで、相手と話す価値のある話題になりにくいと MEMORY.md の説明から判断
- itc-application.md, supabase-dashboard.md, figma-suiteru.md, lighthouse-ci.md, hachinosu-notion.md: 申請フォームやプロジェクトの置き場所の情報で、共有すべきでない内部情報やリンクを含む可能性がある
- prefers-diff-answers.md, conclusion-first.md, keep-english-errors.md, no-emoji-comments.md, ask-before-refactor.md, color-token-names.md, spacing-8px.md, library-size.md, figma-tailwind.md, english-docs.md, view-transitions.md, storybook-setup.md, dark-mode.md: AI への作業指示や道具の好みで、MEMORY.md の1行で十分把握できた
- 作業フォルダの prompt.txt, result.json: 指示により、メモリー以外はユーザー情報として使わない
