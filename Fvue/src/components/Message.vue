<template>
  <Teleport to="body">
    <Transition name="message-fade">
      <div v-if="visible" class="message-container" :class="`message-${type}`">
        <div class="message-content">
          <span class="message-icon">{{ iconMap[type] }}</span>
          <span class="message-text">{{ text }}</span>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  text: {
    type: String,
    required: true
  },
  type: {
    type: String,
    default: 'info',
    validator: (value) => ['success', 'error', 'warning', 'info'].includes(value)
  },
  duration: {
    type: Number,
    default: 3000
  }
})

const emit = defineEmits(['close'])

const visible = ref(false)
let timer = null

const iconMap = {
  success: '✅',
  error: '❌',
  warning: '⚠️',
  info: 'ℹ️'
}

const show = () => {
  visible.value = true
  
  if (props.duration > 0) {
    timer = setTimeout(() => {
      close()
    }, props.duration)
  }
}

const close = () => {
  visible.value = false
  if (timer) {
    clearTimeout(timer)
    timer = null
  }
  emit('close')
}

// 自动显示
show()

// 清理定时器
watch(() => visible.value, (newVal) => {
  if (!newVal && timer) {
    clearTimeout(timer)
    timer = null
  }
})
</script>

<style scoped>
.message-container {
  position: fixed;
  top: 20px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 9999;
  min-width: 300px;
  max-width: 500px;
  padding: 16px 24px;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  backdrop-filter: blur(10px);
}

.message-content {
  display: flex;
  align-items: center;
  gap: 12px;
}

.message-icon {
  font-size: 20px;
  flex-shrink: 0;
}

.message-text {
  font-size: 14px;
  font-weight: 500;
  line-height: 1.5;
}

/* 不同类型的样式 */
.message-success {
  background-color: rgba(76, 175, 80, 0.95);
  color: white;
}

.message-error {
  background-color: rgba(244, 67, 54, 0.95);
  color: white;
}

.message-warning {
  background-color: rgba(255, 152, 0, 0.95);
  color: white;
}

.message-info {
  background-color: rgba(33, 150, 243, 0.95);
  color: white;
}

/* 动画 */
.message-fade-enter-active,
.message-fade-leave-active {
  transition: all 0.3s ease;
}

.message-fade-enter-from {
  opacity: 0;
  transform: translateX(-50%) translateY(-20px);
}

.message-fade-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(-20px);
}
</style>
