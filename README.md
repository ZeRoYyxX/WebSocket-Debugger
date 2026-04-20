# WebSocket 调试工具

一个基于 Vue 3 + TypeScript 的通用 WebSocket 会话调试工具，用于测试后端 WebSocket 连接、推送、会话和通知。

## 功能特性

- **连接配置**：支持 WebSocket 地址和 token 配置，自动保存到 localStorage
- **自动重连**：连接意外断开后自动重连，重连间隔逐步增加
- **通知面板**：展示后端推送的通知消息，支持展开查看详情
- **会话管理**：根据收到的消息自动生成会话，支持切换会话查看消息
- **消息展示**：区分发送角色（需求者/服务者/系统）和消息类型，支持文本和图片消息
- **原始事件日志**：展示所有收发的 WebSocket 消息，支持复制原始内容
- **手动发送**：支持 JSON 结构和原始文本两种发送模式
- **响应式设计**：适配大屏、中屏和小屏设备

## 技术栈

- Vue 3 + TypeScript
- Vite
- Pinia (状态管理)
- Vue Router
- Element Plus (UI 组件库)
- Tailwind CSS (样式框架)
- Axios

## 安装和运行

### 安装依赖

```bash
npm install
```

### 开发模式运行

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

## 使用方法

1. **连接配置**：在左侧面板输入 WebSocket 地址（例如：`ws://localhost:8080/ws`）和 token（可选）
2. **建立连接**：点击"连接"按钮建立 WebSocket 连接
3. **发送消息**：使用"手动发送消息"面板发送测试消息到后端
4. **查看消息**：在"原始事件日志"中查看所有收发的消息
5. **管理通知**：在"通知列表"中查看后端推送的通知
6. **管理会话**：在"会话列表"中查看和切换会话，在"当前会话消息"中查看消息流
7. **测试重连**：断开后端服务后，观察前端是否自动重连，重连后是否能正常接收消息

## 支持的消息结构

### 通知类

```json
{
  "event": "requirement_apply_notice",
  "data": {
    "noticeId": 70001,
    "requirementId": 10001,
    "applyId": 90001,
    "title": "新的接单申请",
    "content": "你的需求单收到一条新的服务者接单申请",
    "senderUserId": 30001,
    "createdAt": "2026-04-17 18:00:00"
  }
}
```

### 离线通知补推

```json
{
  "event": "offline_notice_sync",
  "data": {
    "noticeId": 70002,
    "noticeType": 1,
    "bizId": 10001,
    "bizSubId": 90001,
    "title": "新的接单申请",
    "content": "你的需求单收到一条新的服务者接单申请",
    "senderUserId": 30001,
    "createdAt": "2026-04-17 18:00:00"
  }
}
```

### 会话消息

```json
{
  "event": "conversation_message",
  "data": {
    "conversationId": 60001,
    "messageId": 80002,
    "senderUserId": 30001,
    "senderRole": 2,
    "messageType": 1,
    "content": "你好，我明天上午9点左右可以到。",
    "createdAt": "2026-04-17 16:06:00"
  }
}
```

### 会话创建

```json
{
  "event": "conversation_created",
  "data": {
    "conversationId": 60001,
    "requirementId": 10001,
    "demanderUserId": 20001,
    "providerUserId": 30001,
    "status": 1,
    "statusText": "有效",
    "chatEnabled": true
  }
}
```

### 系统消息

```json
{
  "event": "system_message",
  "data": {
    "title": "系统通知",
    "content": "需求者已同意接单，双方可开始沟通"
  }
}
```

## 项目结构

```
src/
├── components/          # 组件目录
│   ├── ConnectionConfig.vue     # 连接配置组件
│   ├── MessageSender.vue        # 手动发送消息组件
│   ├── NotificationPanel.vue    # 通知面板组件
│   ├── ConversationList.vue     # 会话列表组件
│   ├── ConversationMessages.vue # 会话消息组件
│   └── EventLog.vue             # 原始事件日志组件
├── composables/        # 可复用组合式函数
│   └── useWebSocket.ts          # WebSocket 管理模块
├── stores/             # Pinia 状态管理
│   └── websocket.ts             # WebSocket 状态管理
├── types/              # TypeScript 类型定义
│   └── websocket.ts             # WebSocket 相关类型
├── views/              # 页面视图
│   └── HomeView.vue             # 主页面
├── router/             # 路由配置
│   └── index.ts                 # 路由定义
├── App.vue             # 应用根组件
└── main.ts             # 应用入口
```

## 贡献指南

欢迎提交 Issue 和 Pull Request 来改进这个项目！
