package main

import (
	"context"
	"encoding/json"
	"fmt"
	"io"
	"os"
	"path/filepath"
	"runtime"
	"time"

	"github.com/wailsapp/wails/v2/pkg/runtime"
)

type App struct {
	ctx context.Context
}

type FileInfo struct {
	Name    string `json:"name"`
	Path    string `json:"path"`
	IsDir   bool   `json:"isDir"`
	Size    int64  `json:"size"`
	ModTime string `json:"modTime"`
}

type NotificationOptions struct {
	Title   string `json:"title"`
	Message string `json:"message"`
}

func NewApp() *App {
	return &App{}
}

func (a *App) startup(ctx context.Context) {
	a.ctx = ctx
}

func (a *App) shutdown(ctx context.Context) {
}

func (a *App) GetPlatform() string {
	return runtime.Environment(a.ctx).Platform
}

func (a *App) GetOSVersion() string {
	return runtime.Environment(a.ctx).PlatformVersion
}

func (a *App) GetAppVersion() string {
	return "1.0.0"
}

func (a *App) SelectDirectory() (string, error) {
	return runtime.OpenDirectoryDialog(a.ctx, runtime.OpenDialogOptions{
		Title: "Select Directory",
	})
}

func (a *App) SelectFile() (string, error) {
	return runtime.OpenFileDialog(a.ctx, runtime.OpenDialogOptions{
		Title: "Select File",
	})
}

func (a *App) SelectMultipleFiles() ([]string, error) {
	return runtime.OpenMultipleFilesDialog(a.ctx, runtime.OpenDialogOptions{
		Title: "Select Files",
	})
}

func (a *App) SaveFile(defaultFilename string) (string, error) {
	return runtime.SaveFileDialog(a.ctx, runtime.SaveDialogOptions{
		Title:           "Save File",
		DefaultFilename: defaultFilename,
	})
}

func (a *App) ReadFile(path string) (string, error) {
	content, err := os.ReadFile(path)
	if err != nil {
		return "", fmt.Errorf("failed to read file: %w", err)
	}
	return string(content), nil
}

func (a *App) WriteFile(path string, content string) error {
	return os.WriteFile(path, []byte(content), 0644)
}

func (a *App) ListDirectory(path string) ([]FileInfo, error) {
	entries, err := os.ReadDir(path)
	if err != nil {
		return nil, fmt.Errorf("failed to list directory: %w", err)
	}

	var files []FileInfo
	for _, entry := range entries {
		info, err := entry.Info()
		if err != nil {
			continue
		}

		files = append(files, FileInfo{
			Name:    entry.Name(),
			Path:    filepath.Join(path, entry.Name()),
			IsDir:   entry.IsDir(),
			Size:    info.Size(),
			ModTime: info.ModTime().Format(time.RFC3339),
		})
	}

	return files, nil
}

func (a *App) CreateDirectory(path string) error {
	return os.MkdirAll(path, 0755)
}

func (a *App) DeleteFile(path string) error {
	return os.Remove(path)
}

func (a *App) DeleteDirectory(path string) error {
	return os.RemoveAll(path)
}

func (a *App) FileExists(path string) bool {
	_, err := os.Stat(path)
	return !os.IsNotExist(err)
}

func (a *App) CopyFile(src string, dst string) error {
	sourceFile, err := os.Open(src)
	if err != nil {
		return err
	}
	defer sourceFile.Close()

	destFile, err := os.Create(dst)
	if err != nil {
		return err
	}
	defer destFile.Close()

	_, err = io.Copy(destFile, sourceFile)
	return err
}

func (a *App) MoveFile(src string, dst string) error {
	return os.Rename(src, dst)
}

func (a *App) GetHomeDir() (string, error) {
	if runtime.GOOS == "windows" {
		return os.Getenv("USERPROFILE"), nil
	}
	return os.Getenv("HOME"), nil
}

func (a *App) GetDesktopPath() (string, error) {
	home, err := a.GetHomeDir()
	if err != nil {
		return "", err
	}
	return filepath.Join(home, "Desktop"), nil
}

func (a *App) GetDocumentsPath() (string, error) {
	home, err := a.GetHomeDir()
	if err != nil {
		return "", err
	}
	if runtime.GOOS == "windows" {
		return filepath.Join(home, "Documents"), nil
	}
	return filepath.Join(home, "Documents"), nil
}

func (a *App) GetDownloadsPath() (string, error) {
	home, err := a.GetHomeDir()
	if err != nil {
		return "", err
	}
	return filepath.Join(home, "Downloads"), nil
}

func (a *App) ShowNotification(options NotificationOptions) error {
	return runtime.EventsEmit(a.ctx, "notification", options)
}

func (a *App) ShowMessageDialog(title string, message string) (string, error) {
	return runtime.MessageDialog(a.ctx, runtime.MessageDialogOptions{
		Title:   title,
		Message: message,
	})
}

func (a *App) ShowConfirmDialog(title string, message string) (bool, error) {
	result, err := runtime.MessageDialog(a.ctx, runtime.MessageDialogOptions{
		Title:         title,
		Message:       message,
		Buttons:       []string{"Yes", "No"},
		DefaultButton: "Yes",
		CancelButton:  "No",
	})
	return result == "Yes", err
}

func (a *App) OpenInBrowser(url string) error {
	return runtime.BrowserOpenURL(a.ctx, url)
}

func (a *App) SetWindowTitle(title string) {
	runtime.WindowSetTitle(a.ctx, title)
}

func (a *App) GetWindowSize() (int, int) {
	return runtime.WindowGetSize(a.ctx)
}

func (a *App) SetWindowSize(width int, height int) {
	runtime.WindowSetSize(a.ctx, width, height)
}

func (a *App) MinimizeWindow() {
	runtime.WindowMinimise(a.ctx)
}

func (a *App) MaximizeWindow() {
	runtime.WindowMaximise(a.ctx)
}

func (a *App) RestoreWindow() {
	runtime.WindowRestore(a.ctx)
}

func (a *App) ToggleMaximize() {
	if runtime.WindowIsMaximised(a.ctx) {
		runtime.WindowRestore(a.ctx)
	} else {
		runtime.WindowMaximise(a.ctx)
	}
}

func (a *App) IsWindowMaximized() bool {
	return runtime.WindowIsMaximised(a.ctx)
}

func (a *App) CenterWindow() {
	runtime.WindowCenter(a.ctx)
}

func (a *App) SetWindowPosition(x int, y int) {
	runtime.WindowSetPosition(a.ctx, x, y)
}

func (a *App) GetWindowPosition() (int, int) {
	return runtime.WindowGetPosition(a.ctx)
}

func (a *App) ExecuteCommand(cmd string, args []string) (string, error) {
	return "", fmt.Errorf("command execution not implemented for security reasons")
}

func (a *App) ParseJSON(data string) (interface{}, error) {
	var result interface{}
	err := json.Unmarshal([]byte(data), &result)
	return result, err
}

func (a *App) StringifyJSON(data interface{}) (string, error) {
	bytes, err := json.Marshal(data)
	if err != nil {
		return "", err
	}
	return string(bytes), nil
}

func (a *App) EmitEvent(eventName string, data interface{}) {
	runtime.EventsEmit(a.ctx, eventName, data)
}

func (a *App) LogInfo(message string) {
	runtime.LogInfo(a.ctx, message)
}

func (a *App) LogError(message string) {
	runtime.LogError(a.ctx, message)
}

func (a *App) LogWarning(message string) {
	runtime.LogWarning(a.ctx, message)
}
