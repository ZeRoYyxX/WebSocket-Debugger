import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { 
  WSStatus, 
  NoticeMessage, 
  Conversation, 
  ConversationMessage, 
  LogEntry, 
  BaseMessage 
} from '../types/websocket'

export const useWebSocketStore = defineStore('websocket', () => {
  // 连接配置
  const wsUrl = ref<string>('ws://localhost:8080/ws')
  const token = ref<string>('')
  const status = ref<WSStatus>('disconnected')
  const reconnectCountdown = ref<number>(0)

  // 通知列表
  const notices = ref<NoticeMessage[]>([])

  // 会话列表
  const conversations = ref<Conversation[]>([])
  const currentConversationId = ref<number | null>(null)

  // 日志列表
  const logs = ref<LogEntry[]>([])

  // 当前会话
  const currentConversation = computed(() => {
    if (!currentConversationId.value) return null
    return conversations.value.find(c => c.conversationId === currentConversationId.value) || null
  })

  // 添加通知
  const addNotice = (notice: NoticeMessage) => {
    notices.value.unshift(notice)
  }

  // 清空通知
  const clearNotices = () => {
    notices.value = []
  }

  // 添加会话消息
  const addConversationMessage = (message: ConversationMessage) => {
    // 查找或创建会话
    let conversation = conversations.value.find(c => c.conversationId === message.conversationId)
    if (!conversation) {
      conversation = {
        conversationId: message.conversationId,
        messages: []
      }
      conversations.value.unshift(conversation)
    }

    // 添加消息
    conversation.messages.push(message)
    conversation.lastMessage = message.content
    conversation.lastMessageTime = message.createdAt

    // 如果当前没有选中会话，自动选中第一个
    if (!currentConversationId.value && conversations.value.length > 0) {
      currentConversationId.value = conversations.value[0].conversationId
    }
  }

  // 创建会话
  const createConversation = (conversationId: number) => {
    const existingConversation = conversations.value.find(c => c.conversationId === conversationId)
    if (!existingConversation) {
      conversations.value.unshift({
        conversationId,
        messages: []
      })
    }
  }

  // 切换当前会话
  const setCurrentConversation = (conversationId: number | null) => {
    currentConversationId.value = conversationId
  }

  // 清空会话
  const clearConversations = () => {
    conversations.value = []
    currentConversationId.value = null
  }

  // 添加日志
  const addLog = (log: Omit<LogEntry, 'id'>) => {
    const newLog: LogEntry = {
      ...log,
      id: Date.now().toString()
    }
    logs.value.unshift(newLog)
  }

  // 清空日志
  const clearLogs = () => {
    logs.value = []
  }

  // 保存配置到localStorage
  const saveConfig = () => {
    localStorage.setItem('websocket-config', JSON.stringify({
      wsUrl: wsUrl.value,
      token: token.value
    }))
  }

  // 从localStorage加载配置
  const loadConfig = () => {
    const config = localStorage.getItem('websocket-config')
    if (config) {
      try {
        const parsedConfig = JSON.parse(config)
        wsUrl.value = parsedConfig.wsUrl || 'ws://localhost:8080/ws'
        token.value = parsedConfig.token || ''
      } catch (error) {
        console.error('加载配置失败:', error)
      }
    }
  }

  // 初始化时加载配置
  loadConfig()

  return {
    // 连接配置
    wsUrl,
    token,
    status,
    reconnectCountdown,
    // 通知
    notices,
    addNotice,
    clearNotices,
    // 会话
    conversations,
    currentConversationId,
    currentConversation,
    addConversationMessage,
    createConversation,
    setCurrentConversation,
    clearConversations,
    // 日志
    logs,
    addLog,
    clearLogs,
    // 配置管理
    saveConfig,
    loadConfig
  }
})