import { ref, onUnmounted } from 'vue'
import type { WSStatus, BaseMessage, LogEntry } from '../types/websocket'

// 单例模式，确保整个应用只有一个WebSocket实例
let wsInstance: ReturnType<typeof createWebSocket> | null = null

function createWebSocket() {
  const status = ref<WSStatus>('disconnected')
  const ws = ref<WebSocket | null>(null)
  const reconnectAttempts = ref(0)
  const reconnectTimer = ref<number | null>(null)
  const reconnectInterval = ref(2000) // 初始重连间隔2秒
  const maxReconnectInterval = 15000 // 最大重连间隔15秒
  const autoReconnect = ref(true) // 是否自动重连
  const reconnectCountdown = ref(0) // 重连倒计时
  const reconnectCountdownTimer = ref<number | null>(null)
  const url = ref<string>('')
  const token = ref<string>('')
  const messageListeners = ref<Array<(event: MessageEvent) => void>>([])

  // 连接WebSocket
  const connect = (newUrl: string, newToken?: string) => {
    // 保存url和token，用于重连
    url.value = newUrl
    token.value = newToken || ''
    
    // 构建连接URL，添加token参数
    let connectUrl = newUrl
    if (newToken) {
      connectUrl = newUrl.includes('?') 
        ? `${newUrl}&token=${newToken}` 
        : `${newUrl}?token=${newToken}`
    }

    status.value = 'connecting'
    reconnectAttempts.value = 0
    reconnectInterval.value = 2000

    try {
      ws.value = new WebSocket(connectUrl)

      ws.value.onopen = () => {
        status.value = 'connected'
        reconnectAttempts.value = 0
        reconnectInterval.value = 2000
      }

      ws.value.onclose = () => {
        status.value = 'disconnected'
        if (autoReconnect.value) {
          scheduleReconnect()
        }
      }

      ws.value.onerror = () => {
        status.value = 'error'
        if (autoReconnect.value) {
          scheduleReconnect()
        }
      }

      ws.value.onmessage = (event) => {
        // 调用所有注册的消息监听器
        messageListeners.value.forEach(listener => {
          try {
            listener(event)
          } catch (error) {
            console.error('消息监听器执行失败:', error)
          }
        })
      }

    } catch (error) {
      console.error('WebSocket连接失败:', error)
      status.value = 'error'
      if (autoReconnect.value) {
        scheduleReconnect()
      }
    }
  }

  // 断开WebSocket连接
  const disconnect = () => {
    autoReconnect.value = false
    if (reconnectTimer.value) {
      clearTimeout(reconnectTimer.value)
      reconnectTimer.value = null
    }
    if (reconnectCountdownTimer.value) {
      clearInterval(reconnectCountdownTimer.value)
      reconnectCountdownTimer.value = null
    }
    reconnectCountdown.value = 0
    if (ws.value) {
      ws.value.close()
      ws.value = null
    }
    status.value = 'disconnected'
  }

  // 发送消息
  const send = (message: BaseMessage) => {
    if (ws.value && ws.value.readyState === WebSocket.OPEN) {
      ws.value.send(JSON.stringify(message))
      return true
    }
    return false
  }

  // 重新连接
  const reconnect = () => {
    if (ws.value) {
      ws.value.close()
      ws.value = null
    }
    // 重新连接需要调用connect方法，这里只是清理状态
  }

  // 安排重连
  const scheduleReconnect = () => {
    if (reconnectTimer.value) {
      clearTimeout(reconnectTimer.value)
    }

    // 计算重连间隔，每次翻倍，最大不超过15秒
    reconnectInterval.value = Math.min(reconnectInterval.value * 2, maxReconnectInterval)
    reconnectAttempts.value++

    // 显示重连倒计时
    reconnectCountdown.value = Math.floor(reconnectInterval.value / 1000)
    if (reconnectCountdownTimer.value) {
      clearInterval(reconnectCountdownTimer.value)
    }
    reconnectCountdownTimer.value = window.setInterval(() => {
      if (reconnectCountdown.value > 0) {
        reconnectCountdown.value--
      } else {
        if (reconnectCountdownTimer.value) {
          clearInterval(reconnectCountdownTimer.value)
          reconnectCountdownTimer.value = null
        }
      }
    }, 1000) as unknown as number

    // 安排重连
    reconnectTimer.value = window.setTimeout(() => {
      if (status.value !== 'connected' && autoReconnect.value && url.value) {
        connect(url.value, token.value)
      }
    }, reconnectInterval.value) as unknown as number
  }

  // 监听消息
  const onMessage = (callback: (event: MessageEvent) => void) => {
    // 添加监听器到数组
    messageListeners.value.push(callback)
    
    // 如果WebSocket已经连接，直接设置onmessage（确保新添加的监听器也能生效）
    if (ws.value) {
      ws.value.onmessage = (event) => {
        messageListeners.value.forEach(listener => {
          try {
            listener(event)
          } catch (error) {
            console.error('消息监听器执行失败:', error)
          }
        })
      }
    }
  }

  // 清理资源
  onUnmounted(() => {
    disconnect()
  })

  return {
    status,
    ws,
    reconnectAttempts,
    reconnectCountdown,
    connect,
    disconnect,
    send,
    reconnect,
    onMessage,
    autoReconnect
  }
}

export function useWebSocket() {
  if (!wsInstance) {
    wsInstance = createWebSocket()
  }
  return wsInstance
}