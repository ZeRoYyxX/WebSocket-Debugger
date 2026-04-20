<template>
  <div class="bg-white rounded-2xl p-6 card-shadow mt-6">
    <h3 class="text-lg font-semibold mb-4 text-dark">手动发送消息</h3>
    
    <el-radio-group v-model="sendMode" class="mb-4">
      <el-radio-button label="json">JSON 结构</el-radio-button>
      <el-radio-button label="text">原始文本</el-radio-button>
    </el-radio-group>

    <div v-if="sendMode === 'json'" class="mb-4">
      <el-form :model="jsonForm" label-width="80px">
        <el-form-item label="Event">
          <el-input 
            v-model="jsonForm.event" 
            placeholder="例如：conversation_message"
            class="w-full"
          />
        </el-form-item>
        <el-form-item label="Payload">
          <el-input 
            v-model="jsonForm.payload" 
            type="textarea" 
            placeholder="JSON格式数据"
            rows="4"
            class="w-full"
          />
        </el-form-item>
      </el-form>
    </div>

    <div v-else class="mb-4">
      <el-form :model="textForm" label-width="80px">
        <el-form-item label="原始文本">
          <el-input 
            v-model="textForm.content" 
            type="textarea" 
            placeholder="直接输入要发送的文本"
            rows="4"
            class="w-full"
          />
        </el-form-item>
      </el-form>
    </div>

    <el-button 
      type="primary" 
      :disabled="!canSend" 
      @click="sendMessage"
    >
      发送
    </el-button>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useWebSocket } from '../composables/useWebSocket'
import { useWebSocketStore } from '../stores/websocket'

const store = useWebSocketStore()
const { send, status } = useWebSocket()

const sendMode = ref('json')

const jsonForm = ref({
  event: 'conversation_message',
  payload: JSON.stringify({
    conversationId: 60001,
    messageId: Date.now(),
    senderUserId: 20001,
    senderRole: 1,
    messageType: 1,
    content: '测试消息',
    createdAt: new Date().toLocaleString('zh-CN')
  }, null, 2)
})

const textForm = ref({
  content: ''
})

const canSend = computed(() => {
  return status.value === 'connected'
})

const sendMessage = () => {
  if (sendMode.value === 'json') {
    try {
      const payload = JSON.parse(jsonForm.value.payload)
      const message = {
        event: jsonForm.value.event,
        data: payload
      }
      const success = send(message)
      if (success) {
        // 添加发送日志
        store.addLog({
          time: new Date().toLocaleString('zh-CN'),
          direction: 'send',
          event: jsonForm.value.event,
          data: payload
        })
        ElMessage.success('消息发送成功')
      } else {
        ElMessage.error('消息发送失败，请检查连接状态')
      }
    } catch (error) {
      ElMessage.error('JSON格式错误')
    }
  } else {
    const success = send({ event: 'raw_message', data: textForm.value.content })
    if (success) {
      // 添加发送日志
      store.addLog({
        time: new Date().toLocaleString('zh-CN'),
        direction: 'send',
        event: 'raw_message',
        data: textForm.value.content
      })
      ElMessage.success('消息发送成功')
    } else {
      ElMessage.error('消息发送失败，请检查连接状态')
    }
  }
}
</script>

<style scoped>
/* 组件样式 */
</style>