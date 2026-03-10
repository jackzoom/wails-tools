@echo off
echo Building Go Desktop Application...

echo Checking prerequisites...
where go >nul 2>nul
if %errorlevel% neq 0 (
    echo Error: Go is not installed. Please install Go 1.21+
    exit /b 1
)

where node >nul 2>nul
if %errorlevel% neq 0 (
    echo Error: Node.js is not installed. Please install Node.js 18+
    exit /b 1
)

where pnpm >nul 2>nul
if %errorlevel% neq 0 (
    echo Error: pnpm is not installed. Please run: npm install -g pnpm
    exit /b 1
)

where wails >nul 2>nul
if %errorlevel% neq 0 (
    echo Error: Wails CLI is not installed. Please run: go install github.com/wailsapp/wails/v2/cmd/wails@latest
    exit /b 1
)

echo Installing frontend dependencies...
cd frontend
call pnpm install
cd ..

echo Building application...
wails build

echo Build complete!
pause
