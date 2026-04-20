<template>
  <div class="bg-white rounded-2xl p-6 card-shadow mt-6">
    <div class="flex justify-between items-center mb-4">
      <h3 class="text-lg font-semibold text-dark">原始事件日志</h3>
      <el-button type="info" size="small" @click="clearLogs">
        清空
      </el-button>
    </div>

    <div class="max-h-96 overflow-y-auto">
      <div v-if="logs.length === 0" class="text-center text-gray-500 py-8">
        暂无日志
      </div>
      <el-collapse v-else>
        <el-collapse-item 
          v-for="log in logs" 
          :key="log.id"
          :title="`${log.time} - ${log.direction === 'send' ? '发送' : log.direction === 'receive' ? '接收' : '系统'} - ${log.event}`"
        >
          <div class="p-4 bg-gray-50 rounded-lg">
            <pre class="bg-gray-100 p-3 rounded overflow-x-auto text-sm">
              {{ JSON.stringify(log.data, null, 2) }}
            </pre>
            <div class="mt-3">
              <el-button type="primary" size="small" @click="copyLog(log.data)">
                复制原始内容
              </el-button>
            </div>
          </div>
        </el-collapse-item>
      </el-collapse>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useWebSocketStore } from '../stores/websocket'

const store = useWebSocketStore()
const { logs, clearLogs } = store

const copyLog = (data: any) => {
  const text = JSON.stringify(data, null, 2)
  navigator.clipboard.writeText(text).then(() => {
    ElMessage.success('复制成功')
  }).catch(() => {
    ElMessage.error('复制失败')
  })
}
</script>

<style scoped>
/* 组件样式 */
</style>