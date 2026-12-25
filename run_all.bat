@echo off
title PhishGuard Full Stack Launcher
echo ========================================================
echo        Starting PhishGuard All-In-One Launcher
echo ========================================================
echo.

echo [1/3] Starting Python ML Microservice on port 5000...
echo [2/3] Starting Node.js Express Backend on port 4000...
echo [3/3] Starting Vite React Frontend on port 5173...

powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0run_all.ps1"
echo.
echo  - Frontend UI:  http://localhost:5173
echo  - Backend API:  http://localhost:4000/api
echo  - ML Service:   http://127.0.0.1:5000
echo ========================================================
pause
