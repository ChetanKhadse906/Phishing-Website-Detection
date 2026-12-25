# PhishGuard PowerShell Launcher
Write-Host "========================================================" -ForegroundColor Cyan
Write-Host "       Starting PhishGuard All-In-One Launcher         " -ForegroundColor Green
Write-Host "========================================================" -ForegroundColor Cyan

$rootDir = $PSScriptRoot

Write-Host "`n[1/3] Starting Python ML Microservice on port 5000..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "[System.Console]::Title='PhishGuard - ML Service (Port 5000)'; & '$rootDir\ml_service\.venv\Scripts\python.exe' app.py" -WorkingDirectory "$rootDir\ml_service"

Start-Sleep -Seconds 2

Write-Host "[2/3] Starting Node.js Express Backend on port 4000..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "[System.Console]::Title='PhishGuard - Backend API (Port 4000)'; node server.js" -WorkingDirectory "$rootDir\backend"

Start-Sleep -Seconds 2

Write-Host "[3/3] Starting Vite React Frontend on port 5173..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "[System.Console]::Title='PhishGuard - Frontend UI (Port 5173)'; npm run dev" -WorkingDirectory "$rootDir\frontend"

Write-Host "`n========================================================" -ForegroundColor Cyan
Write-Host " All 3 PhishGuard services have been launched!" -ForegroundColor Green
Write-Host " - Frontend UI:  http://localhost:5173" -ForegroundColor White
Write-Host " - Backend API:  http://localhost:4000/api" -ForegroundColor White
Write-Host " - ML Service:   http://127.0.0.1:5000" -ForegroundColor White
Write-Host "========================================================`n" -ForegroundColor Cyan
