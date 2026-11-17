@echo off
title OPENLEARN LAB server
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server\start-local-ai.ps1"
echo Starting OPENLEARN LAB at http://localhost:8080/ ...
start "" "http://localhost:8080/"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server\server.ps1" -Port 8080
pause
