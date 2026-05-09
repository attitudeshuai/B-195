<template>
  <div class="home-container">
    <!-- 顶部导航栏 -->
    <header class="header">
      <div class="container">
        <div class="header-content">
          <div class="logo-section">
            <h1 class="logo">🌟 蓝星</h1>
            <span class="tagline">科创项目管理系统</span>
          </div>
          
          <div class="user-section">
            <span class="welcome">欢迎，{{ userInfo.username }}</span>
            <span class="role-badge">{{ userInfo.role === 'ADMIN' ? '管理员' : '用户' }}</span>
            <button @click="handleLogout" class="btn btn-secondary btn-sm">退出登录</button>
          </div>
        </div>
      </div>
    </header>
    
    <!-- 主内容区 -->
    <main class="main-content">
      <div class="container">
        <!-- 欢迎横幅 -->
        <div class="welcome-banner fade-in">
          <h2>欢迎来到蓝星项目管理系统</h2>
          <p>这里是大学生科创项目的全流程管理平台</p>
        </div>
        
        <!-- 数据统计卡片 -->
        <div class="stats-grid">
          <StatsCard
            title="总项目数"
            :value="stats.totalProjects"
            icon="📊"
            color="primary"
          />
          <StatsCard
            title="进行中"
            :value="stats.ongoingProjects"
            icon="🚀"
            color="success"
          />
          <StatsCard
            title="已完成"
            :value="stats.completedProjects"
            icon="✅"
            color="warning"
          />
          <StatsCard
            title="团队成员"
            :value="stats.teamMembers"
            icon="👥"
            color="secondary"
          />
        </div>
        
        <!-- 图表区域 -->
        <div class="charts-section">
          <div class="card chart-card">
            <h3 class="chart-title">项目进度趋势</h3>
            <div ref="chartRef" class="chart-container"></div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import * as echarts from 'echarts'
import StatsCard from '../components/StatsCard.vue'
import confirm from '../utils/confirm'

const router = useRouter()

// 用户信息
const userInfo = ref({
  username: '',
  role: ''
})

// 统计数据
const stats = ref({
  totalProjects: 24,
  ongoingProjects: 12,
  completedProjects: 8,
  teamMembers: 36
})

const chartRef = ref(null)

// 初始化图表
const initChart = () => {
  if (!chartRef.value) return
  
  const chart = echarts.init(chartRef.value)
  
  const option = {
    tooltip: {
      trigger: 'axis'
    },
    legend: {
      data: ['新建项目', '完成项目']
    },
    xAxis: {
      type: 'category',
      data: ['1月', '2月', '3月', '4月', '5月', '6月']
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        name: '新建项目',
        type: 'line',
        data: [3, 5, 4, 6, 8, 5],
        smooth: true,
        itemStyle: { color: '#b8d3e5' }
      },
      {
        name: '完成项目',
        type: 'line',
        data: [2, 3, 3, 4, 5, 4],
        smooth: true,
        itemStyle: { color: '#c7dac1' }
      }
    ]
  }
  
  chart.setOption(option)
  
  // 响应式
  window.addEventListener('resize', () => {
    chart.resize()
  })
}

// 退出登录
const handleLogout = async () => {
  const ok = await confirm({
    title: '温馨提示',
    message: '您确定要退出当前账号吗？退出后将返回登录页面。',
    icon: ''
  })
  
  if (ok) {
    localStorage.removeItem('token')
    localStorage.removeItem('userInfo')
    router.push('/login')
  }
}

onMounted(() => {
  // 获取用户信息
  const storedUserInfo = localStorage.getItem('userInfo')
  if (storedUserInfo) {
    userInfo.value = JSON.parse(storedUserInfo)
  }
  
  // 初始化图表
  initChart()
})
</script>

<style scoped>
.home-container {
  min-height: 100vh;
  background-color: var(--bg-primary);
}

/* 头部 */
.header {
  background-color: var(--bg-card);
  border-bottom: 1px solid var(--border-color);
  padding: 16px 0;
  box-shadow: var(--shadow-sm);
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo-section {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo {
  font-size: 28px;
  font-weight: 700;
  background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.tagline {
  font-size: 14px;
  color: var(--text-secondary);
}

.user-section {
  display: flex;
  align-items: center;
  gap: 12px;
}

.welcome {
  font-size: 14px;
  color: var(--text-primary);
}

.role-badge {
  padding: 4px 12px;
  background-color: var(--color-primary);
  color: var(--text-primary);
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

.btn-sm {
  padding: 8px 16px;
  font-size: 14px;
}

/* 主内容 */
.main-content {
  padding: 32px 0;
}

/* 欢迎横幅 */
.welcome-banner {
  background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
  padding: 48px;
  border-radius: 16px;
  text-align: center;
  margin-bottom: 32px;
  box-shadow: var(--shadow-md);
}

.welcome-banner h2 {
  font-size: 32px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.welcome-banner p {
  font-size: 16px;
  color: var(--text-secondary);
}

/* 统计卡片网格 */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 20px;
  margin-bottom: 32px;
}

/* 图表区域 */
.charts-section {
  margin-bottom: 32px;
}

.chart-card {
  padding: 24px;
}

.chart-title {
  font-size: 20px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 20px;
}

.chart-container {
  width: 100%;
  height: 400px;
}

/* 响应式 */
@media (max-width: 768px) {
  .header-content {
    flex-direction: column;
    gap: 16px;
  }
  
  .welcome-banner {
    padding: 32px 24px;
  }
  
  .welcome-banner h2 {
    font-size: 24px;
  }
  
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .chart-container {
    height: 300px;
  }
}

</style>
