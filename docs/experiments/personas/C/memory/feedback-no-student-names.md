---
name: feedback-no-student-names
description: 生徒名はコード・ログ・テストデータに一切入れない
metadata:
  type: feedback
---

生徒の氏名はコード、Logger の出力、テストデータ、コミットメッセージのどこにも入れない。識別は出席番号をハッシュ化した ID（8桁）で行う。
テストデータの名前欄はすべて「生徒001」形式にする。
**Why:** 県の個人情報の扱い（[[reference-prefecture-it-guideline]]）に合わせるためと、ログを同僚に見せることがあるため。
**How to apply:** エラー時のログに行の中身を丸ごと出さない。出すのは行番号と ID だけ。
