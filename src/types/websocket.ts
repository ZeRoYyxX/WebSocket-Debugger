// WebSocket连接状态
export type WSStatus = 'disconnected' | 'connecting' | 'connected' | 'error'

// WebSocket消息方向
export type MessageDirection = 'send' | 'receive' | 'system'

// 基础消息结构
export interface BaseMessage {
  event: string
  data?: any
}

// 通知消息结构
export interface NoticeMessage {
  noticeId: number
  title: string
  content: string
  senderUserId?: number
  createdAt: string
  [key: string]: any
}

// 会话消息结构
export interface ConversationMessage {
  conversationId: number
  messageId: number
  senderUserId: number
  senderRole: number // 1: 需求者, 2: 服务者
  messageType: number // 1: 文本, 2: 图片
  content: string
  createdAt: string
}

// 会话结构
export interface Conversation {
  conversationId: number
  lastMessage?: string
  lastMessageTime?: string
  messages: ConversationMessage[]
}

// 日志条目结构
export interface LogEntry {
  id: string
  time: string
  direction: MessageDirection
  event: string
  data: any
}

// 发送消息选项
export interface SendMessageOptions {
  event: string
  payload: any
}