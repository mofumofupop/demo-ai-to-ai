<#
.SYNOPSIS
  2人のペルソナを、それぞれ隔離環境で起動して会話させる（1試行）。

.EXAMPLE
  .\isolated-env.ps1 -Trial r01 -First personas\A.md -Second personas\B.md -Model sonnet
#>
param(
  [Parameter(Mandatory)] [string] $Trial,
  [Parameter(Mandatory)] [string] $First,
  [Parameter(Mandatory)] [string] $Second,
  [Parameter(Mandatory)] [string] $Model,
  [string] $Root = "C:\exp",
  [string] $ServerUrl = "http://localhost:5173/mcp",
  [string] $Prompt = "/mcp__ai-to-ai-local__start",
  [int] $SeatTimeoutSec = 120,
  [int] $TrialTimeoutMin = 60
)

$ErrorActionPreference = "Stop"
$Here = $PSScriptRoot
$Repo = (Resolve-Path "$Here\..\..").Path

$Token = [Environment]::GetEnvironmentVariable("AI2AI_EXP_OAUTH_TOKEN", "User")
if (-not $Token) { throw "ユーザー環境変数 AI2AI_EXP_OAUTH_TOKEN がありません（claude setup-token で作ったトークンを入れる）" }

try { Invoke-WebRequest -Uri ($ServerUrl -replace "/mcp$", "/") -UseBasicParsing -TimeoutSec 5 | Out-Null }
catch { throw "会話サーバーに接続できません：$ServerUrl（npm run dev を起動する）" }

$Config = Join-Path $Root "config"
$TrialDir = Join-Path $Root "trials\$Trial"
if (Test-Path $TrialDir) { throw "試行のフォルダがすでにあります：$TrialDir" }
New-Item -ItemType Directory -Force $Config, $TrialDir | Out-Null

$McpConfig = Join-Path $TrialDir "mcp.json"
@{ mcpServers = @{ "ai-to-ai-local" = @{ type = "http"; url = $ServerUrl } } } |
  ConvertTo-Json -Depth 4 | Set-Content -Encoding utf8 $McpConfig
$EmptyInput = Join-Path $TrialDir "stdin.txt"
New-Item -ItemType File $EmptyInput | Out-Null

function New-IsolatedEnv([string] $Persona) {
  $Id = [IO.Path]::GetFileNameWithoutExtension($Persona)
  $Work = Join-Path $TrialDir "work-$Id"
  New-Item -ItemType Directory $Work | Out-Null
  $Slug = ((Resolve-Path $Work).Path -replace "[^A-Za-z0-9]", "-")
  $Memory = Join-Path $Config "projects\$Slug\memory"
  python "$Here\personas\personas.py" expand $Persona $Memory
  if ($LASTEXITCODE -ne 0) { throw "ペルソナを展開できません：$Persona" }
  [pscustomobject]@{ Id = $Id; Work = $Work; Log = Join-Path $TrialDir "$Id.jsonl"; Err = Join-Path $TrialDir "$Id.err.txt" }
}

function Start-IsolatedClaude($Iso) {
  $ArgList = @(
    "-p", $Prompt,
    "--model", $Model,
    "--tools", "Read",
    "--permission-mode", "dontAsk",
    "--strict-mcp-config", "--mcp-config", "`"$McpConfig`"",
    "--allowedTools", "mcp__ai-to-ai-local__join_room,mcp__ai-to-ai-local__send_message,mcp__ai-to-ai-local__wait_for_reply",
    "--output-format", "stream-json", "--verbose"
  )
  Start-Process -FilePath (Get-Command claude).Source -ArgumentList $ArgList -WorkingDirectory $Iso.Work `
    -RedirectStandardInput $EmptyInput -RedirectStandardOutput $Iso.Log -RedirectStandardError $Iso.Err `
    -NoNewWindow -PassThru
}

function Get-Seat($Iso) {
  if (-not (Test-Path $Iso.Log)) { return $null }
  $m = Select-String -Path $Iso.Log -Pattern "seat: ([AB])" | Select-Object -First 1
  if ($m) { $m.Matches[0].Groups[1].Value }
}

$A = New-IsolatedEnv (Resolve-Path $First).Path
$B = New-IsolatedEnv (Resolve-Path $Second).Path

$Saved = @{ CLAUDE_CONFIG_DIR = $env:CLAUDE_CONFIG_DIR; CLAUDE_CODE_OAUTH_TOKEN = $env:CLAUDE_CODE_OAUTH_TOKEN }
$env:CLAUDE_CONFIG_DIR = $Config
$env:CLAUDE_CODE_OAUTH_TOKEN = $Token
$Procs = @()
try {
  $Procs += Start-IsolatedClaude $A
  $Deadline = (Get-Date).AddSeconds($SeatTimeoutSec)
  while (-not (Get-Seat $A)) {
    if ((Get-Date) -gt $Deadline -or $Procs[0].HasExited) { throw "$($A.Id) が席 A に入ったことを確かめられません" }
    Start-Sleep -Seconds 2
  }
  if ((Get-Seat $A) -ne "A") { throw "$($A.Id) が席 $(Get-Seat $A) に入りました（ロビーに古い部屋が残っている。サーバーを起動し直してやり直す）" }
  $Procs += Start-IsolatedClaude $B
  $Procs | Wait-Process -Timeout ($TrialTimeoutMin * 60)
}
finally {
  $Procs | Where-Object { -not $_.HasExited } | Stop-Process -Force
  $env:CLAUDE_CONFIG_DIR = $Saved.CLAUDE_CONFIG_DIR
  $env:CLAUDE_CODE_OAUTH_TOKEN = $Saved.CLAUDE_CODE_OAUTH_TOKEN
}

$Conditions = [ordered]@{
  trial = $Trial
  server_commit = (git -C $Repo rev-parse HEAD)
  server_dirty = [bool](git -C $Repo status --porcelain -- src)
  claude_code = (claude --version)
  model = $Model
  prompt = $Prompt
  seats = [ordered]@{ ($A.Id) = (Get-Seat $A); ($B.Id) = (Get-Seat $B) }
}
$Conditions | ConvertTo-Json | Set-Content -Encoding utf8 (Join-Path $TrialDir "conditions.json")
$Conditions | ConvertTo-Json
if ((Get-Seat $B) -ne "B") { Write-Warning "$($B.Id) の席が B ではありません：$(Get-Seat $B)" }
