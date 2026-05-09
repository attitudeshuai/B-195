# 蓝星大学生科创项目管理系统

## 项目简介

蓝星是一个面向大学生科创项目的全流程管理系统，支持项目申报、评审、进度跟踪、成果展示等核心功能。

## 技术栈

### 后端
- Java 11
- Spring Boot 2.7.x
- MySQL 8
- JWT 认证

### 前端
- Vue 3
- Vite
- Axios
- ECharts

### 容器化
- Docker
- Docker Compose

## 快速启动

### 前置条件
- Docker
- Docker Compose

### 一键启动

```bash
docker compose up
```

启动后访问：
- 前端：http://localhost
- 后端：http://localhost:8081
- 测试接口：http://localhost:8081/api/test/love

### 测试账号
- 用户名：admin
- 密码：admin

## 开发模式

### 后端开发

```bash
cd backend
./mvnw spring-boot:run
```

### 前端开发

```bash
cd Fvue
npm install
npm run dev
```

## 环境变量

可通过 `.env` 文件配置：

```
MYSQL_ROOT_PASSWORD=lanx123456
MYSQL_DATABASE=lanx_db
JWT_SECRET=your-secret-key
JWT_EXPIRATION=86400000
```

## 项目结构

- `backend/` - Spring Boot 后端
- `Fvue/` - Vue 3 前端
- `docker-compose.yml` - 容器编排配置

## 功能模块

### 第一阶段（已完成）
- ✅ 用户注册
- ✅ 用户登录
- ✅ JWT 认证
- ✅ 首页数据看板

### 后续规划
- 项目管理模块
- 团队协作模块
- 评审流程模块
- 成果展示模块

## 维护团队

蓝星项目组
