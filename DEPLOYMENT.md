# 🚀 GemAI 智创 - 部署指南

## 项目架构
- **前端**: React + TypeScript + Vite
- **后端**: Python FastAPI

## 部署方案

### 方案1：前端Netlify + 后端Render（推荐）

#### 步骤1：部署后端到Render

1. 访问 https://render.com/
2. 注册并登录
3. 点击 "New +" → "Web Service"
4. 连接你的GitHub仓库
5. 配置：
   - **Name**: gemai-backend
   - **Root Directory**: backend
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `uvicorn main:app --host 0.0.0.0 --port $PORT`
   - **Environment**: Python 3
6. 添加环境变量：
   ```
   GROQ_API_KEY=你的Groq API Key
   HUGGINGFACE_API_KEY=你的HuggingFace Token
   USE_FREE_API=true
   TEXT_API_PROVIDER=groq
   IMAGE_API_PROVIDER=mock
   ```
7. 点击 "Create Web Service"
8. 等待部署完成，记录后端URL（如：https://gemai-backend.onrender.com）

#### 步骤2：部署前端到Netlify

1. 访问 https://www.netlify.com/
2. 注册并登录
3. 点击 "Add new site" → "Import an existing project"
4. 选择 "Deploy with GitHub"
5. 授权并选择你的仓库
6. 配置：
   - **Base directory**: frontend
   - **Build command**: `npm run build`
   - **Publish directory**: frontend/dist
7. 点击 "Deploy site"
8. 部署完成后，进入 "Site settings" → "Environment variables"
9. 添加环境变量：
   ```
   VITE_API_URL=https://gemai-backend.onrender.com
   ```
10. 重新部署

#### 步骤3：更新前端API地址

前端需要修改API请求地址，使用环境变量：

在 `frontend/src/pages/ContentGeneration.tsx` 等文件中：
```typescript
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'
const response = await axios.post(`${API_URL}/api/v1/content/generate`, ...)
```

---

### 方案2：全栈部署到Vercel

1. 访问 https://vercel.com/
2. 注册并登录
3. 点击 "Add New" → "Project"
4. 导入GitHub仓库
5. 配置前端和后端分别部署

---

### 方案3：使用Railway（最简单）

1. 访问 https://railway.app/
2. 注册并登录
3. 点击 "New Project" → "Deploy from GitHub repo"
4. Railway会自动检测前后端并部署

---

## 本地测试部署配置

### 前端构建测试
```bash
cd frontend
npm run build
npm run preview
```

### 后端生产模式测试
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8000
```

---

## 环境变量清单

### 后端环境变量
```env
GROQ_API_KEY=你的Groq API Key
HUGGINGFACE_API_KEY=你的HuggingFace Token
USE_FREE_API=true
TEXT_API_PROVIDER=groq
IMAGE_API_PROVIDER=mock
CORS_ORIGINS=["https://你的前端域名.netlify.app"]
```

### 前端环境变量
```env
VITE_API_URL=https://你的后端域名.onrender.com
```

---

## 注意事项

1. **CORS配置**: 部署后需要在后端`.env`中添加前端域名到`CORS_ORIGINS`
2. **API Key安全**: 不要将API Key提交到GitHub，使用平台的环境变量功能
3. **免费额度**: 
   - Netlify: 100GB带宽/月
   - Render: 750小时/月（免费版会休眠）
   - Railway: $5免费额度
4. **冷启动**: Render免费版15分钟无请求会休眠，首次访问需要等待30秒

---

## 快速部署命令

### 使用Netlify CLI部署前端
```bash
npm install -g netlify-cli
cd frontend
netlify login
netlify init
netlify deploy --prod
```

---

## 故障排查

### 前端无法连接后端
- 检查CORS配置
- 检查后端URL是否正确
- 检查后端是否正常运行

### 后端启动失败
- 检查Python版本（需要3.10+）
- 检查依赖是否完整安装
- 检查环境变量是否配置

### API调用失败
- 检查Groq API Key是否有效
- 检查网络连接
- 查看后端日志

---

## 推荐部署组合

**最佳方案**：
- 前端：Netlify（免费，快速）
- 后端：Render（免费，支持Python）

**备选方案**：
- 全栈：Railway（最简单，但有免费额度限制）
- 全栈：Vercel（需要配置Serverless Functions）

---

## 部署后测试

1. 访问前端URL
2. 测试AI文案生成功能
3. 检查图片展示功能
4. 测试所有6个功能模块

---

**祝部署顺利！** 🎉
