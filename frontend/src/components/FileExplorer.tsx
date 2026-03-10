import { useState, useEffect } from 'react'
import { Card, Table, Button, Space, Breadcrumb, Input, message, Modal, Typography, Tag, Tooltip } from 'antd'
import {
  FolderOutlined,
  FileOutlined,
  HomeOutlined,
  ReloadOutlined,
  DeleteOutlined,
  CopyOutlined,
  EditOutlined,
  FolderAddOutlined,
  FileAddOutlined,
} from '@ant-design/icons'
import type { ColumnsType } from 'antd/es/table'
import dayjs from 'dayjs'

const { Text } = Typography

interface FileInfo {
  name: string
  path: string
  isDir: boolean
  size: number
  modTime: string
}

declare global {
  interface Window {
    go: {
      main: {
        App: {
          GetHomeDir: () => Promise<string>
          ListDirectory: (path: string) => Promise<FileInfo[]>
          SelectDirectory: () => Promise<string>
          CreateDirectory: (path: string) => Promise<void>
          DeleteFile: (path: string) => Promise<void>
          DeleteDirectory: (path: string) => Promise<void>
          CopyFile: (src: string, dst: string) => Promise<void>
          MoveFile: (src: string, dst: string) => Promise<void>
          ReadFile: (path: string) => Promise<string>
          WriteFile: (path: string, content: string) => Promise<void>
          FileExists: (path: string) => Promise<boolean>
        }
      }
    }
  }
}

const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

function FileExplorer() {
  const [currentPath, setCurrentPath] = useState<string>('')
  const [files, setFiles] = useState<FileInfo[]>([])
  const [loading, setLoading] = useState(false)
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([])
  const [pathHistory, setPathHistory] = useState<string[]>([])
  const [newFolderModalVisible, setNewFolderModalVisible] = useState(false)
  const [newFolderName, setNewFolderName] = useState('')
  const [fileContentModalVisible, setFileContentModalVisible] = useState(false)
  const [fileContent, setFileContent] = useState('')
  const [currentFileName, setCurrentFileName] = useState('')

  useEffect(() => {
    loadHomeDirectory()
  }, [])

  const loadHomeDirectory = async () => {
    try {
      const homeDir = await window.go.main.App.GetHomeDir()
      loadDirectory(homeDir)
    } catch (error) {
      message.error('Failed to load home directory')
    }
  }

  const loadDirectory = async (path: string) => {
    setLoading(true)
    try {
      const fileList = await window.go.main.App.ListDirectory(path)
      setFiles(fileList)
      setCurrentPath(path)
      setPathHistory((prev) => {
        if (prev[prev.length - 1] !== path) {
          return [...prev, path]
        }
        return prev
      })
    } catch (error) {
      message.error('Failed to load directory')
    } finally {
      setLoading(false)
    }
  }

  const handleNavigate = (path: string) => {
    loadDirectory(path)
    setSelectedRowKeys([])
  }

  const handleGoBack = () => {
    if (pathHistory.length > 1) {
      const newHistory = pathHistory.slice(0, -1)
      setPathHistory(newHistory)
      loadDirectory(newHistory[newHistory.length - 1])
    }
  }

  const handleRefresh = () => {
    loadDirectory(currentPath)
  }

  const handleOpenFolder = (record: FileInfo) => {
    if (record.isDir) {
      handleNavigate(record.path)
    }
  }

  const handleViewFile = async (record: FileInfo) => {
    if (!record.isDir) {
      try {
        const content = await window.go.main.App.ReadFile(record.path)
        setFileContent(content)
        setCurrentFileName(record.name)
        setFileContentModalVisible(true)
      } catch (error) {
        message.error('Failed to read file')
      }
    }
  }

  const handleDelete = async () => {
    if (selectedRowKeys.length === 0) {
      message.warning('Please select files to delete')
      return
    }

    Modal.confirm({
      title: 'Confirm Delete',
      content: `Are you sure you want to delete ${selectedRowKeys.length} item(s)?`,
      onOk: async () => {
        try {
          for (const key of selectedRowKeys) {
            const file = files.find((f) => f.path === key)
            if (file) {
              if (file.isDir) {
                await window.go.main.App.DeleteDirectory(file.path)
              } else {
                await window.go.main.App.DeleteFile(file.path)
              }
            }
          }
          message.success('Deleted successfully')
          loadDirectory(currentPath)
          setSelectedRowKeys([])
        } catch (error) {
          message.error('Failed to delete')
        }
      },
    })
  }

  const handleCreateFolder = async () => {
    if (!newFolderName.trim()) {
      message.warning('Please enter folder name')
      return
    }

    try {
      const newPath = `${currentPath}/${newFolderName}`.replace(/\\/g, '/')
      await window.go.main.App.CreateDirectory(newPath)
      message.success('Folder created successfully')
      setNewFolderModalVisible(false)
      setNewFolderName('')
      loadDirectory(currentPath)
    } catch (error) {
      message.error('Failed to create folder')
    }
  }

  const columns: ColumnsType<FileInfo> = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      render: (text: string, record: FileInfo) => (
        <Space>
          {record.isDir ? (
            <FolderOutlined className="text-primary" />
          ) : (
            <FileOutlined className="text-gray-500" />
          )}
          <span
            className="cursor-pointer hover:text-primary"
            onClick={() => (record.isDir ? handleOpenFolder(record) : handleViewFile(record))}
          >
            {text}
          </span>
        </Space>
      ),
    },
    {
      title: 'Size',
      dataIndex: 'size',
      key: 'size',
      width: 120,
      render: (size: number, record: FileInfo) =>
        record.isDir ? <Tag>Folder</Tag> : formatFileSize(size),
    },
    {
      title: 'Modified',
      dataIndex: 'modTime',
      key: 'modTime',
      width: 180,
      render: (time: string) => dayjs(time).format('YYYY-MM-DD HH:mm:ss'),
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 120,
      render: (_: unknown, record: FileInfo) => (
        <Space>
          <Tooltip title="Delete">
            <Button
              type="text"
              danger
              icon={<DeleteOutlined />}
              onClick={async () => {
                Modal.confirm({
                  title: 'Confirm Delete',
                  content: `Are you sure you want to delete "${record.name}"?`,
                  onOk: async () => {
                    try {
                      if (record.isDir) {
                        await window.go.main.App.DeleteDirectory(record.path)
                      } else {
                        await window.go.main.App.DeleteFile(record.path)
                      }
                      message.success('Deleted successfully')
                      loadDirectory(currentPath)
                    } catch (error) {
                      message.error('Failed to delete')
                    }
                  },
                })
              }}
            />
          </Tooltip>
        </Space>
      ),
    },
  ]

  const pathParts = currentPath.split(/[/\\]/).filter(Boolean)

  return (
    <Card
      className="h-full"
      title={
        <Space direction="vertical" className="w-full">
          <Breadcrumb>
            <Breadcrumb.Item>
              <HomeOutlined onClick={loadHomeDirectory} className="cursor-pointer" />
            </Breadcrumb.Item>
            {pathParts.map((part, index) => (
              <Breadcrumb.Item key={index}>
                <span
                  className="cursor-pointer hover:text-primary"
                  onClick={() => {
                    const path = currentPath.split(/[/\\]/).slice(0, index + 1).join('/')
                    handleNavigate(path)
                  }}
                >
                  {part}
                </span>
              </Breadcrumb.Item>
            ))}
          </Breadcrumb>
          <Input
            value={currentPath}
            onChange={(e) => setCurrentPath(e.target.value)}
            onPressEnter={() => handleNavigate(currentPath)}
            placeholder="Enter path..."
          />
        </Space>
      }
      extra={
        <Space>
          <Button icon={<ReloadOutlined />} onClick={handleRefresh}>
            Refresh
          </Button>
          <Button icon={<FolderAddOutlined />} onClick={() => setNewFolderModalVisible(true)}>
            New Folder
          </Button>
          <Button danger icon={<DeleteOutlined />} onClick={handleDelete} disabled={selectedRowKeys.length === 0}>
            Delete
          </Button>
        </Space>
      }
    >
      <Table
        columns={columns}
        dataSource={files}
        rowKey="path"
        loading={loading}
        pagination={false}
        size="small"
        scroll={{ y: 'calc(100vh - 380px)' }}
        rowSelection={{
          selectedRowKeys,
          onChange: setSelectedRowKeys,
        }}
        onRow={(record) => ({
          onDoubleClick: () => {
            if (record.isDir) {
              handleOpenFolder(record)
            } else {
              handleViewFile(record)
            }
          },
        })}
      />

      <Modal
        title="New Folder"
        open={newFolderModalVisible}
        onOk={handleCreateFolder}
        onCancel={() => {
          setNewFolderModalVisible(false)
          setNewFolderName('')
        }}
      >
        <Input
          value={newFolderName}
          onChange={(e) => setNewFolderName(e.target.value)}
          placeholder="Enter folder name"
          onPressEnter={handleCreateFolder}
        />
      </Modal>

      <Modal
        title={currentFileName}
        open={fileContentModalVisible}
        onCancel={() => {
          setFileContentModalVisible(false)
          setFileContent('')
        }}
        footer={null}
        width={800}
      >
        <pre className="overflow-auto max-h-96 bg-gray-100 p-4 rounded">{fileContent}</pre>
      </Modal>
    </Card>
  )
}

export default FileExplorer
