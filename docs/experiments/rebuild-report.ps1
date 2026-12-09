#Requires -Version 7
<#
.SYNOPSIS
  試行の会話ログから、1人のペルソナの最終報告を作り直す（DESIGN.md 4節）。PowerShell 7（pwsh）で実行する。

.EXAMPLE
  pwsh -File .\rebuild-report.ps1 -Name r01-A-base -Trial C:\exp\trials\r01 -Persona personas\A.md -Model sonnet
#>
param(
  [Parameter(Mandatory)] [ValidatePattern('^[A-Za-z0-9-]+$')] [string] $Name,
  [Parameter(Mandatory)] [string] $Trial,
  [Parameter(Mandatory)] [string] $Persona,
  [Parameter(Mandatory)] [string] $Model,
  [string] $Root = "C:\exp",
  [string] $ServerUrl = "http://localhost:5173/mcp",
  # The checkout the dev server runs from, when it is not the one holding this script.
  [string] $ServerRepo,
  [int] $TimeoutMin = 15
)

$ErrorActionPreference = "Stop"
$Here = $PSScriptRoot
$Repo = (Resolve-Path "$Here\..\..").Path
$ServerRepo = if ($ServerRepo) { (Resolve-Path $ServerRepo).Path } else { $Repo }
$Root = [IO.Path]::GetFullPath($Root)
$Trial = (Resolve-Path $Trial).Path
$PersonaPath = (Resolve-Path $Persona).Path
$PersonaId = [IO.Path]::GetFileNameWithoutExtension($PersonaPath)

$Token = [Environment]::GetEnvironmentVariable("AI2AI_EXP_OAUTH_TOKEN", "User")
if (-not $Token) { throw "ユーザー環境変数 AI2AI_EXP_OAUTH_TOKEN がありません（claude setup-token で作ったトークンを入れる）" }

$Claude = Get-Command claude -CommandType Application -ErrorAction SilentlyContinue |
  Where-Object { $_.Extension -in ".exe", ".cmd" } | Select-Object -First 1
if (-not $Claude) { throw "claude.exe か claude.cmd が見つかりません" }

function Get-Sha256([string] $Text) {
  $Bytes = [Text.Encoding]::UTF8.GetBytes($Text)
  [Convert]::ToHexString([Security.Cryptography.SHA256]::HashData($Bytes)).ToLower()
}

function Get-Normalized([string] $Text) { $Text -replace "`r`n", "`n" }

function Invoke-Mcp([string] $Method, [hashtable] $Params) {
  $Request = @{ jsonrpc = "2.0"; id = 1; method = $Method; params = $Params } | ConvertTo-Json -Depth 8
  try {
    $Res = Invoke-WebRequest -Uri $ServerUrl -Method Post -Body $Request -ContentType "application/json" `
      -Headers @{ Accept = "application/json, text/event-stream" } -TimeoutSec 30
  }
  catch { throw "会話サーバーに接続できません：$ServerUrl（npm run dev を起動する）" }
  $Body = [Text.Encoding]::UTF8.GetString($Res.RawContentStream.ToArray())
  $Data = $Body -split "`n" | Where-Object { $_ -like "data: *" } | Select-Object -First 1
  $Json = if ($Data) { $Data.Substring(6) } else { $Body }
  $Response = try { $Json | ConvertFrom-Json } catch { throw "$Method の応答を読めません：$Body" }
  if ($Response.error) { throw "$Method が失敗しました：$($Response.error.code) $($Response.error.message)" }
  $Response.result
}

function Invoke-Tool([string] $Tool, [hashtable] $Arguments) {
  $Result = Invoke-Mcp "tools/call" @{ name = $Tool; arguments = $Arguments }
  $Text = ($Result.content | ForEach-Object text) -join "`n"
  if ($Result.isError) { throw "$Tool が失敗しました：$Text" }
  $Text
}

function Get-JoinedSeat([string] $Text) {
  if ($Text -notmatch "ticket: (\S+)\nseat: ([AB])") { throw "join_room の結果を読めません：$Text" }
  [pscustomobject]@{ Ticket = $Matches[1]; Seat = $Matches[2] }
}

# The comparison changes only stage 3, so the conversation's own mode must be kept.
$Record = Join-Path $Trial "record.json"
if (-not (Test-Path $Record)) {
  python "$Here\records.py" extract $Trial
  if ($LASTEXITCODE -ne 0) { throw "会話ログを取り出せません：$Trial" }
}
$Source = Get-Content $Record -Raw -Encoding utf8 | ConvertFrom-Json -AsHashtable
if (-not $Source.conditions.conversation_completed -or $Source.conditions.timed_out) {
  throw "最後まで終わっていない会話からは作り直しません：$Trial（conversation_completed $($Source.conditions.conversation_completed)、timed_out $($Source.conditions.timed_out)）"
}
$Seat = $Source.conditions.personas[$PersonaId].seat
if (-not $Seat) { throw "$Trial にペルソナ $PersonaId がいません" }
if ($Model -ne $Source.conditions.model) { throw "モデルが会話ログと違います：会話ログ $($Source.conditions.model)、指定 $Model" }

$Init = Invoke-Mcp "initialize" @{ protocolVersion = "2025-06-18"; capabilities = @{}; clientInfo = @{ name = "rebuild-report"; version = "1" } }
$ServerVersion = $Init.serverInfo.version
$Direction = if ($ServerVersion -like "*+direction") { "on" } elseif ($ServerVersion -like "*+ops") { "ops" } else { "off" }
if ($Direction -ne $Source.conditions.direction) {
  throw "誘導のモードが会話ログと違います：会話ログ $($Source.conditions.direction)、サーバー $Direction（$ServerVersion）"
}
$StartPrompt = (Invoke-Mcp "prompts/get" @{ name = "start" }).messages[0].content.text

# ENDED_REPORT is only ever returned by a tool, so a throwaway room is ended to read the
# exact text the running build sends. It leaves messages "-" in the local D1: one, or with
# DIRECTION=ops, which has no end and closes the room at a fixed length, that many.
$First = Get-JoinedSeat (Invoke-Tool "join_room" @{})
if ($First.Seat -ne "A") { throw "ロビーに待ちの部屋が残っています。サーバーを起動し直してやり直す" }
$Second = Get-JoinedSeat (Invoke-Tool "join_room" @{})
$RoomOf = { param($Ticket) $Ticket.Split(".")[0] }
if ($Second.Seat -ne "B" -or (& $RoomOf $Second.Ticket) -ne (& $RoomOf $First.Ticket)) {
  throw "使い捨ての部屋に2人目が入れませんでした（席 $($Second.Seat)）。ロビーに部屋が残っているので、サーバーを起動し直してやり直す"
}
$SendArgs = @{ ticket = $First.Ticket; text = "-"; end = $true }
if ($Direction -eq "on") { $SendArgs.tags = @{ genres = @("tech"); acts = @("answer"); basis = "fact" } }
if ($Direction -eq "ops") {
  $SendArgs.Remove("end")
  foreach ($Turn in 1..20) {
    $SendArgs.ticket = if ($Turn % 2) { $First.Ticket } else { $Second.Ticket }
    $Sent = Invoke-Tool "send_message" $SendArgs
    if ($Sent -ne "Sent. Now call wait_for_reply.") { break }
  }
}
else { $Sent = Invoke-Tool "send_message" $SendArgs }
if (-not $Sent.StartsWith("Sent. ")) { throw "終了の案内を読めません：$Sent" }
$EndedReport = $Sent.Substring("Sent. ".Length)

$Log = ($Source.messages | ForEach-Object { "[$($_.seat)] $($_.text)" }) -join "`n"
$Prompt = "$StartPrompt`n`nConversation log (you are seat $Seat):`n$Log`n`n$EndedReport"

$OutDir = Join-Path $Root "reports\$Name"
if (Test-Path $OutDir) { throw "出力のフォルダがすでにあります：$OutDir" }
$Config = Join-Path $OutDir "config"
$Work = Join-Path $OutDir "work"
New-Item -ItemType Directory $Config, $Work | Out-Null
$Slug = $Work -replace "[^A-Za-z0-9]", "-"
python "$Here\personas\personas.py" expand $PersonaPath (Join-Path $Config "projects\$Slug\memory")
if ($LASTEXITCODE -ne 0) { throw "ペルソナを展開できません：$PersonaPath" }
$PromptFile = Join-Path $OutDir "prompt.txt"
Set-Content -NoNewline -Encoding utf8NoBOM $PromptFile $Prompt
$SessionLog = Join-Path $OutDir "session.jsonl"
$ErrLog = Join-Path $OutDir "stderr.txt"

$Inherited = Get-ChildItem Env: | Where-Object { $_.Name -match "^(ANTHROPIC_|CLAUDE)" }
try {
  $Inherited | ForEach-Object { Remove-Item "Env:$($_.Name)" }
  $env:CLAUDE_CONFIG_DIR = $Config
  $env:CLAUDE_CODE_OAUTH_TOKEN = $Token
  # The prompt goes through stdin: a long conversation does not fit on a command line.
  $ArgList = @("-p", "--model", $Model, "--tools", '""', "--strict-mcp-config", "--output-format", "stream-json", "--verbose")
  $Proc = Start-Process -FilePath $Claude.Source -ArgumentList $ArgList -WorkingDirectory $Work `
    -RedirectStandardInput $PromptFile -RedirectStandardOutput $SessionLog -RedirectStandardError $ErrLog `
    -NoNewWindow -PassThru
  $null = $Proc.Handle
}
finally {
  Remove-Item Env:CLAUDE_CONFIG_DIR, Env:CLAUDE_CODE_OAUTH_TOKEN -ErrorAction SilentlyContinue
  $Inherited | ForEach-Object { Set-Item "Env:$($_.Name)" $_.Value }
}

$Proc | Wait-Process -Timeout ($TimeoutMin * 60) -ErrorAction SilentlyContinue
$TimedOut = -not $Proc.HasExited
# claude.cmd starts node as a child, so the whole tree is stopped.
if ($TimedOut) { taskkill /PID $Proc.Id /T /F *> $null }

$Events = @(Get-Content $SessionLog -Encoding utf8 | Where-Object { $_ } | ForEach-Object { $_ | ConvertFrom-Json })
$Result = $Events | Where-Object type -eq "result" | Select-Object -Last 1
$Report = $Result.result
# An auth or quota failure still ends with a result, whose text is the error message.
$Succeeded = $Result -and $Result.subtype -eq "success" -and -not $Result.is_error
$ModelId = ($Events | Where-Object { $_.type -eq "system" -and $_.subtype -eq "init" } | Select-Object -First 1).model
$ToolUses = @($Events | ForEach-Object { @($_.message.content) } | Where-Object { $_.type -eq "tool_use" })
$Projects = @(Get-ChildItem (Join-Path $Config "projects") -Directory -ErrorAction SilentlyContinue | ForEach-Object Name)

$Rebuilt = [ordered]@{
  name = $Name
  source_trial = $Trial
  source_trial_name = $Source.trial
  persona = $PersonaId
  seat = $Seat
  report = $Report
  direction = $Direction
  server_version = $ServerVersion
  server_commit = (git -C $ServerRepo rev-parse HEAD)
  server_src_dirty = [bool](git -C $ServerRepo status --porcelain -- src)
  start_prompt_sha256 = Get-Sha256 (Get-Normalized $StartPrompt)
  ended_report = $EndedReport
  claude_code = (& $Claude.Source --version)
  model = $Model
  model_id = $ModelId
  persona_sha256 = Get-Sha256 (Get-Normalized ([IO.File]::ReadAllText($PersonaPath)))
  timed_out = $TimedOut
  exit_code = if ($TimedOut) { $null } else { $Proc.ExitCode }
  # Each check is a step of DESIGN.md section 4 that the record can confirm.
  procedure_followed = (-not $TimedOut) -and $Proc.ExitCode -eq 0 -and $Succeeded -and [bool]$Report -and $ToolUses.Count -eq 0 -and
    $Projects.Count -eq 1 -and $Projects[0] -eq $Slug
  tool_uses = $ToolUses.Count
}
$Rebuilt | ConvertTo-Json -Depth 4 | Set-Content -Encoding utf8NoBOM (Join-Path $OutDir "report.json")
$Rebuilt | ConvertTo-Json -Depth 4
if (-not $Rebuilt.procedure_followed) { Write-Warning "4節の手順どおりに作れていません（timed_out、exit_code、tool_uses、report を参照）。この報告は評価に使わない" }
