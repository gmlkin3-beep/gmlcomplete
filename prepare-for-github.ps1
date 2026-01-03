# Deployment Script for GitHub

Write-Host "Preparing project for GitHub..." -ForegroundColor Cyan

# Check for large files (>100MB)
Write-Host "`nChecking for large files..." -ForegroundColor Yellow
Get-ChildItem -Path . -Recurse -File | Where-Object { $_.Length -gt 100MB } | ForEach-Object {
    Write-Host "Warning: Large file found: $($_.FullName) - {0:N2} MB" -f ($_.Length/1MB) -ForegroundColor Red
}

# Remove node_modules recursively
Write-Host "`nRemoving node_modules folders..." -ForegroundColor Yellow
Get-ChildItem -Path . -Recurse -Directory -Filter "node_modules" | ForEach-Object {
    Write-Host "Removing: $($_.FullName)"
    Remove-Item -Path $_.FullName -Recurse -Force -ErrorAction SilentlyContinue
}

# Remove package-lock.json from deploy folder if exists
if (Test-Path "deploy\package-lock.json") {
    Remove-Item -Path "deploy\package-lock.json" -Force
}

Write-Host "`nProject is ready for GitHub!" -ForegroundColor Green
Write-Host "Steps to deploy:" -ForegroundColor Cyan
Write-Host "1. Run: git init" -ForegroundColor Yellow
Write-Host "2. Run: git add ." -ForegroundColor Yellow
Write-Host "3. Run: git commit -m '"Initial commit"'" -ForegroundColor Yellow
Write-Host "4. Create repo on GitHub and push" -ForegroundColor Yellow
