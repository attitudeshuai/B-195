import { createApp } from 'vue'
import Message from '../components/Message.vue'

let messageInstance = null

const message = (options) => {
  // 如果已有实例，先销毁
  if (messageInstance) {
    messageInstance.unmount()
    messageInstance = null
  }

  // 创建容器
  const container = document.createElement('div')
  document.body.appendChild(container)

  // 创建组件实例
  const app = createApp(Message, {
    ...options,
    onClose: () => {
      app.unmount()
      document.body.removeChild(container)
      messageInstance = null
    }
  })

  messageInstance = app
  app.mount(container)
}

// 便捷方法
message.success = (text, duration = 3000) => {
  message({ text, type: 'success', duration })
}

message.error = (text, duration = 3000) => {
  message({ text, type: 'error', duration })
}

message.warning = (text, duration = 3000) => {
  message({ text, type: 'warning', duration })
}

message.info = (text, duration = 3000) => {
  message({ text, type: 'info', duration })
}

export default message
