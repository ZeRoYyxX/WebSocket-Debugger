<template>
  <div class="bg-white rounded-2xl p-6 card-shadow mt-6">
    <h3 class="text-lg font-semibold mb-4 text-dark">会话列表</h3>

    <div class="max-h-96 overflow-y-auto">
      <div v-if="conversations.length === 0" class="text-center text-gray-500 py-8">
        暂无会话
      </div>
      <div v-else class="space-y-2">
        <div
          v-for="conversation in conversations"
          :key="conversation.conversationId"
          class="p-4 rounded-lg cursor-pointer transition-colors"
          :class="{
            'bg-primary/10 border border-primary/20': currentConversationId === conversation.conversationId,
            'hover:bg-gray-50': currentConversationId !== conversation.conversationId
          }"
          @click="selectConversation(conversation.conversationId)"
        >
          <div class="flex justify-between items-start">
            <div class="font-medium text-dark">会话 {{ conversation.conversationId }}</div>
            <div class="text-xs text-gray-500">{{ conversation.lastMessageTime || '' }}</div>
          </div>
          <div class="mt-2 text-sm text-gray-600 truncate">
            {{ conversation.lastMessage || '暂无消息' }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useWebSocketStore } from '../stores/websocket'

const store = useWebSocketStore()
const { conversations, currentConversationId, setCurrentConversation } = store

const selectConversation = (conversationId: number) => {
  setCurrentConversation(conversationId)
}
</script>

<style scoped>
/* 组件样式 */
</style>