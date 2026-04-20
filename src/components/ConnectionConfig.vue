<template>
  <div class="bg-white rounded-2xl p-6 card-shadow">
    <h3 class="text-lg font-semibold mb-4 text-dark">连接配置</h3>
    
    <el-form :model="form" label-width="80px" class="mb-4">
      <el-form-item label="WebSocket地址" :rules="[{ required: true, message: '请输入WebSocket地址', trigger: 'blur' }]">
        <el-input 
          v-model="form.wsUrl" 
          placeholder="ws://localhost:8080/ws"
          class="w-full"
        />
      </el-form-item>
      <el-form-item label="Token">
        <el-input 
          v-model="form.token" 
          placeholder="可选，用于身份验证"
          class="w-full"
        />
        <div v-if="!form.token" class="text-xs text-gray-500 mt-1">未携带 token</div>
      </el-form-item>
    </el-form>

    <div class="flex flex-wrap gap-3 mb-4">
      <el-button 
        type="primary" 
        :loading="status === 'connecting'" 
        :disabled="status === 'connected'" 
        @click="connect"
      >
        连接
      </el-button>
      <el-button 
        type="danger" 
        :disabled="status === 'disconnected' || status === 'connecting'" 
        @click="disconnect"
      >
        断开
      </el-button>
      <el-button 
        type="info" 
        @click="clearLogs"
      >
        清空日志
      </el-button>
      <el-button 
        type="success" 
        @click="saveConfig"
      >
        保存配置
      </el-button>
    </div>

    <div class="flex items-center gap-2">
      <span class="text-sm text-gray-600">连接状态：</span>
      <span 
        :class="[
          'status-badge',
          status === 'connected' ? 'connected' :
          status === 'connecting' ? 'connecting' :
          status === 'error' ? 'error' : 'disconnected'
        ]"
      >
        {{ statusText }}
      </span>
      <span v-if="reconnectCountdown > 0" class="text-sm text-warning ml-2">
        将在 {{ reconnectCountdown }} 秒后自动重连
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useWebSocket } from '../composables/useWebSocket'
import { useWebSocketStore } from '../stores/websocket'

const store = useWebSocketStore()
const { connect: wsConnect, disconnect: wsDisconnect, status, reconnectCountdown } = useWebSocket()

const form = ref({
  wsUrl: store.wsUrl,
  token: store.token
})

const statusText = computed(() => {
  switch (status.value) {
    case 'connected': return '已连接'
    case 'connecting': return '连接中'
    case 'error': return '连接异常'
    case 'disconnected': return '未连接'
    default: return '未知状态'
  }
})

const connect = () => {
  wsConnect(form.value.wsUrl, form.value.token)
}

const disconnect = () => {
  wsDisconnect()
}

const clearLogs = () => {
  store.clearLogs()
}

const saveConfig = () => {
  store.wsUrl = form.value.wsUrl
  store.token = form.value.token
  store.saveConfig()
  ElMessage.success('配置保存成功')
}

// 监听状态变化，更新store中的状态
watch(status, (newStatus) => {
  store.status = newStatus
})

watch(reconnectCountdown, (newCountdown) => {
  store.reconnectCountdown = newCountdown
})
</script>

<style scoped>
/* 组件样式 */
</style>