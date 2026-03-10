# Go 桌面应用

一个使用 Go、React 19、TypeScript、Ant Design 和 UnoCSS 构建的现代跨平台桌面应用程序。

## 📋 项目概述

该应用程序结合了 Go 后端的强大功能和现代 React 前端，在 Windows、macOS 和 Linux 上创建原生桌面体验。

### 🛠️ 技术栈

| 类别 | 技术 | 版本 |
|----------|------------|---------|
| **后端** | Go | 1.21+ |
| **框架** | Wails | v2.8.0 |
| **前端** | React | 19+ |
| **语言** | TypeScript | 5.6+ |
| **构建工具** | Vite | 5.4+ |
| **UI 库** | Ant Design | 5.21+ |
| **CSS 解决方案** | UnoCSS | 0.63+ |
| **包管理器** | pnpm | 9+ |

## 🚀 开始使用

### 前提条件

在开始之前，请确保安装了以下软件：

- **Go**：[下载 Go 1.21+](https://go.dev/dl/)
- **Node.js**：[下载 Node.js 18+](https://nodejs.org/)
- **pnpm**：使用 `npm install -g pnpm` 安装
- **Wails CLI**：使用 `go install github.com/wailsapp/wails/v2/cmd/wails@latest` 安装

### 安装步骤

1. **克隆仓库**（如果尚未完成）：
   ```bash
   git clone <repository-url>
   cd go-desktop
   ```

2. **安装依赖**：
   ```bash
   # 安装 Go 依赖
   go mod tidy
   
   # 安装前端依赖
   cd frontend
   pnpm install
   cd ..
   ```

## 🔧 开发工作流程

### 启动开发服务器

**选项 1：直接使用 Wails CLI**
```bash
wails dev
```

**选项 2：使用平台特定脚本**
- Windows：`dev.bat`
- macOS/Linux：`./dev.sh`

**选项 3：使用 Makefile**
```bash
make dev
```

### 开发流程

1. **后端开发**：
   - 修改根目录下的文件（`app.go`、`main.go` 等）
   - 遵循 Go 标准编码规范
   - 运行后端测试：`go test -v ./...`
   - 运行 Go vet：`go vet ./...`

2. **前端开发**：
   - 修改 `frontend/src` 目录下的文件
   - 遵循 React 和 TypeScript 最佳实践
   - 运行前端代码检查：`cd frontend && pnpm lint`
   - 运行 TypeScript 类型检查：`cd frontend && pnpm typecheck`

3. **实时重载**：
   - 后端和前端的更改都会被自动检测并重新加载
   - 应用窗口会刷新以反映更改

## 📦 构建应用程序

### 为当前平台构建

**选项 1：直接使用 Wails CLI**
```bash
wails build
```

**选项 2：使用平台特定脚本**
- Windows：`build.bat`
- macOS/Linux：`./build.sh`

**选项 3：使用 Makefile**
```bash
make build
```

### 跨平台构建

**为特定平台构建**：
```bash
# Windows
make build-windows
wails build -platform windows/amd64

# macOS (Intel)
wails build -platform darwin/amd64

# macOS (Apple Silicon)
wails build -platform darwin/arm64

# Linux
make build-linux
wails build -platform linux/amd64
```

**为所有平台构建**：
```bash
make build-all
```

## 🧪 测试

### 后端测试
```bash
go test -v ./...
```

### 前端测试
```bash
cd frontend
pnpm typecheck   # TypeScript 类型检查
pnpm lint        # ESLint 验证
```

## 📁 项目结构

```
go-desktop/
├── frontend/                    # 前端应用
│   ├── src/
│   │   ├── components/          # React 组件
│   │   │   ├── FileExplorer.tsx # 文件管理组件
│   │   │   ├── Notifications.tsx # 系统通知
│   │   │   ├── Settings.tsx     # 应用设置
│   │   │   ├── SystemInfo.tsx   # 系统信息显示
│   │   │   └── index.ts         # 组件导出
│   │   ├── hooks/               # 自定义 React Hooks
│   │   │   ├── useTheme.ts      # 主题管理
│   │   │   ├── useWindowEvents.ts # 窗口事件处理
│   │   │   └── index.ts         # Hooks 导出
│   │   ├── types/               # TypeScript 类型定义
│   │   │   └── wails.d.ts       # Wails API 类型
│   │   ├── App.tsx              # 主应用组件
│   │   ├── main.tsx             # 应用入口点
│   │   ├── main.css             # 全局 CSS
│   │   └── App.css              # 应用特定 CSS
│   ├── .gitignore              # 前端 Git 忽略规则
│   ├── eslint.config.js        # ESLint 配置
│   ├── index.html              # HTML 模板
│   ├── package.json            # 前端依赖
│   ├── tsconfig.json           # TypeScript 配置
│   ├── tsconfig.node.json      # TypeScript Node 配置
│   ├── uno.config.ts           # UnoCSS 配置
│   └── vite.config.ts          # Vite 配置
├── .gitignore                  # 项目 Git 忽略规则
├── Makefile                    # 构建自动化
├── app.go                      # 后端应用逻辑
├── app_test.go                 # 后端测试
├── build.bat                   # Windows 构建脚本
├── build.sh                    # Unix 构建脚本
├── context.go                  # 上下文工具
├── dev.bat                     # Windows 开发脚本
├── dev.sh                      # Unix 开发脚本
├── go.mod                      # Go 模块定义
├── main.go                     # 应用入口点
└── wails.json                  # Wails 配置
```

## 🎨 代码风格

- **Go**：遵循标准 Go 格式（使用 `gofmt`）
- **TypeScript/React**：遵守 `frontend/eslint.config.js` 中定义的 ESLint 规则
- **CSS**：尽可能使用 UnoCSS 工具类
- **命名约定**：变量/函数使用 camelCase，组件/类使用 PascalCase

## 🌐 跨平台兼容性

### Windows
- 构建为原生 `.exe` 文件
- 使用 WebView2 进行渲染
- 支持 Windows 10/11

### macOS
- 构建为 `.app` 应用包
- 使用原生 WebKit 进行渲染
- 支持 Intel (amd64) 和 Apple Silicon (arm64)

### Linux
- 构建为 AppImage
- 使用 WebKitGTK 进行渲染
- 支持主流 Linux 发行版

## 📝 Makefile 命令

```bash
make dev           # 启动开发服务器
make build         # 为当前平台构建
make build-windows # 为 Windows 构建
make build-darwin  # 为 macOS 构建
make build-linux   # 为 Linux 构建
make build-all     # 为所有平台构建
make clean         # 清理构建产物
make install       # 安装依赖
make install-wails # 安装 Wails CLI
make test          # 运行后端测试
make test-frontend # 运行前端测试
make lint          # 运行代码检查
make lint-fix      # 修复代码检查问题
make typecheck     # 运行 TypeScript 类型检查
make doctor        # 检查开发环境
make generate      # 生成 Wails 绑定
```

## 🆘 故障排除

### 常见问题

1. **Wails CLI 未找到**：
   ```bash
   go install github.com/wailsapp/wails/v2/cmd/wails@latest
   ```

2. **Node.js 版本过旧**：
   - 从 [nodejs.org](https://nodejs.org/) 下载最新的 LTS 版本

3. **pnpm 未安装**：
   ```bash
   npm install -g pnpm
   ```

4. **构建失败**：
   ```bash
   make clean
   make install
   make build
   ```

## 📄 许可证

[MIT 许可证](LICENSE)

## 🤝 贡献

欢迎贡献！请随时提交 Pull Request。

## 📞 支持

如有问题或疑问，请在 GitHub 上打开 [issue](https://github.com/your-username/go-desktop/issues)。

---

**使用 Go 和 React 构建，充满❤️**