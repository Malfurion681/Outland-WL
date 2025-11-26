@echo off
cd /d C:\Users\Admin\Desktop\site

:loop
git add -A
git commit -m "Auto-update from Firebase Studio" >nul 2>&1
git push origin main >nul 2>&1

timeout /t 10 >nul
goto loop
