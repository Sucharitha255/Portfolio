# PowerShell script to download and extract portable Node.js

$toolsDir = Join-Path $PSScriptRoot ".tools"
if (!(Test-Path $toolsDir)) {
    New-Item -ItemType Directory -Path $toolsDir | Out-Null
    Write-Host "Created .tools directory"
}

$zipPath = Join-Path $toolsDir "node.zip"
$nodeUrl = "https://nodejs.org/dist/v22.12.0/node-v22.12.0-win-x64.zip"

Write-Host "Downloading portable Node.js from $nodeUrl..."
curl.exe -L -o $zipPath $nodeUrl

if (Test-Path $zipPath) {
    Write-Host "Extracting Node.js zip file..."
    # Using tar.exe since it is extremely fast and robust
    cd $toolsDir
    tar.exe -xf node.zip
    Remove-Item node.zip
    Write-Host "Node.js successfully extracted."
} else {
    Write-Error "Failed to download Node.js"
}
