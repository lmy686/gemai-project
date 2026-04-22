# 📦 Netlify 手动上传部署指南

## 方法1：直接拖拽上传（最简单）

### 步骤1：构建前端项目
在项目根目录打开命令行，执行：
```bash
cd frontend
npm install
npm run build
```
这会在 `frontend/dist` 文件夹中生成构建后的文件。

### 步骤2：上传到Netlify
1. 打开 Netlify 网站（你截图中的页面）
2. 找到"上传您的项目文件"区域
3. **直接拖拽 `frontend/dist` 整个文件夹**到上传区域
4. 等待上传完成

✅ 完成！你的前端就部署好了！

---

## 方法2：使用压缩包上传

### 步骤1：构建前端
```bash
cd frontend
npm install
npm run build
```

### 步骤2：创建压缩包
**Windows用户**：
1. 进入 `frontend/dist` 文件夹
2. 选中所有文件（Ctrl+A）
3. 右键 → "发送到" → "压缩(zipped)文件夹"
4. 命名为 `gemai-frontend.zip`

**或使用命令行**：
```bash
cd frontend/dist
tar -czf ../../gemai-frontend.zip *
```

### 步骤3：上传到Netlify
1. 在Netlify页面点击"上传您的项目文件"
2. 选择 `gemai-frontend.zip`
3. 上传

---

## ⚠️ 重要提示

### 只上传前端构建文件
- ✅ 上传：`frontend/dist` 文件夹
- ❌ 不要上传：整个项目、backend文件夹、node_modules

### 后端需要单独部署
Netlify只能部署前端静态文件，后端需要部署到其他平台：
- **Render**（推荐）：https://render.com/
- **Railway**：https://railway.app/
- **Vercel**：https://vercel.com/

---

## 📋 完整部署清单

### 前端部署（Netlify）
- [x] 构建前端：`npm run build`
- [x] 上传 `frontend/dist` 文件夹
- [ ] 配置环境变量（后端URL）

### 后端部署（Render/Railway）
- [ ] 注册Render账号
- [ ] 连接GitHub仓库
- [ ] 配置环境变量（Groq API Key）
- [ ] 部署后端

### 连接前后端
- [ ] 获取后端URL
- [ ] 在Netlify添加环境变量：`VITE_API_URL`
- [ ] 重新部署前端

---

## 🎯 快速开始

**现在就可以做的**：
1. 打开命令行
2. 执行：
   ```bash
   cd E:\baoshi\frontend
   npm run build
   ```
3. 等待构建完成
4. 将 `E:\baoshi\frontend\dist` 文件夹拖到Netlify上传区域

**5分钟后你的前端就上线了！** 🎉

---

## 💡 提示

- 前端部署后可以立即访问，但AI文案功能需要后端支持
- 图片展示功能不需要后端，可以直接使用
- 建议先部署前端看效果，再部署后端

---

需要帮助？查看 `DEPLOYMENT.md` 获取完整部署指南。
