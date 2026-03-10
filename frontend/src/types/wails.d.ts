export interface FileInfo {
  name: string
  path: string
  isDir: boolean
  size: number
  modTime: string
}

export interface NotificationOptions {
  title: string
  message: string
}

export interface WindowSize {
  width: number
  height: number
}

export interface EnvironmentInfo {
  platform: string
  osVersion: string
  appVersion: string
}

export interface App {
  GetPlatform(): Promise<string>
  GetOSVersion(): Promise<string>
  GetAppVersion(): Promise<string>
  SelectDirectory(): Promise<string>
  SelectFile(): Promise<string>
  SelectMultipleFiles(): Promise<string[]>
  SaveFile(defaultFilename: string): Promise<string>
  ReadFile(path: string): Promise<string>
  WriteFile(path: string, content: string): Promise<void>
  ListDirectory(path: string): Promise<FileInfo[]>
  CreateDirectory(path: string): Promise<void>
  DeleteFile(path: string): Promise<void>
  DeleteDirectory(path: string): Promise<void>
  FileExists(path: string): Promise<boolean>
  CopyFile(src: string, dst: string): Promise<void>
  MoveFile(src: string, dst: string): Promise<void>
  GetHomeDir(): Promise<string>
  GetDesktopPath(): Promise<string>
  GetDocumentsPath(): Promise<string>
  GetDownloadsPath(): Promise<string>
  ShowNotification(options: NotificationOptions): Promise<void>
  ShowMessageDialog(title: string, message: string): Promise<string>
  ShowConfirmDialog(title: string, message: string): Promise<boolean>
  OpenInBrowser(url: string): Promise<void>
  SetWindowTitle(title: string): Promise<void>
  GetWindowSize(): Promise<[number, number]>
  SetWindowSize(width: number, height: number): Promise<void>
  MinimizeWindow(): Promise<void>
  MaximizeWindow(): Promise<void>
  RestoreWindow(): Promise<void>
  ToggleMaximize(): Promise<void>
  IsWindowMaximized(): Promise<boolean>
  CenterWindow(): Promise<void>
  SetWindowPosition(x: number, y: number): Promise<void>
  GetWindowPosition(): Promise<[number, number]>
  ParseJSON(data: string): Promise<unknown>
  StringifyJSON(data: unknown): Promise<string>
  EmitEvent(eventName: string, data: unknown): Promise<void>
  LogInfo(message: string): Promise<void>
  LogError(message: string): Promise<void>
  LogWarning(message: string): Promise<void>
}

declare global {
  interface Window {
    go: {
      main: {
        App: App
      }
    }
    runtime: {
      EventsEmit(eventName: string, ...data: unknown[]): void
      EventsOn(eventName: string, callback: (...data: unknown[]) => void): void
      EventsOff(eventName: string): void
      LogInfo(message: string): void
      LogError(message: string): void
      LogWarning(message: string): void
    }
  }
}

export {}
