param([string]$Out = "update.zip", [switch]$IncludeServer)
# Erstellt update.zip aus app/index.html + app/assets (optional inkl. server.js).
# Benötigt nur Windows PowerShell 5.1+ (Compress-Archive), kein Node.js.
$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$index = Join-Path $root "app\index.html"
if (-not (Test-Path -LiteralPath $index)) { throw "app\index.html fehlt" }

$version = "1.0.0"
$cfgPath = Join-Path $root "config.json"
if (Test-Path -LiteralPath $cfgPath) {
  $cfg = [System.IO.File]::ReadAllText($cfgPath, [System.Text.Encoding]::UTF8) | ConvertFrom-Json
  if ($cfg.appVersion) { $version = [string]$cfg.appVersion }
}

$stage = Join-Path $env:TEMP ("nordlicht-update-" + [guid]::NewGuid().ToString("N"))
try {
  New-Item -ItemType Directory -Path (Join-Path $stage "assets") -Force | Out-Null
  Copy-Item -LiteralPath $index -Destination (Join-Path $stage "index.html")
  $assets = Join-Path $root "app\assets"
  if (Test-Path -LiteralPath $assets) {
    Copy-Item -Path (Join-Path $assets "*") -Destination (Join-Path $stage "assets") -Recurse -Force
  }
  if ($IncludeServer) {
    $srv = Join-Path $root "server.js"
    if (-not (Test-Path -LiteralPath $srv)) { throw "server.js fehlt" }
    Copy-Item -LiteralPath $srv -Destination (Join-Path $stage "server.js")
  }

  $files = @()
  Get-ChildItem -LiteralPath $stage -Recurse -File | Sort-Object FullName | ForEach-Object {
    $rel = $_.FullName.Substring($stage.Length + 1).Replace("\", "/")
    if ($rel -ne "manifest.json") {
      $files += [ordered]@{ path = $rel; sha256 = (Get-FileHash -LiteralPath $_.FullName -Algorithm SHA256).Hash.ToLower() }
    }
  }

  $manifest = [ordered]@{
    version = $version
    notes = "Update auf Version $version"
    files = @($files)
  }
  # Wichtig: UTF-8 ohne BOM schreiben (Set-Content -Encoding UTF8 fügt in PS 5.1 ein BOM ein)
  $manifestPath = Join-Path $stage "manifest.json"
  $json = $manifest | ConvertTo-Json -Depth 5
  [System.IO.File]::WriteAllText($manifestPath, $json, (New-Object System.Text.UTF8Encoding($false)))

  if (Test-Path -LiteralPath $Out) { Remove-Item -LiteralPath $Out -Force }
  $outFull = [System.IO.Path]::GetFullPath($Out)
  $outDir = Split-Path -Parent $outFull
  if ($outDir -and -not (Test-Path -LiteralPath $outDir)) { New-Item -ItemType Directory -Path $outDir -Force | Out-Null }
  Compress-Archive -Path (Join-Path $stage "*") -DestinationPath $outFull -Force
  Write-Host "Update-Paket erstellt: $outFull (Version $version, $($files.Count) Dateien$([string]::Concat($(if ($IncludeServer) { ', inkl. server.js' })))$(if (-not $IncludeServer) { '' }))"
} finally {
  if (Test-Path -LiteralPath $stage) { Remove-Item -LiteralPath $stage -Recurse -Force -ErrorAction SilentlyContinue }
}
