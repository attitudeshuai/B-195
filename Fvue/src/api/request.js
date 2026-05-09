import axios from 'axios'
import message from '../utils/message'

// 创建 axios 实例
const request = axios.create({
  baseURL: import.meta.env.PROD ? '' : 'http://localhost:8081',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// 请求拦截器
request.interceptors.request.use(
  config => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`
    }
    return config
  },
  error => {
    console.error('请求错误：', error)
    return Promise.reject(error)
  }
)

// 响应拦截器
request.interceptors.response.use(
  response => {
    const { code, message: msg, data } = response.data

    if (code === 200) {
      return data
    } else {
      console.error('业务错误：', msg)
      message.error(msg || '操作失败')
      return Promise.reject(new Error(msg || '操作失败'))
    }
  },
  error => {
    console.error('响应错误：', error)

    if (error.response) {
      const { status } = error.response

      if (status === 401) {
        message.error('未登录或登录已过期，请重新登录')
        localStorage.removeItem('token')
        localStorage.removeItem('userInfo')
        window.location.href = '/login'
      } else if (status === 403) {
        message.error('没有权限访问')
      } else if (status === 404) {
        message.error('请求的资源不存在')
      } else if (status === 500) {
        message.error('服务器错误，请稍后重试')
      } else {
        message.error(error.response.data?.message || '网络错误')
      }
    } else {
      message.error('网络连接失败，请检查网络设置')
    }

    return Promise.reject(error)
  }
)

export default request
