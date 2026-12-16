@echo off
title Portfolio & CMS Launcher
cd /d "%~dp0"

if not exist "node_modules" (
  echo Installing dependencies...
  call npm install
)

if exist ".next" (
  rmdir /s /q ".next"
)

echo Starting Portfolio & Admin CMS on http://localhost:3000 ...
start "" cmd /c "timeout /t 3 /nobreak >nul && start http://localhost:3000"
call npm run dev
