import { useState, useEffect } from 'react'
import { ConfigProvider, theme, Layout, Menu, Typography, Space, Button, message } from 'antd'
import {
  FolderOutlined,
  FileOutlined,
  SettingOutlined,
  InfoCircleOutlined,
  BellOutlined,
} from '@ant-design/icons'
import type { MenuProps } from 'antd'
import FileExplorer from './components/FileExplorer'
import SystemInfo from './components/SystemInfo'
import Settings from './components/Settings'
import Notifications from './components/Notifications'
import { useTheme } from './hooks/useTheme'
import { useWindowEvents } from './hooks/useWindowEvents'
import './App.css'

const { Header, Sider, Content } = Layout
const { Title } = Typography

type MenuItem = Required<MenuProps>['items'][number]

const menuItems: MenuItem[] = [
  {
    key: 'files',
    icon: <FolderOutlined />,
    label: '文件管理',
  },
  {
    key: 'notifications',
    icon: <BellOutlined />,
    label: '系统通知',
  },
  {
    key: 'settings',
    icon: <SettingOutlined />,
    label: '设置',
  },
  {
    key: 'info',
    icon: <InfoCircleOutlined />,
    label: '系统信息',
  },
]

function App() {
  const [currentMenu, setCurrentMenu] = useState('files')
  const { isDark, toggleTheme } = useTheme()
  const [collapsed, setCollapsed] = useState(false)
  const [messageApi, contextHolder] = message.useMessage()

  useWindowEvents()

  useEffect(() => {
    const handleNotification = (data: { title: string; message: string }) => {
      messageApi.info({
        content: `${data.title}: ${data.message}`,
        duration: 3,
      })
    }

    window.addEventListener('notification', handleNotification as EventListener)
    return () => {
      window.removeEventListener('notification', handleNotification as EventListener)
    }
  }, [messageApi])

  const handleMenuClick: MenuProps['onClick'] = (e) => {
    setCurrentMenu(e.key)
  }

  const renderContent = () => {
    switch (currentMenu) {
      case 'files':
        return <FileExplorer />
      case 'notifications':
        return <Notifications />
      case 'settings':
        return <Settings isDark={isDark} toggleTheme={toggleTheme} />
      case 'info':
        return <SystemInfo />
      default:
        return <FileExplorer />
    }
  }

  return (
    <ConfigProvider
      theme={{
        algorithm: isDark ? theme.darkAlgorithm : theme.defaultAlgorithm,
        token: {
          colorPrimary: '#1677ff',
          borderRadius: 6,
        },
      }}
    >
      {contextHolder}
      <Layout className="h-full w-full">
        <Sider
          collapsible
          collapsed={collapsed}
          onCollapse={setCollapsed}
          theme={isDark ? 'dark' : 'light'}
          className="overflow-auto"
          style={{
            height: '100vh',
            position: 'fixed',
            left: 0,
            top: 0,
            bottom: 0,
          }}
        >
          <div className="flex-center h-16 m-4">
            <Title level={4} className="!m-0 !text-inherit">
              {collapsed ? 'GD' : 'Go Desktop'}
            </Title>
          </div>
          <Menu
            theme={isDark ? 'dark' : 'light'}
            mode="inline"
            selectedKeys={[currentMenu]}
            items={menuItems}
            onClick={handleMenuClick}
          />
        </Sider>
        <Layout style={{ marginLeft: collapsed ? 80 : 200, transition: 'margin-left 0.2s' }}>
          <Header
            className="flex-between px-6"
            style={{
              background: isDark ? '#141414' : '#fff',
              borderBottom: `1px solid ${isDark ? '#303030' : '#f0f0f0'}`,
            }}
          >
            <Space>
              <Title level={4} className="!m-0">
                {menuItems.find((item) => item?.key === currentMenu)?.label as string}
              </Title>
            </Space>
            <Space>
              <Button onClick={toggleTheme}>
                {isDark ? '🌞 浅色模式' : '🌙 深色模式'}
              </Button>
            </Space>
          </Header>
          <Content
            className="p-6"
            style={{
              background: isDark ? '#1f1f1f' : '#f5f5f5',
              overflow: 'auto',
              height: 'calc(100vh - 64px)',
            }}
          >
            {renderContent()}
          </Content>
        </Layout>
      </Layout>
    </ConfigProvider>
  )
}

export default App
