#!/bin/bash

echo "Starting Development Server..."

command -v wails >/dev/null 2>&1 || { echo "Error: Wails CLI is not installed"; exit 1; }

cd frontend
pnpm install
cd ..

echo "Starting Wails dev mode..."
wails dev
