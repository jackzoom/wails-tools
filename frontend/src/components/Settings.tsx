import { Card, Switch, Divider, Typography, Space, Button, message } from 'antd'

const { Title, Text } = Typography

interface SettingsProps {
  isDark: boolean
  toggleTheme: () => void
}

declare global {
  interface Window {
    go: {
      main: {
        App: {
          SetWindowTitle: (title: string) => Promise<void>
          CenterWindow: () => Promise<void>
          ToggleMaximize: () => Promise<void>
          IsWindowMaximized: () => Promise<boolean>
        }
      }
    }
  }
}

function Settings({ isDark, toggleTheme }: SettingsProps) {
  const handleCenterWindow = async () => {
    await window.go.main.App.CenterWindow()
    message.success('Window centered')
  }

  const handleToggleMaximize = async () => {
    await window.go.main.App.ToggleMaximize()
    const isMaximized = await window.go.main.App.IsWindowMaximized()
    message.info(isMaximized ? 'Window maximized' : 'Window restored')
  }

  return (
    <Card className="h-full">
      <Title level={4} className="mb-6">
        Settings
      </Title>

      <div className="mb-6">
        <div className="flex-between mb-4">
          <Space direction="vertical" size={0}>
            <Text strong>Dark Mode</Text>
            <Text type="secondary">Toggle between light and dark theme</Text>
          </Space>
          <Switch checked={isDark} onChange={toggleTheme} />
        </div>
      </div>

      <Divider />

      <Title level={5} className="mb-4">
        Window Controls
      </Title>

      <Space wrap>
        <Button onClick={handleCenterWindow}>Center Window</Button>
        <Button onClick={handleToggleMaximize}>Toggle Maximize</Button>
      </Space>

      <Divider />

      <Title level={5} className="mb-4">
        About
      </Title>

      <Text type="secondary">
        This is a cross-platform desktop application built with Wails, React 19, TypeScript, Ant
        Design, and UnoCSS.
      </Text>
    </Card>
  )
}

export default Settings
