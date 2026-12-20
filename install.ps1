[CmdletBinding()]
param(
    [switch]$Force
)

$ErrorActionPreference = "Stop"

$Target = Join-Path $env:USERPROFILE ".config\opencode"
$TargetAgent = Join-Path $Target "agent"
$TargetCommand = Join-Path $Target "command"
$SourceAgent = Join-Path $PSScriptRoot "agents"
$SourceCommand = Join-Path $PSScriptRoot "command\research.md"

New-Item -ItemType Directory -Path $TargetAgent, $TargetCommand -Force | Out-Null

$copied = 0
$skipped = 0

foreach ($file in Get-ChildItem -LiteralPath $SourceAgent -Filter "*.md" | Sort-Object Name) {
    $dest = Join-Path $TargetAgent $file.Name
    if ((Test-Path -LiteralPath $dest) -and -not $Force) {
        Write-Host ("skip (exists): agent/" + $file.Name)
        $skipped++
        continue
    }
    Copy-Item -LiteralPath $file.FullName -Destination $dest -Force
    Write-Host ("installed: agent/" + $file.Name)
    $copied++
}

$cmdDest = Join-Path $TargetCommand "research.md"
if ((Test-Path -LiteralPath $cmdDest) -and -not $Force) {
    Write-Host "skip (exists): command/research.md"
    $skipped++
} else {
    Copy-Item -LiteralPath $SourceCommand -Destination $cmdDest -Force
    Write-Host "installed: command/research.md"
    $copied++
}

foreach ($cfgName in @("opencode.json", "opencode.jsonc")) {
    $cfgPath = Join-Path $Target $cfgName
    if (Test-Path -LiteralPath $cfgPath) {
        $text = Get-Content -LiteralPath $cfgPath -Raw
        if ($text -match "opencode-research-council") {
            Write-Host "WARNING: opencode-research-council is also configured as a plugin in $cfgName." -ForegroundColor Yellow
            Write-Host "Use EITHER the plugin OR these copied files, not both (duplicate agent definitions)." -ForegroundColor Yellow
        }
    }
}

Write-Host ""
Write-Host ("Done: " + $copied + " installed, " + $skipped + " skipped (use -Force to overwrite).")
Write-Host "Restart opencode, then run: /research <your problem>"
Write-Host ("Agent files live in: " + $TargetAgent)
