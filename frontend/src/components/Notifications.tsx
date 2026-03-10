import { useState } from 'react'
import { Card, Button, Input, Space, Typography, message, List, Tag } from 'antd'
import { BellOutlined, SendOutlined } from '@ant-design/icons'

const { Title, Text } = Typography

interface NotificationRecord {
  id: number
  title: string
  message: string
  time: Date
}

declare global {
  interface Window {
    go: {
      main: {
        App: {
          ShowNotification: (options: { title: string; message: string }) => Promise<void>
          ShowMessageDialog: (title: string, message: string) => Promise<string>
          ShowConfirmDialog: (title: string, message: string) => Promise<boolean>
        }
      }
    }
  }
}

function Notifications() {
  const [title, setTitle] = useState('')
  const [notificationMessage, setNotificationMessage] = useState('')
  const [history, setHistory] = useState<NotificationRecord[]>([])

  const handleSendNotification = async () => {
    if (!title.trim() || !notificationMessage.trim()) {
      message.warning('Please enter both title and message')
      return
    }

    try {
      await window.go.main.App.ShowNotification({
        title,
        message: notificationMessage,
      })

      setHistory((prev) => [
        {
          id: Date.now(),
          title,
          message: notificationMessage,
          time: new Date(),
        },
        ...prev,
      ])

      message.success('Notification sent')
      setTitle('')
      setNotificationMessage('')
    } catch (error) {
      message.error('Failed to send notification')
    }
  }

  const handleShowDialog = async () => {
    try {
      await window.go.main.App.ShowMessageDialog('Dialog Title', 'This is a message dialog')
    } catch (error) {
      console.error('Dialog error:', error)
    }
  }

  const handleShowConfirm = async () => {
    try {
      const result = await window.go.main.App.ShowConfirmDialog(
        'Confirm Action',
        'Are you sure you want to proceed?'
      )
      message.info(`You selected: ${result ? 'Yes' : 'No'}`)
    } catch (error) {
      console.error('Confirm dialog error:', error)
    }
  }

  return (
    <Card className="h-full">
      <Title level={4} className="mb-6">
        System Notifications
      </Title>

      <Space direction="vertical" className="w-full mb-6" size="middle">
        <div>
          <Text strong>Title</Text>
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Notification title"
            className="mt-2"
          />
        </div>

        <div>
          <Text strong>Message</Text>
          <Input.TextArea
            value={notificationMessage}
            onChange={(e) => setNotificationMessage(e.target.value)}
            placeholder="Notification message"
            rows={3}
            className="mt-2"
          />
        </div>

        <Button
          type="primary"
          icon={<SendOutlined />}
          onClick={handleSendNotification}
          block
        >
          Send Notification
        </Button>
      </Space>

      <div className="mb-6">
        <Title level={5} className="mb-4">
          Dialog Examples
        </Title>
        <Space>
          <Button onClick={handleShowDialog}>Show Message Dialog</Button>
          <Button onClick={handleShowConfirm}>Show Confirm Dialog</Button>
        </Space>
      </div>

      <div>
        <Title level={5} className="mb-4">
          Notification History
        </Title>
        <List
          dataSource={history}
          renderItem={(item) => (
            <List.Item>
              <List.Item.Meta
                avatar={<BellOutlined className="text-xl text-primary" />}
                title={
                  <Space>
                    <Text strong>{item.title}</Text>
                    <Tag>{item.time.toLocaleTimeString()}</Tag>
                  </Space>
                }
                description={item.message}
              />
            </List.Item>
          )}
          locale={{ emptyText: 'No notifications sent yet' }}
        />
      </div>
    </Card>
  )
}

export default Notifications
