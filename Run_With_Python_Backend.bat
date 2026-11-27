@echo off
title BMW Luxury Automotive Platform (Python FastAPI Edition)
color 0B
echo ===============================================================
echo   BMW LUXURY PLATFORM - PYTHON FASTAPI STACK LAUNCHER
echo   Frontend: React 19 (Port 5173)
echo   Backend:  Python FastAPI + SQLite WAL (Port 3001)
echo   API Docs: http://localhost:3001/docs
echo ===============================================================
echo.

cd /d "%~dp0"
node start_standalone.js --python
pause
