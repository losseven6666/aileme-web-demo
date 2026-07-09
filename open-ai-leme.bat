@echo off
cd /d "%~dp0"

if not exist node_modules (
  echo Installing dependencies. This may take a few minutes...
  npm.cmd install --cache .\.npm-cache
)

start "AIleme local server" cmd /k "npm.cmd run dev -- --host 127.0.0.1 --port 5173"
timeout /t 5 /nobreak >nul
start "" "http://127.0.0.1:5173/"
