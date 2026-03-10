# Go Desktop Application - Project Rules

## Project Overview
This is a cross-platform desktop application built with:
- **Backend**: Go 1.21+ with Wails v2 framework
- **Frontend**: React 19, TypeScript, Vite
- **UI Library**: Ant Design 5
- **CSS**: UnoCSS
- **Package Manager**: pnpm

## Prerequisites
- Go 1.21 or higher
- Node.js 18 or higher
- pnpm 9 or higher
- Wails CLI v2.8+

## Development Commands

### Start Development Server
```bash
wails dev
```
Or use the provided scripts:
- Windows: `dev.bat`
- Unix/macOS: `./dev.sh`

### Build Application
```bash
wails build
```
Or use the provided scripts:
- Windows: `build.bat`
- Unix/macOS: `./build.sh`

### Frontend Commands
```bash
cd frontend
pnpm install     # Install dependencies
pnpm dev         # Start Vite dev server
pnpm build       # Build frontend
pnpm lint        # Run ESLint
pnpm typecheck   # Run TypeScript check
```

### Backend Commands
```bash
go mod tidy      # Tidy Go modules
go test ./...    # Run Go tests
go vet ./...     # Run Go vet
```

### Makefile Commands
```bash
make dev           # Start development server
make build         # Build for current platform
make build-windows # Build for Windows
make build-darwin  # Build for macOS
make build-linux   # Build for Linux
make clean         # Clean build artifacts
make install       # Install dependencies
make test          # Run tests
make lint          # Run linters
make doctor        # Check environment
```

## Project Structure
```
go-desktop/
├── frontend/           # React frontend
│   ├── src/
│   │   ├── components/ # React components
│   │   ├── hooks/      # Custom React hooks
│   │   ├── types/      # TypeScript types
│   │   ├── App.tsx     # Main App component
│   │   └── main.tsx    # Entry point
│   ├── package.json
│   ├── vite.config.ts
│   └── uno.config.ts
├── app.go              # Go backend services
├── main.go             # Application entry point
├── wails.json          # Wails configuration
├── go.mod              # Go modules
└── Makefile            # Build automation
```

## Code Style
- Go: Follow standard Go formatting (gofmt)
- TypeScript/React: ESLint with react-hooks and react-refresh plugins
- CSS: UnoCSS utility classes preferred

## Testing
- Backend: Go standard testing (`go test`)
- Frontend: TypeScript type checking (`pnpm typecheck`)

## Cross-Platform Build
- Windows: `wails build -platform windows/amd64`
- macOS Intel: `wails build -platform darwin/amd64`
- macOS ARM: `wails build -platform darwin/arm64`
- Linux: `wails build -platform linux/amd64`
