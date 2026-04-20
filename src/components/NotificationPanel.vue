<template>
  <div class="bg-white rounded-2xl p-6 card-shadow">
    <div class="flex justify-between items-center mb-4">
      <h3 class="text-lg font-semibold text-dark">通知列表</h3>
      <el-button type="info" size="small" @click="clearNotices">
        清空
      </el-button>
    </div>

    <div class="max-h-96 overflow-y-auto">
      <div v-if="notices.length === 0" class="text-center text-gray-500 py-8">
        暂无通知
      </div>
      <el-collapse v-else>
        <el-collapse-item 
          v-for="notice in notices" 
          :key="notice.noticeId"
          :title="`${notice.title} - ${notice.createdAt}`"
        >
          <div class="p-4 bg-gray-50 rounded-lg">
            <div class="mb-2">
              <span class="font-medium">内容：</span>
              {{ notice.content }}
            </div>
            <div class="mb-2">
              <span class="font-medium">事件：</span>
              {{ notice.event }}
            </div>
            <div class="mt-4">
              <span class="font-medium">原始数据：</span>
              <pre class="bg-gray-100 p-3 rounded mt-2 overflow-x-auto text-sm">
                {{ JSON.stringify(notice, null, 2) }}
              </pre>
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
const { notices, clearNotices } = store
</script>

<style scoped>
/* 组件样式 */
</style>