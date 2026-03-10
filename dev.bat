@echo off
echo Starting Development Server...

echo Checking prerequisites...
where wails >nul 2>nul
if %errorlevel% neq 0 (
    echo Error: Wails CLI is not installed
    exit /b 1
)

cd frontend
call pnpm install
cd ..

echo Starting Wails dev mode...
wails dev

pause
