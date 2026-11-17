@echo off
title OPENLEARN LAB - temporary preview
where cloudflared >nul 2>nul
if errorlevel 1 (
  echo Install cloudflared from Cloudflare before starting a temporary preview.
  pause
  exit /b 1
)
echo This creates a public demo on port 8082 with separate accounts and progress.
echo Vilox calls are available on the private site on port 8080.
choice /C YN /N /M "Start the temporary public demo [Y/N]? "
if errorlevel 2 exit /b 0

powershell -NoProfile -Command "try { $h = Invoke-RestMethod http://localhost:8082/api/health -TimeoutSec 2; if ($h.preview) { exit 0 }; exit 2 } catch { exit 1 }"
if errorlevel 2 (
  echo Port 8082 is occupied by a different server.
  pause
  exit /b 1
)
if errorlevel 1 start "OPENLEARN LAB preview server" powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server\server.ps1" -Port 8082 -Preview -DataPath "%~dp0server\preview-data"

powershell -NoProfile -Command "for ($i=0; $i -lt 12; $i++) { try { if ((Invoke-RestMethod http://localhost:8082/api/health -TimeoutSec 2).preview) { exit 0 } } catch {}; Start-Sleep -Milliseconds 500 }; exit 1"
if errorlevel 1 (
  echo The preview server did not start.
  pause
  exit /b 1
)
cloudflared tunnel --url http://localhost:8082 --http-host-header localhost:8082
pause
