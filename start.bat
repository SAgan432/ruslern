@echo off
chcp 65001 > nul
title РусЛёрн — Автономная образовательная платформа (Офлайн)
echo ========================================================
echo   РусЛёрн — Офлайн-сервер и база данных SQLite
echo   Локальный адрес: http://localhost:3000
echo   Работает полностью без интернета!
echo ========================================================
echo.
cd /d "%~dp0"
if not exist "dist\index.html" (
  echo Сборка фронтенда для автономного запуска...
  call npm run build
)
set PORT=3000
start "" http://localhost:3000
node server/index.js
pause
