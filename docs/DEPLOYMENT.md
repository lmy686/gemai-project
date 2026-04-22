# GemAI 智创 - 部署指南

## 本地开发环境

### 1. 后端部署

```bash
# 创建虚拟环境
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# 安装依赖
pip install -r requirements.txt

# 配置环境变量
cp .env.example .env
# 编辑 .env 填入 API Keys

# 启动后端
cd backend
python main.py
```

后端运行在: `http://localhost:8000`

### 2. 前端部署

```bash
cd frontend

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

前端运行在: `http://localhost:3000`

## 生产环境部署

### 使用 Docker

```bash
# 构建镜像
docker-compose build

# 启动服务
docker-compose up -d
```

### 使用云服务

#### 后端（推荐 Railway / Render）

1. 连接 GitHub 仓库
2. 设置环境变量
3. 部署 `backend` 目录

#### 前端（推荐 Vercel / Netlify）

1. 连接 GitHub 仓库
2. 设置构建命令: `npm run build`
3. 设置输出目录: `dist`
4. 配置环境变量（API URL）

## 环境变量配置

### 必需配置

- `OPENAI_API_KEY`: OpenAI API 密钥
- `DATABASE_URL`: 数据库连接字符串

### 可选配置

- `ANTHROPIC_API_KEY`: Claude API 密钥
- `STABILITY_API_KEY`: Stable Diffusion API 密钥
- `REDIS_URL`: Redis 连接字符串

## 性能优化

1. 启用 Redis 缓存
2. 配置 CDN 加速图片
3. 使用负载均衡
4. 启用 Gzip 压缩
