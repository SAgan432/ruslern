@echo off
title Push RusLearn to GitHub
cd /d "%~dp0"

echo ========================================
echo   Push RusLearn to GitHub (origin/main)
echo ========================================
echo.

git status -s
echo.

set /p msg="Commit message (or press Enter): "
if "%msg%"=="" set msg=Update RusLearn project

git add .
git commit -m "%msg%"
git push -u origin main

echo.
if errorlevel 1 goto fail
echo Done! Successfully pushed to GitHub.
pause
exit /b 0

:fail
echo Push failed! Check GitHub login or internet connection.
pause
