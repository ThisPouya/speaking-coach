# Downloads only the four tinyasr files this app needs (pinned commit) into .\asr
$base = "https://raw.githubusercontent.com/dkaraush/tinyasr/39021c5372df3d311c9968583c60331e03ab097b"
Set-Location $PSScriptRoot
New-Item -ItemType Directory -Force asr | Out-Null
foreach ($f in "web/tinyasr.wasm", "models/en-ru-uk.tzf.gz", "models/silero_vad.onnx.gz", "models/tinypar.tpar.gz") {
    $name = Split-Path $f -Leaf
    if (Test-Path "asr/$name") { Write-Host "ok: $name"; continue }
    Write-Host "downloading: $name"
    curl.exe -fL --retry 5 --retry-all-errors -o "asr/$name.part" "$base/$f"
    if ($LASTEXITCODE -ne 0) { Write-Host "Download failed: $name" -ForegroundColor Red; exit 1 }
    Move-Item -Force "asr/$name.part" "asr/$name"
}
