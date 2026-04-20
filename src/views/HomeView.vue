<template>
  <div class="container mx-auto px-4 py-8">
    <header class="mb-8 text-center">
      <h1 class="text-3xl font-bold text-dark mb-2">WebSocket 调试工具</h1>
      <p class="text-gray-600">用于测试后端 WebSocket 连接、推送、会话和通知</p>
    </header>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- 左侧：连接配置和发送消息 -->
      <div class="lg:col-span-1">
        <ConnectionConfig />
        <MessageSender />
      </div>

      <!-- 中间：通知列表和会话列表 -->
      <div class="lg:col-span-1">
        <NotificationPanel />
        <ConversationList />
      </div>

      <!-- 右侧：当前会话消息和原始日志 -->
      <div class="lg:col-span-1">
        <ConversationMessages />
        <EventLog />
      </div>
    </div>

    <div class="mt-8 bg-white rounded-2xl p-6 card-shadow">
      <h3 class="text-lg font-semibold mb-4 text-dark">如何测试后端</h3>
      <ul class="list-disc pl-5 space-y-2 text-gray-700">
        <li>在连接配置中输入后端 WebSocket 地址（例如：ws://localhost:8080/ws）</li>
        <li>如果需要身份验证，输入 token</li>
        <li>点击"连接"按钮建立 WebSocket 连接</li>
        <li>使用"手动发送消息"面板发送测试消息到后端</li>
        <li>观察"原始事件日志"查看所有收发的消息</li>
        <li>观察"通知列表"和"会话列表"查看后端推送的消息</li>
        <li>测试断线重连：断开后端服务后，观察是否自动重连</li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import ConnectionConfig from '../components/ConnectionConfig.vue'
import MessageSender from '../components/MessageSender.vue'
import NotificationPanel from '../components/NotificationPanel.vue'
import ConversationList from '../components/ConversationList.vue'
import ConversationMessages from '../components/ConversationMessages.vue'
import EventLog from '../components/EventLog.vue'
import { useWebSocket } from '../composables/useWebSocket'
import { useWebSocketStore } from '../stores/websocket'

const store = useWebSocketStore()
const { onMessage } = useWebSocket()

onMounted(() => {
  // 设置WebSocket消息监听器
  onMessage((event) => {
    try {
      const message = JSON.parse(event.data)
      const { event: eventType, data } = message

      // 添加到日志
      store.addLog({
        time: new Date().toLocaleString('zh-CN'),
        direction: 'receive',
        event: eventType,
        data
      })

      // 根据消息类型处理
      switch (eventType) {
        case 'requirement_apply_notice':
        case 'offline_notice_sync':
          // 添加到通知列表
          store.addNotice({
            ...data,
            event: eventType
          })
          break
        case 'conversation_message':
          // 添加到会话消息
          store.addConversationMessage(data)
          break
        case 'conversation_created':
          // 创建会话
          store.createConversation(data.conversationId)
          break
        case 'system_message':
          // 系统消息，这里可以根据需要处理
          break
        default:
          // 其他消息类型
          break
      }
    } catch (error) {
      console.error('解析消息失败:', error)
      // 添加错误日志
      store.addLog({
        time: new Date().toLocaleString('zh-CN'),
        direction: 'system',
        event: 'error',
        data: { error: error.message, raw: event.data }
      })
    }
  })
})
</script>

<style scoped>
/* 页面样式 */
</style>