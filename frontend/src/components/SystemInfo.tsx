import { useState, useEffect } from 'react'
import { Card, Descriptions, Tag, Spin, Typography } from 'antd'

const { Title } = Typography

interface SystemInfo {
  platform: string
  osVersion: string
  appVersion: string
  windowSize: { width: number; height: number }
}

declare global {
  interface Window {
    go: {
      main: {
        App: {
          GetPlatform: () => Promise<string>
          GetOSVersion: () => Promise<string>
          GetAppVersion: () => Promise<string>
          GetWindowSize: () => Promise<[number, number]>
        }
      }
    }
  }
}

function SystemInfo() {
  const [loading, setLoading] = useState(true)
  const [info, setInfo] = useState<SystemInfo>({
    platform: '',
    osVersion: '',
    appVersion: '',
    windowSize: { width: 0, height: 0 },
  })

  useEffect(() => {
    loadSystemInfo()
  }, [])

  const loadSystemInfo = async () => {
    try {
      const [platform, osVersion, appVersion, windowSize] = await Promise.all([
        window.go.main.App.GetPlatform(),
        window.go.main.App.GetOSVersion(),
        window.go.main.App.GetAppVersion(),
        window.go.main.App.GetWindowSize(),
      ])

      setInfo({
        platform,
        osVersion,
        appVersion,
        windowSize: { width: windowSize[0], height: windowSize[1] },
      })
    } catch (error) {
      console.error('Failed to load system info:', error)
    } finally {
      setLoading(false)
    }
  }

  const getPlatformIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'windows':
        return '🪟'
      case 'darwin':
        return '🍎'
      case 'linux':
        return '🐧'
      default:
        return '💻'
    }
  }

  if (loading) {
    return (
      <Card className="h-full flex-center">
        <Spin size="large" />
      </Card>
    )
  }

  return (
    <Card className="h-full">
      <Title level={4} className="mb-6">
        System Information
      </Title>
      <Descriptions bordered column={1} labelStyle={{ width: 150 }}>
        <Descriptions.Item label="Platform">
          <Tag color="blue">
            {getPlatformIcon(info.platform)} {info.platform}
          </Tag>
        </Descriptions.Item>
        <Descriptions.Item label="OS Version">{info.osVersion}</Descriptions.Item>
        <Descriptions.Item label="App Version">
          <Tag color="green">v{info.appVersion}</Tag>
        </Descriptions.Item>
        <Descriptions.Item label="Window Size">
          {info.windowSize.width} x {info.windowSize.height}
        </Descriptions.Item>
        <Descriptions.Item label="Runtime">
          <Tag color="purple">Wails v2</Tag>
        </Descriptions.Item>
        <Descriptions.Item label="Frontend">
          <Tag color="orange">React 19 + TypeScript</Tag>
        </Descriptions.Item>
        <Descriptions.Item label="UI Framework">
          <Tag color="cyan">Ant Design 5</Tag>
        </Descriptions.Item>
        <Descriptions.Item label="CSS Engine">
          <Tag color="pink">UnoCSS</Tag>
        </Descriptions.Item>
      </Descriptions>
    </Card>
  )
}

export default SystemInfo
