@echo off
title BMW NextGen Luxury Platform
cd /d "C:\Users\saroo\OneDrive\Desktop\BMW Site Project"

echo ===============================================================
echo        BMW NEXTGEN LUXURY AUTOMOTIVE PLATFORM
echo ===============================================================
echo.
echo Starting Backend API Server (Port 3001) and Frontend (Port 5173)...
echo.

where bun >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    bun run start
) else (
    node start_standalone.js
)

pause
