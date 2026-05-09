# 蓝星系统 API 接口文档

## 基础信息

- **Base URL**: `http://localhost:8081`
- **接口格式**: JSON
- **字符编码**: UTF-8

## 统一响应格式

```json
{
  "code": 200,
  "message": "操作成功",
  "data": {}
}
```

### 响应状态码

| code | 说明 |
|------|------|
| 200 | 成功 |
| 400 | 参数错误 |
| 401 | 未授权 |
| 403 | 禁止访问 |
| 404 | 资源不存在 |
| 500 | 服务器错误 |
| 1001 | 用户不存在 |
| 1002 | 用户已存在 |
| 1003 | 密码错误 |
| 1004 | Token无效 |
| 1005 | Token已过期 |

## 接口列表

### 1. 测试接口

#### 1.1 Love 测试

**接口描述**：测试后端连通性，不受任何拦截器/鉴权影响

**请求方式**：GET

**请求路径**：`/api/test/love`

**请求参数**：无

**响应示例**：

```json
{
  "love": true
}
```

---

### 2. 认证接口

#### 2.1 用户注册

**接口描述**：注册新用户账号

**请求方式**：POST

**请求路径**：`/api/auth/register`

**请求头**：
```
Content-Type: application/json
```

**请求参数**：

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| username | String | 是 | 用户名，3-50个字符 |
| password | String | 是 | 密码，6-20个字符 |

**请求示例**：

```json
{
  "username": "zhangsan",
  "password": "123456"
}
```

**响应示例**：

```json
{
  "code": 200,
  "message": "注册成功",
  "data": {
    "userId": 2,
    "username": "zhangsan"
  }
}
```

**错误示例**：

```json
{
  "code": 1002,
  "message": "用户已存在",
  "data": null
}
```

---

#### 2.2 用户登录

**接口描述**：用户登录并获取 Token

**请求方式**：POST

**请求路径**：`/api/auth/login`

**请求头**：
```
Content-Type: application/json
```

**请求参数**：

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| username | String | 是 | 用户名 |
| password | String | 是 | 密码 |

**请求示例**：

```json
{
  "username": "admin",
  "password": "admin"
}
```

**响应示例**：

```json
{
  "code": 200,
  "message": "登录成功",
  "data": {
    "token": "eyJhbGciOiJIUzUxMiJ9.eyJ1c2VySWQiOjEsInVzZXJuYW1lIjoiYWRtaW4iLCJyb2xlIjoiQURNSU4iLCJzdWIiOiJhZG1pbiIsImlhdCI6MTcwNjY4MDAwMCwiZXhwIjoxNzA2NzY2NDAwfQ.xxx",
    "username": "admin",
    "role": "ADMIN",
    "userId": 1
  }
}
```

**错误示例**：

```json
{
  "code": 1001,
  "message": "用户不存在",
  "data": null
}
```

```json
{
  "code": 1003,
  "message": "密码错误",
  "data": null
}
```

---

#### 2.3 获取当前用户信息

**接口描述**：获取当前登录用户的信息

**请求方式**：GET

**请求路径**：`/api/auth/info`

**请求头**：
```
Authorization: Bearer {token}
```

**请求参数**：无

**响应示例**：

```json
{
  "code": 200,
  "message": "操作成功",
  "data": {
    "username": "admin",
    "role": "ADMIN"
  }
}
```

---

## 认证说明

### Token 使用方式

登录成功后，将返回的 `token` 保存在本地（localStorage 或其他存储），后续请求需要在请求头中携带：

```
Authorization: Bearer {token}
```

### Token 有效期

默认有效期为 24 小时（86400000 毫秒），可通过环境变量 `JWT_EXPIRATION` 配置。

---

## 错误处理

### 参数校验错误

```json
{
  "code": 400,
  "message": "用户名不能为空",
  "data": null
}
```

### 未授权

```json
{
  "code": 401,
  "message": "未授权",
  "data": null
}
```

### 服务器错误

```json
{
  "code": 500,
  "message": "系统异常，请联系管理员",
  "data": null
}
```

---

## 测试用例

### 使用 curl 测试

#### 测试连通性

```bash
curl http://localhost:8081/api/test/love
```

#### 注册用户

```bash
curl -X POST http://localhost:8081/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"test001","password":"123456"}'
```

#### 登录

```bash
curl -X POST http://localhost:8081/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin"}'
```

#### 获取用户信息

```bash
curl http://localhost:8081/api/auth/info \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## 后续扩展接口（规划中）

### 3. 项目管理

- `POST /api/projects` - 创建项目
- `GET /api/projects` - 项目列表
- `GET /api/projects/{id}` - 项目详情
- `PUT /api/projects/{id}` - 更新项目
- `DELETE /api/projects/{id}` - 删除项目

### 4. 团队管理

- `POST /api/teams` - 创建团队
- `GET /api/teams` - 团队列表
- `POST /api/teams/{id}/members` - 添加成员
- `DELETE /api/teams/{id}/members/{userId}` - 移除成员

### 5. 评审管理

- `POST /api/reviews` - 提交评审
- `GET /api/reviews` - 评审列表
- `PUT /api/reviews/{id}` - 更新评审

---

## 更新日志

- **v1.0.0** (2026-01-20)
  - 初始版本
  - 实现用户注册、登录功能
  - 实现 JWT 认证
