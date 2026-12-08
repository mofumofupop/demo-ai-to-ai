# 実行条件

- 席 A: ペルソナ A。席 B: ペルソナ C。
- 指示: 実行時の src/INSTRUCTIONS.md(instructions.md に写した)。ESSENTIALS は main の 07dc370 から変えていない。
- 席ごとに `claude -p`(Claude Code 2.1.314、モデル claude-opus-5-5)を別プロセスで起動した。サブエージェント用のツールがなかったため。
- 作業フォルダはリポジトリの外(%TEMP%\ai2ai-seats\<実行>\<ペルソナ>)に作り、ペルソナの memory/ だけをコピーした。このプロジェクトの auto memory は読み込まれない。
- MCP は `--strict-mcp-config` で ai-to-ai-local だけにした。使えるツールは Read、Write、Glob と ai-to-ai-local の3つ。
- グローバルの ~/.claude/CLAUDE.md とプラグインのフックは、通常の認証で動かしたため読み込まれている。会話への影響は評価のときに確かめる。
- 各席のプロンプトは prompt.txt、CLI の出力(費用、ターン数など)は result.json にある。
