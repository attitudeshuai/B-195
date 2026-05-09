<template>
  <div class="register-container">
    <div class="register-box fade-in">
      <div class="register-header">
        <h1 class="logo">🌟 蓝星</h1>
        <p class="subtitle">创建您的账号</p>
      </div>
      
      <form @submit.prevent="handleRegister" class="register-form">
        <div class="form-group">
          <label class="form-label">用户名</label>
          <input
            v-model="registerForm.username"
            type="text"
            class="input"
            placeholder="请输入用户名（3-50字符）"
            minlength="3"
            maxlength="50"
            required
          />
        </div>
        
        <div class="form-group">
          <label class="form-label">密码</label>
          <input
            v-model="registerForm.password"
            type="password"
            class="input"
            placeholder="请输入密码（6-20字符）"
            minlength="6"
            maxlength="20"
            required
          />
        </div>
        
        <div class="form-group">
          <label class="form-label">确认密码</label>
          <input
            v-model="confirmPassword"
            type="password"
            class="input"
            placeholder="请再次输入密码"
            required
          />
        </div>
        
        <button type="submit" class="btn btn-primary btn-block" :disabled="loading">
          {{ loading ? '注册中...' : '注册' }}
        </button>
      </form>
      
      <div class="register-footer">
        <span>已有账号？</span>
        <router-link to="/login">立即登录</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { register } from '../api/auth'
import message from '../utils/message'

const router = useRouter()

const registerForm = ref({
  username: '',
  password: ''
})

const confirmPassword = ref('')
const loading = ref(false)

const handleRegister = async () => {
  if (loading.value) return
  
  // 验证密码
  if (registerForm.value.password !== confirmPassword.value) {
    message.warning('两次输入的密码不一致')
    return
  }
  
  try {
    loading.value = true
    await register(registerForm.value)
    
    message.success('注册成功！请登录')
    router.push('/login')
  } catch (error) {
    console.error('注册失败：', error)
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.register-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--color-secondary) 0%, var(--color-accent) 100%);
  padding: 20px;
}

.register-box {
  width: 100%;
  max-width: 420px;
  background-color: var(--bg-card);
  border-radius: 16px;
  padding: 40px;
  box-shadow: var(--shadow-lg);
}

.register-header {
  text-align: center;
  margin-bottom: 32px;
}

.logo {
  font-size: 48px;
  font-weight: 700;
  background: linear-gradient(135deg, var(--color-secondary), var(--color-accent));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 8px;
}

.subtitle {
  font-size: 14px;
  color: var(--text-secondary);
}

.register-form {
  margin-bottom: 24px;
}

.btn-block {
  width: 100%;
  margin-top: 8px;
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.register-footer {
  text-align: center;
  font-size: 14px;
  color: var(--text-secondary);
  padding-top: 24px;
  border-top: 1px solid var(--border-color);
}

.register-footer a {
  margin-left: 8px;
  font-weight: 500;
}

@media (max-width: 768px) {
  .register-box {
    padding: 32px 24px;
  }
  
  .logo {
    font-size: 40px;
  }
}
</style>
