# GemAI 智创 - 启动指南

## 环境准备

### 1. 安装 Python (3.10+)

**Windows:**
- 访问: https://www.python.org/downloads/
- 下载并安装 Python 3.10 或更高版本
- 安装时勾选 "Add Python to PATH"

**验证安装:**
```bash
python --version
```

### 2. 安装 Node.js (18+)

**Windows:**
- 访问: https://nodejs.org/
- 下载并安装 LTS 版本

**验证安装:**
```bash
node --version
npm --version
```

## 快速启动

### 步骤 1: 配置环境变量

```bash
# 复制环境变量模板
copy .env.example .env

# 编辑 .env 文件，填入你的 API Keys
# 必需: OPENAI_API_KEY
```

### 步骤 2: 启动后端

```bash
# 安装 Python 依赖
pip install -r requirements.txt

# 启动后端服务
cd backend
python main.py
```

后端将运行在: `http://localhost:8000`

### 步骤 3: 启动前端

**打开新的终端窗口:**

```bash
# 进入前端目录
cd frontend

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

前端将运行在: `http://localhost:3000`

### 步骤 4: 访问应用

在浏览器中打开: `http://localhost:3000`

## 获取 API Keys

### OpenAI API Key (必需)

1. 访问: https://platform.openai.com/
2. 注册/登录账号
3. 进入 API Keys 页面
4. 创建新的 API Key
5. 复制并粘贴到 `.env` 文件中

### 其他 API Keys (可选)

- **Anthropic (Claude)**: https://console.anthropic.com/
- **Stability AI**: https://platform.stability.ai/

## 常见问题

### Q: 端口被占用怎么办？

**后端端口冲突:**
编辑 `backend/main.py`，修改端口号：
```python
uvicorn.run("main:app", host="0.0.0.0", port=8001)
```

**前端端口冲突:**
编辑 `frontend/vite.config.ts`，修改端口号：
```typescript
server: { port: 3001 }
```

### Q: 依赖安装失败？

**Python 依赖:**
```bash
pip install --upgrade pip
pip install -r requirements.txt
```

**Node 依赖:**
```bash
npm cache clean --force
npm install
```

### Q: 没有 API Key 可以测试吗？

可以先查看界面和代码结构，但 AI 功能需要 API Key 才能使用。

## 项目结构

```
gemai-ai/
├── backend/          # Python 后端
│   ├── main.py      # 启动文件
│   ├── routers/     # API 路由
│   └── ai_modules/  # AI 核心模块
├── frontend/         # React 前端
│   ├── src/
│   │   ├── pages/   # 页面组件
│   │   └── App.tsx  # 主应用
│   └── package.json
└── docs/            # 文档
```

## 下一步

1. 查看 `README.md` 了解项目详情
2. 查看 `docs/API.md` 了解 API 接口
3. 查看 `PROJECT_STRUCTURE.md` 了解项目结构
4. 开始使用六大核心功能！

## 技术支持

如有问题，请查看：
- API 文档: `docs/API.md`
- 部署指南: `docs/DEPLOYMENT.md`
- 项目结构: `PROJECT_STRUCTURE.md`
