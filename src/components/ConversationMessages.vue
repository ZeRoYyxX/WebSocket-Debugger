<template>
  <div class="bg-white rounded-2xl p-6 card-shadow">
    <h3 class="text-lg font-semibold mb-4 text-dark">
      当前会话：{{ currentConversation?.conversationId || '未选择' }}
    </h3>

    <div class="max-h-96 overflow-y-auto mb-4">
      <div v-if="!currentConversation" class="text-center text-gray-500 py-8">
        请选择一个会话
      </div>
      <div v-else class="flex flex-col space-y-4">
        <div
          v-for="message in currentConversation.messages"
          :key="message.messageId"
          class="flex flex-col"
        >
          <!-- 系统消息 -->
          <div v-if="message.senderRole === 0" class="message-bubble system">
            <div class="text-xs mb-1">系统消息</div>
            <div>{{ message.content }}</div>
            <div class="text-xs mt-1 text-gray-400">{{ message.createdAt }}</div>
          </div>
          
          <!-- 对方消息 -->
          <div v-else-if="message.senderRole === 2" class="flex justify-start">
            <div class="message-bubble left">
              <div class="text-xs mb-1 text-gray-500">服务者</div>
              <div>{{ message.content }}</div>
              <div class="text-xs mt-1 text-gray-400">{{ message.createdAt }}</div>
            </div>
          </div>
          
          <!-- 当前用户消息 -->
          <div v-else class="flex justify-end">
            <div class="message-bubble right">
              <div class="text-xs mb-1 text-white/80">需求者</div>
              <div>{{ message.content }}</div>
              <div class="text-xs mt-1 text-white/80">{{ message.createdAt }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useWebSocketStore } from '../stores/websocket'

const store = useWebSocketStore()
const { currentConversation } = store
</script>

<style scoped>
/* 组件样式 */
</style>