.PHONY: all dev build clean install test lint help

APP_NAME := go-desktop
VERSION := 1.0.0

all: build

dev:
	@echo "Starting development server..."
	wails dev

build:
	@echo "Building application..."
	wails build

build-windows:
	@echo "Building for Windows..."
	wails build -platform windows/amd64

build-darwin:
	@echo "Building for macOS..."
	wails build -platform darwin/amd64
	wails build -platform darwin/arm64

build-linux:
	@echo "Building for Linux..."
	wails build -platform linux/amd64

build-all:
	@echo "Building for all platforms..."
	wails build -platform windows/amd64
	wails build -platform darwin/amd64
	wails build -platform darwin/arm64
	wails build -platform linux/amd64

clean:
	@echo "Cleaning build artifacts..."
	rm -rf build/bin
	rm -rf frontend/dist
	rm -rf frontend/node_modules
	rm -rf frontend/wailsjs

install:
	@echo "Installing dependencies..."
	cd frontend && pnpm install
	go mod download

install-wails:
	@echo "Installing Wails CLI..."
	go install github.com/wailsapp/wails/v2/cmd/wails@latest

test:
	@echo "Running tests..."
	go test -v ./...

test-frontend:
	@echo "Running frontend tests..."
	cd frontend && pnpm test

lint:
	@echo "Running linters..."
	go vet ./...
	cd frontend && pnpm lint

lint-fix:
	@echo "Fixing lint issues..."
	cd frontend && pnpm lint --fix

typecheck:
	@echo "Running TypeScript type check..."
	cd frontend && pnpm typecheck

doctor:
	@echo "Checking environment..."
	@go version || (echo "Go not installed" && exit 1)
	@node --version || (echo "Node.js not installed" && exit 1)
	@pnpm --version || (echo "pnpm not installed" && exit 1)
	@wails version || (echo "Wails not installed" && exit 1)
	@echo "All dependencies installed!"

generate:
	@echo "Generating Wails bindings..."
	wails generate module

help:
	@echo "Available commands:"
	@echo "  make dev           - Start development server"
	@echo "  make build         - Build for current platform"
	@echo "  make build-windows - Build for Windows"
	@echo "  make build-darwin  - Build for macOS"
	@echo "  make build-linux   - Build for Linux"
	@echo "  make build-all     - Build for all platforms"
	@echo "  make clean         - Clean build artifacts"
	@echo "  make install       - Install dependencies"
	@echo "  make install-wails - Install Wails CLI"
	@echo "  make test          - Run Go tests"
	@echo "  make test-frontend - Run frontend tests"
	@echo "  make lint          - Run linters"
	@echo "  make lint-fix      - Fix lint issues"
	@echo "  make typecheck     - Run TypeScript type check"
	@echo "  make doctor        - Check environment"
	@echo "  make generate      - Generate Wails bindings"
