# 🚀 快速部署到Netlify

## 最简单的方法（推荐）

### 1. 准备GitHub仓库
```bash
# 初始化Git（如果还没有）
git init
git add .
git commit -m "Initial commit"

# 创建GitHub仓库并推送
# 访问 https://github.com/new 创建新仓库
git remote add origin https://github.com/你的用户名/gemai.git
git push -u origin main
```

### 2. 在Netlify部署前端

1. 访问 https://app.netlify.com/
2. 点击 "Add new site" → "Import an existing project"
3. 选择 "GitHub"
4. 选择你的 `gemai` 仓库
5. 配置构建设置：
   - **Base directory**: `frontend`
   - **Build command**: `npm run build`
   - **Publish directory**: `frontend/dist`
6. 点击 "Deploy site"

### 3. 部署后端（选择一个）

#### 选项A：Render（推荐，免费）
1. 访问 https://render.com/
2. 点击 "New +" → "Web Service"
3. 连接GitHub仓库
4. 配置：
   - Root Directory: `backend`
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
5. 添加环境变量（见下方）
6. 点击 "Create Web Service"

#### 选项B：Railway（最简单）
1. 访问 https://railway.app/
2. 点击 "New Project" → "Deploy from GitHub repo"
3. 选择仓库，Railway会自动检测并部署

### 4. 配置环境变量

#### 后端环境变量（在Render/Railway中添加）
```
GROQ_API_KEY=你的Groq_API密钥
USE_FREE_API=true
TEXT_API_PROVIDER=groq
IMAGE_API_PROVIDER=mock
CORS_ORIGINS=["https://你的netlify域名.netlify.app"]
```

#### 前端环境变量（在Netlify中添加）
1. 进入Netlify项目
2. Site settings → Environment variables
3. 添加：
```
VITE_API_URL=https://你的后端域名.onrender.com
```

### 5. 完成！

访问你的Netlify域名，项目就部署好了！

---

## 注意事项

⚠️ **重要**：
1. 不要将`.env`文件提交到GitHub
2. 在`.gitignore`中确保包含`.env`
3. 后端免费版会在15分钟无请求后休眠
4. 首次访问可能需要等待30秒唤醒

---

## 当前项目状态

✅ 已配置好的文件：
- `netlify.toml` - Netlify配置
- `.gitignore` - 已排除敏感文件
- `frontend/package.json` - 前端依赖
- `backend/requirements.txt` - 后端依赖

📝 需要你做的：
1. 创建GitHub仓库
2. 推送代码
3. 在Netlify和Render注册账号
4. 按照上面步骤部署

---

**预计部署时间：10-15分钟** ⏱️
