@echo off
title BMW Luxury Python FastAPI REST Server (:3001)
color 0A
echo ===============================================================
echo   BMW LUXURY REST API - PYTHON FASTAPI BACKEND
echo   Port: http://localhost:3001
echo   Swagger Interactive Docs: http://localhost:3001/docs
echo   Health Telemetry: http://localhost:3001/api/health
echo ===============================================================
echo.

cd /d "%~dp0"
python server/main.py
pause
