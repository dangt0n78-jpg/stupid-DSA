@echo off
chcp 65001 >nul
title CodePTIT DSA Offline — He thong tu on luyen & Cham bai
cd /d "%~dp0"

echo ==============================================================
echo   CodePTIT DSA Offline — 362 Bai tap + Hinh anh + Cham bai
echo ==============================================================
echo.

where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [LOI] Khong tim thay Node.js! Vui long cai dat Node.js tai https://nodejs.org
    pause
    exit /b 1
)

if not exist "node_modules" (
    echo [*] Dang cai dat thu vien lan dau...
    call npm install --no-audit --no-fund
)

if not exist "dist\index.html" (
    echo [*] Dang bien dich giao dien web...
    call npm run build
)

echo [*] Dang khoi dong may chu cham bai tai http://localhost:3000 ...
echo [*] Giu cua so nay mo trong qua trinh lam bai. Nhan Ctrl+C de tat.
echo.

start "" cmd /c "timeout /t 2 /nobreak >nul & start http://localhost:3000"
node server/index.js
pause
