<template>
  <div class="stats-card" :class="`stats-card-${color}`">
    <div class="stats-icon">{{ icon }}</div>
    <div class="stats-content">
      <div class="stats-value">{{ value }}</div>
      <div class="stats-title">{{ title }}</div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    required: true
  },
  value: {
    type: [Number, String],
    required: true
  },
  icon: {
    type: String,
    required: true
  },
  color: {
    type: String,
    default: 'primary',
    validator: (value) => ['primary', 'secondary', 'success', 'warning'].includes(value)
  }
})
</script>

<style scoped>
.stats-card {
  background-color: var(--bg-card);
  border-radius: var(--border-radius);
  padding: 24px;
  display: flex;
  align-items: center;
  gap: 16px;
  box-shadow: var(--shadow-sm);
  transition: all 0.3s ease;
}

.stats-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
}

.stats-icon {
  width: 64px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32px;
  border-radius: 12px;
  flex-shrink: 0;
}

.stats-card-primary .stats-icon {
  background-color: var(--color-primary);
}

.stats-card-secondary .stats-icon {
  background-color: var(--color-secondary);
}

.stats-card-success .stats-icon {
  background-color: var(--color-success);
}

.stats-card-warning .stats-icon {
  background-color: var(--color-warning);
}

.stats-content {
  flex: 1;
}

.stats-value {
  font-size: 32px;
  font-weight: 700;
  color: var(--text-primary);
  line-height: 1;
  margin-bottom: 8px;
}

.stats-title {
  font-size: 14px;
  color: var(--text-secondary);
  font-weight: 500;
}

@media (max-width: 768px) {
  .stats-card {
    padding: 20px;
  }
  
  .stats-icon {
    width: 48px;
    height: 48px;
    font-size: 24px;
  }
  
  .stats-value {
    font-size: 24px;
  }
  
  .stats-title {
    font-size: 13px;
  }
}
</style>
