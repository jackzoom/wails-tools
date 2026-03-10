#!/bin/bash

echo "Building Go Desktop Application..."

echo "Checking prerequisites..."
command -v go >/dev/null 2>&1 || { echo "Error: Go is not installed. Please install Go 1.21+"; exit 1; }
command -v node >/dev/null 2>&1 || { echo "Error: Node.js is not installed. Please install Node.js 18+"; exit 1; }
command -v pnpm >/dev/null 2>&1 || { echo "Error: pnpm is not installed. Please run: npm install -g pnpm"; exit 1; }
command -v wails >/dev/null 2>&1 || { echo "Error: Wails CLI is not installed. Please run: go install github.com/wailsapp/wails/v2/cmd/wails@latest"; exit 1; }

echo "Installing frontend dependencies..."
cd frontend
pnpm install
cd ..

echo "Building application..."
wails build

echo "Build complete!"
