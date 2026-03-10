package main

import (
	"os"
	"path/filepath"
	"testing"
)

func TestNewApp(t *testing.T) {
	app := NewApp()
	if app == nil {
		t.Error("NewApp() returned nil")
	}
}

func TestGetAppVersion(t *testing.T) {
	app := NewApp()
	app.ctx = context.Background()

	version := app.GetAppVersion()
	if version == "" {
		t.Error("GetAppVersion() returned empty string")
	}
}

func TestFileExists(t *testing.T) {
	app := NewApp()
	app.ctx = context.Background()

	tempFile := filepath.Join(os.TempDir(), "test_file.txt")
	os.WriteFile(tempFile, []byte("test"), 0644)
	defer os.Remove(tempFile)

	if !app.FileExists(tempFile) {
		t.Error("FileExists() returned false for existing file")
	}

	if app.FileExists("/nonexistent/file.txt") {
		t.Error("FileExists() returned true for non-existing file")
	}
}

func TestReadAndWriteFile(t *testing.T) {
	app := NewApp()
	app.ctx = context.Background()

	tempFile := filepath.Join(os.TempDir(), "test_rw.txt")
	content := "Hello, World!"

	err := app.WriteFile(tempFile, content)
	if err != nil {
		t.Errorf("WriteFile() error: %v", err)
	}
	defer os.Remove(tempFile)

	readContent, err := app.ReadFile(tempFile)
	if err != nil {
		t.Errorf("ReadFile() error: %v", err)
	}

	if readContent != content {
		t.Errorf("ReadFile() content mismatch: got %q, want %q", readContent, content)
	}
}

func TestCreateAndDeleteDirectory(t *testing.T) {
	app := NewApp()
	app.ctx = context.Background()

	tempDir := filepath.Join(os.TempDir(), "test_dir")

	err := app.CreateDirectory(tempDir)
	if err != nil {
		t.Errorf("CreateDirectory() error: %v", err)
	}

	if !app.FileExists(tempDir) {
		t.Error("CreateDirectory() did not create directory")
	}

	err = app.DeleteDirectory(tempDir)
	if err != nil {
		t.Errorf("DeleteDirectory() error: %v", err)
	}

	if app.FileExists(tempDir) {
		t.Error("DeleteDirectory() did not delete directory")
	}
}

func TestParseJSON(t *testing.T) {
	app := NewApp()
	app.ctx = context.Background()

	jsonStr := `{"name": "test", "value": 123}`

	result, err := app.ParseJSON(jsonStr)
	if err != nil {
		t.Errorf("ParseJSON() error: %v", err)
	}

	if result == nil {
		t.Error("ParseJSON() returned nil")
	}
}

func TestStringifyJSON(t *testing.T) {
	app := NewApp()
	app.ctx = context.Background()

	data := map[string]interface{}{
		"name":  "test",
		"value": 123,
	}

	result, err := app.StringifyJSON(data)
	if err != nil {
		t.Errorf("StringifyJSON() error: %v", err)
	}

	if result == "" {
		t.Error("StringifyJSON() returned empty string")
	}
}
