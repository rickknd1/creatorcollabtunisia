@echo off
echo ====================================
echo   CreatorCollab Tunisia - Demo
echo ====================================
echo.
cd /d "%~dp0"
if not exist node_modules (
  echo Installation des dependances...
  call npm install
)
echo.
echo Ouverture du navigateur...
start http://localhost:5173
echo.
echo Lancement du serveur Vite (Ctrl+C pour arreter)...
call npm run dev
pause
