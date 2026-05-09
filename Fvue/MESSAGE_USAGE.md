# Message 组件使用说明

## 概述

已将项目中所有原生 `alert()` 弹窗替换为自定义的 Message 组件，提供更好的用户体验和视觉效果。

## 使用方法

### 1. 导入 message 工具

```javascript
import message from '../utils/message'
```

### 2. 调用方法

#### 成功提示
```javascript
message.success('操作成功！')
```

#### 错误提示
```javascript
message.error('操作失败，请重试')
```

#### 警告提示
```javascript
message.warning('两次输入的密码不一致')
```

#### 信息提示
```javascript
message.info('这是一条提示信息')
```

### 3. 自定义持续时间

默认显示 3 秒，可以自定义：

```javascript
message.success('操作成功！', 5000) // 显示 5 秒
```

### 4. 高级用法

```javascript
message({
  text: '自定义消息',
  type: 'success', // 'success' | 'error' | 'warning' | 'info'
  duration: 3000   // 毫秒，设置为 0 则不自动关闭
})
```

## 特性

- ✅ **现代化设计**：采用毛玻璃效果和渐变背景
- ✅ **平滑动画**：淡入淡出效果，提升用户体验
- ✅ **自动关闭**：默认 3 秒后自动消失
- ✅ **类型区分**：4 种消息类型，颜色和图标自动匹配
- ✅ **响应式**：适配各种屏幕尺寸
- ✅ **单例模式**：同一时间只显示一条消息，避免堆叠

## 已替换的位置

1. **Login.vue** - 登录成功提示
2. **Register.vue** - 注册成功/密码不一致提示
3. **request.js** - 所有 HTTP 错误提示（401、403、404、500 等）

## 样式说明

- **成功 (success)**: 绿色背景 + ✅ 图标
- **错误 (error)**: 红色背景 + ❌ 图标
- **警告 (warning)**: 橙色背景 + ⚠️ 图标
- **信息 (info)**: 蓝色背景 + ℹ️ 图标

## 注意事项

- Message 组件会自动挂载到 `<body>` 元素
- 同一时间只会显示一条消息（新消息会替换旧消息）
- 组件使用 Teleport 实现，确保在任何页面层级都能正确显示
