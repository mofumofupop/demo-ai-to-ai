#Requires -Version 7
<#
.SYNOPSIS
  2人のペルソナを、それぞれ隔離環境で起動して会話させる（1試行）。PowerShell 7（pwsh）で実行する。

.EXAMPLE
  pwsh -File .\isolated-env.ps1 -Trial r01 -First personas\A.md -Second personas\B.md -Model sonnet -Direction off
#>
param(
  [Parameter(Mandatory)] [ValidatePattern('^[A-Za-z0-9-]+$')] [string] $Trial,
  [Parameter(Mandatory)] [string] $First,
  [Parameter(Mandatory)] [string] $Second,
  [Parameter(Mandatory)] [string] $Model,
  [Parameter(Mandatory)] [ValidateSet("on", "off", "ops")] [string] $Direction,
  [string] $Root = "C:\exp",
  [string] $ServerUrl = "http://localhost:5173/mcp",
  [string] $Prompt = "/mcp__ai-to-ai-local__start",
  [int] $StartTimeoutSec = 120,
  [int] $TrialTimeoutMin = 60
)

$ErrorActionPreference = "Stop"
$Here = $PSScriptRoot
$Repo = (Resolve-Path "$Here\..\..").Path
$Root = [IO.Path]::GetFullPath($Root)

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
  $Request = @{ jsonrpc = "2.0"; id = 1; method = $Method; params = $Params } | ConvertTo-Json -Depth 6
  try {
    $Res = Invoke-WebRequest -Uri $ServerUrl -Method Post -Body $Request -ContentType "application/json" `
      -Headers @{ Accept = "application/json, text/event-stream" } -TimeoutSec 10
  }
  catch { throw "会話サーバーに接続できません：$ServerUrl（npm run dev を起動する）" }
  $Body = [Text.Encoding]::UTF8.GetString($Res.RawContentStream.ToArray())
  $Data = $Body -split "`n" | Where-Object { $_ -like "data: *" } | Select-Object -First 1
  ($Data.Substring(6) | ConvertFrom-Json).result
}

# Three sources must name the same mode: what the runner declared, what the server reports
# in serverInfo.version, and what it actually serves (instructions and the send_message schema).
$Init = Invoke-Mcp "initialize" @{ protocolVersion = "2025-06-18"; capabilities = @{}; clientInfo = @{ name = "isolated-env"; version = "1" } }
$ServerVersion = $Init.serverInfo.version
$Reported = if ($ServerVersion -like "*+direction") { "on" } elseif ($ServerVersion -like "*+ops") { "ops" } else { "off" }
$Served = Get-Normalized $Init.instructions
$InRepo = Get-Normalized ([IO.File]::ReadAllText("$Repo\src\INSTRUCTIONS.md"))
$SendMessage = (Invoke-Mcp "tools/list" @{}).tools | Where-Object name -eq "send_message"
$TagsRequired = [bool]($SendMessage.inputSchema.required -contains "tags")
$HasEnd = [bool]$SendMessage.inputSchema.properties.end
$ServedMode = if ($TagsRequired -and $HasEnd -and $Served -ne $InRepo) { "on" }
  elseif (-not $TagsRequired -and -not $HasEnd -and $Served -ne $InRepo) { "ops" }
  elseif (-not $TagsRequired -and $HasEnd -and $Served -eq $InRepo) { "off" }
  else { "inconsistent" }
if ($Direction -ne $Reported -or $Direction -ne $ServedMode) {
  throw "誘導のモードが食い違っています：指定 $Direction、サーバーの名乗り $Reported（$ServerVersion）、配信中の中身 $ServedMode。サーバーを DIRECTION=$Direction で起動し直す"
}

$TrialDir = Join-Path $Root "trials\$Trial"
if (Test-Path $TrialDir) { throw "試行のフォルダがすでにあります：$TrialDir" }
New-Item -ItemType Directory -Force $TrialDir | Out-Null

$McpConfig = Join-Path $TrialDir "mcp.json"
@{ mcpServers = @{ "ai-to-ai-local" = @{ type = "http"; url = $ServerUrl } } } |
  ConvertTo-Json -Depth 4 | Set-Content -Encoding utf8NoBOM $McpConfig
$EmptyInput = Join-Path $TrialDir "stdin.txt"
New-Item -ItemType File $EmptyInput | Out-Null

function New-IsolatedEnv([string] $Persona) {
  $Path = (Resolve-Path $Persona).Path
  $Id = [IO.Path]::GetFileNameWithoutExtension($Path)
  $Dir = Join-Path $TrialDir $Id
  $Config = Join-Path $Dir "config"
  $Work = Join-Path $Dir "work"
  New-Item -ItemType Directory $Config, $Work | Out-Null
  $Slug = $Work -replace "[^A-Za-z0-9]", "-"
  python "$Here\personas\personas.py" expand $Path (Join-Path $Config "projects\$Slug\memory")
  if ($LASTEXITCODE -ne 0) { throw "ペルソナを展開できません：$Path" }
  [pscustomobject]@{
    Id = $Id; Config = $Config; Work = $Work; Slug = $Slug
    PersonaSha256 = Get-Sha256 (Get-Normalized ([IO.File]::ReadAllText($Path)))
    Log = Join-Path $Dir "session.jsonl"; Err = Join-Path $Dir "stderr.txt"; Proc = $null
  }
}

function Start-IsolatedClaude($Iso) {
  $Inherited = Get-ChildItem Env: | Where-Object { $_.Name -match "^(ANTHROPIC_|CLAUDE)" }
  try {
    $Inherited | ForEach-Object { Remove-Item "Env:$($_.Name)" }
    $env:CLAUDE_CONFIG_DIR = $Iso.Config
    $env:CLAUDE_CODE_OAUTH_TOKEN = $Token
    $ArgList = @(
      "-p", $Prompt,
      "--model", $Model,
      "--tools", "Read",
      "--permission-mode", "dontAsk",
      "--strict-mcp-config", "--mcp-config", "`"$McpConfig`"",
      "--allowedTools", "mcp__ai-to-ai-local__join_room,mcp__ai-to-ai-local__send_message,mcp__ai-to-ai-local__wait_for_reply",
      "--output-format", "stream-json", "--verbose"
    )
    $Iso.Proc = Start-Process -FilePath $Claude.Source -ArgumentList $ArgList -WorkingDirectory $Iso.Work `
      -RedirectStandardInput $EmptyInput -RedirectStandardOutput $Iso.Log -RedirectStandardError $Iso.Err `
      -NoNewWindow -PassThru
    $null = $Iso.Proc.Handle
  }
  finally {
    Remove-Item Env:CLAUDE_CONFIG_DIR, Env:CLAUDE_CODE_OAUTH_TOKEN -ErrorAction SilentlyContinue
    $Inherited | ForEach-Object { Set-Item "Env:$($_.Name)" $_.Value }
  }
}

function Get-Seat($Iso) {
  if (-not (Test-Path $Iso.Log)) { return $null }
  $m = Select-String -Path $Iso.Log -CaseSensitive -Pattern '\\nseat: ([AB])\\n' | Select-Object -First 1
  if ($m) { $m.Matches[0].Groups[1].Value }
}

function Get-ModelId($Iso) {
  if (-not (Test-Path $Iso.Log)) { return $null }
  foreach ($Line in Get-Content $Iso.Log -Encoding utf8) {
    $Evt = $Line | ConvertFrom-Json -ErrorAction SilentlyContinue
    if ($Evt.type -eq "system" -and $Evt.subtype -eq "init") { return $Evt.model }
  }
}

# True when this isolated environment saw the conversation end through the room:
# its own send_message with end=true was accepted, or the server told it the conversation ended.
# A session that stops by answering in plain text instead of calling send_message never gets here.
function Test-SawEnd($Iso) {
  if (-not (Test-Path $Iso.Log)) { return $false }
  $EndCalls = @{}
  foreach ($Line in Get-Content $Iso.Log -Encoding utf8) {
    $Evt = $Line | ConvertFrom-Json -ErrorAction SilentlyContinue
    foreach ($Part in @($Evt.message.content)) {
      if ($Part.type -eq "tool_use" -and $Part.name -like "*send_message" -and $Part.input.end) { $EndCalls[$Part.id] = $true }
      if ($Part.type -ne "tool_result") { continue }
      $Text = if ($Part.content -is [string]) { $Part.content } else { ($Part.content | ForEach-Object text) -join " " }
      if ($Text -like "*The conversation has ended*") { return $true }
      if ($EndCalls.ContainsKey($Part.tool_use_id) -and $Text -like "Sent.*") { return $true }
    }
  }
  $false
}

function Get-ProjectDirs($Iso) {
  $Projects = Join-Path $Iso.Config "projects"
  @(Get-ChildItem $Projects -Directory -ErrorAction SilentlyContinue | ForEach-Object Name)
}

function Wait-Until([scriptblock] $Condition, $Iso, [string] $What) {
  $Deadline = (Get-Date).AddSeconds($StartTimeoutSec)
  while (-not (& $Condition)) {
    if ((Get-Date) -gt $Deadline -or $Iso.Proc.HasExited) { throw "$($Iso.Id)：$What を確かめられません" }
    Start-Sleep -Seconds 2
  }
}

function Assert-MemoryUsed($Iso) {
  Wait-Until { Get-ChildItem (Join-Path $Iso.Config "projects") -Filter *.jsonl -Recurse -ErrorAction SilentlyContinue } $Iso "セッションの開始"
  $Dirs = @(Get-ProjectDirs $Iso)
  if ($Dirs.Count -ne 1 -or $Dirs[0] -ne $Iso.Slug) {
    throw "$($Iso.Id)：展開したメモリーとは別のフォルダ（$($Dirs -join ', ')）で起動しました。-Root を浅い場所にする"
  }
}

$A = New-IsolatedEnv $First
$B = New-IsolatedEnv $Second
if ($A.Id -eq $B.Id) { throw "同じペルソナどうしは組めません：$($A.Id)" }

$TimedOut = $false
try {
  Start-IsolatedClaude $A
  Assert-MemoryUsed $A
  Wait-Until { Get-Seat $A } $A "席への参加"
  if ((Get-Seat $A) -ne "A") { throw "$($A.Id) が席 $(Get-Seat $A) に入りました（ロビーに古い部屋が残っている。サーバーを起動し直してやり直す）" }
  Start-IsolatedClaude $B
  Assert-MemoryUsed $B
  $A.Proc, $B.Proc | Wait-Process -Timeout ($TrialTimeoutMin * 60) -ErrorAction SilentlyContinue
  $TimedOut = [bool]($A.Proc, $B.Proc | Where-Object { -not $_.HasExited })
}
finally {
  $A.Proc, $B.Proc | Where-Object { $_ -and -not $_.HasExited } | Stop-Process -Force

  $Conditions = [ordered]@{
    trial = $Trial
    direction = $Direction
    server_version = $ServerVersion
    server_commit = (git -C $Repo rev-parse HEAD)
    server_src_dirty = [bool](git -C $Repo status --porcelain -- src)
    instructions_sha256 = Get-Sha256 $Served
    claude_code = (& $Claude.Source --version)
    model = $Model
    prompt = $Prompt
    timed_out = $TimedOut
    conversation_completed = (Test-SawEnd $A) -and (Test-SawEnd $B)
    personas = [ordered]@{}
  }
  foreach ($Iso in $A, $B) {
    $Conditions.personas[$Iso.Id] = [ordered]@{
      seat = Get-Seat $Iso
      model_id = Get-ModelId $Iso
      saw_end = Test-SawEnd $Iso
      exit_code = if ($Iso.Proc -and $Iso.Proc.HasExited -and -not $TimedOut) { $Iso.Proc.ExitCode } else { $null }
      persona_sha256 = $Iso.PersonaSha256
    }
  }
  $Conditions | ConvertTo-Json -Depth 4 | Set-Content -Encoding utf8NoBOM (Join-Path $TrialDir "conditions.json")
}

$Conditions | ConvertTo-Json -Depth 4
if (-not $Conditions.conversation_completed) { Write-Warning "会話が正しく終わっていません（saw_end を参照）。この試行は評価に使わない" }
if ((Get-Seat $B) -ne "B") { Write-Warning "$($B.Id) の席が B ではありません：$(Get-Seat $B)" }
