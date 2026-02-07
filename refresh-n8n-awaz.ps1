# PowerShell script to clean, build, deploy, and restart n8n with the latest custom Awaz node
# Save as refresh-n8n-awaz.ps1 and run in PowerShell

# Configuration
$projectPath = "d:\personal\projects\n8n_projects\awaaz"
$dockerN8nVolume = "D:\projects\n8n_backup"
$n8nCustomDir = "$dockerN8nVolume\custom\n8n-nodes-awaz"
$n8nHome = $dockerN8nVolume

Write-Host "=== n8n Awaz Node Deployment Script ===" -ForegroundColor Green

# Stop all n8n processes
Write-Host "`nStopping n8n processes..." -ForegroundColor Yellow
Get-Process n8n -ErrorAction SilentlyContinue | Stop-Process -Force
Get-Process node -ErrorAction SilentlyContinue | Where-Object { $_.ProcessName -eq "node" } | Stop-Process -Force -ErrorAction SilentlyContinue
Write-Host "n8n processes stopped." -ForegroundColor Green

# Clear n8n cache
Write-Host "`nClearing n8n cache..." -ForegroundColor Yellow
Remove-Item -Path "$n8nHome\.n8n" -Recurse -Force -ErrorAction SilentlyContinue
Remove-Item -Path "$n8nHome\nodes" -Recurse -Force -ErrorAction SilentlyContinue
Write-Host "n8n cache cleared." -ForegroundColor Green

# Build the project
Write-Host "`nBuilding Awaz node package..." -ForegroundColor Yellow
cd $projectPath
npm run build
if ($LASTEXITCODE -ne 0) {
    Write-Host "Build failed!" -ForegroundColor Red
    exit 1
}
Write-Host "Build completed successfully." -ForegroundColor Green

# Create custom directory if it doesn't exist
Write-Host "`nPreparing custom directory..." -ForegroundColor Yellow
if (-not (Test-Path $n8nCustomDir)) {
    New-Item -ItemType Directory -Path $n8nCustomDir -Force | Out-Null
    Write-Host "Created directory: $n8nCustomDir" -ForegroundColor Green
}

# Clean the custom directory (remove old build)
Write-Host "Cleaning old build..." -ForegroundColor Yellow
Remove-Item -Path "$n8nCustomDir\dist" -Recurse -Force -ErrorAction SilentlyContinue
Remove-Item -Path "$n8nCustomDir\node_modules" -Recurse -Force -ErrorAction SilentlyContinue

# Deploy the build to Docker volume's custom directory
Write-Host "Deploying new build to Docker volume..." -ForegroundColor Yellow
Copy-Item -Path "dist" -Destination "$n8nCustomDir\dist" -Recurse -Force
Copy-Item -Path "package.json" -Destination "$n8nCustomDir\package.json" -Force
Write-Host "Build deployed to $n8nCustomDir" -ForegroundColor Green

# Install dependencies in the custom directory (Docker container will load from here)
Write-Host "`nInstalling dependencies..." -ForegroundColor Yellow
cd $n8nCustomDir
npm install --production
if ($LASTEXITCODE -ne 0) {
    Write-Host "Dependency installation failed!" -ForegroundColor Red
    exit 1
}
Write-Host "Dependencies installed." -ForegroundColor Green

# Verify the dist folder exists and has files
Write-Host "`nVerifying deployment..." -ForegroundColor Yellow
if (Test-Path "$n8nCustomDir\dist\index.js") {
    Write-Host "[OK] dist/index.js found" -ForegroundColor Green
} else {
    Write-Host "[FAIL] dist/index.js NOT found" -ForegroundColor Red
}

if (Test-Path "$n8nCustomDir\dist\nodes\Awaz\Awaz.credentials.js") {
    Write-Host "[OK] Awaz.credentials.js found" -ForegroundColor Green
} else {
    Write-Host "[FAIL] Awaz.credentials.js NOT found" -ForegroundColor Red
}

if (Test-Path "$n8nCustomDir\dist\nodes\Awaz\Awaz.node.js") {
    Write-Host "[OK] Awaz.node.js found" -ForegroundColor Green
} else {
    Write-Host "[FAIL] Awaz.node.js NOT found" -ForegroundColor Red
}

Write-Host "`nRestarting n8n Docker container..." -ForegroundColor Yellow
docker restart n8n
Write-Host "n8n Docker container restarted." -ForegroundColor Green
Write-Host "`nn8n should be accessible at https://zapn8.in in a few moments" -ForegroundColor Cyan

