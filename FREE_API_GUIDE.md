# 🆓 免费AI API接入指南

## 概述
本指南帮助你接入完全免费的AI API，替代付费的OpenAI API。

## 推荐方案

### 方案1：Groq API（文本生成）⭐ 推荐
**优势**：
- ✅ 完全免费
- ✅ 速度极快（比OpenAI快10倍）
- ✅ 支持多种开源模型
- ✅ 每天免费额度：14,400 请求

**申请步骤**：
1. 访问：https://console.groq.com/
2. 注册账号（支持Google登录）
3. 进入 API Keys 页面
4. 点击 "Create API Key"
5. 复制API Key

**支持的模型**：
- llama-3.1-70b-versatile（推荐）
- mixtral-8x7b-32768
- gemma-7b-it

---

### 方案2：Hugging Face API（图像生成）⭐ 推荐
**优势**：
- ✅ 完全免费
- ✅ 支持多种图像生成模型
- ✅ 无请求限制

**申请步骤**：
1. 访问：https://huggingface.co/
2. 注册账号
3. 进入 Settings → Access Tokens
4. 点击 "New token"
5. 选择 "Read" 权限
6. 复制 Token

**推荐模型**：
- stabilityai/stable-diffusion-xl-base-1.0
- runwayml/stable-diffusion-v1-5
- CompVis/stable-diffusion-v1-4

---

### 方案3：Together AI（备选）
**优势**：
- ✅ 免费额度：$25
- ✅ 支持文本和图像生成
- ✅ 速度快

**申请步骤**：
1. 访问：https://api.together.xyz/
2. 注册账号
3. 进入 API Keys
4. 创建新的 API Key
5. 复制 Key

---

## 配置步骤

### 1. 获取API Keys
按照上面的步骤获取：
- Groq API Key（文本生成）
- Hugging Face Token（图像生成）

### 2. 配置 .env 文件
打开项目根目录的 `.env` 文件，填入你的API Keys：

```env
# Groq API (免费，用于文本生成)
GROQ_API_KEY=gsk_your_groq_api_key_here

# Hugging Face API (免费，用于图像生成)
HUGGINGFACE_API_KEY=hf_your_huggingface_token_here

# API 选择模式
USE_FREE_API=true
TEXT_API_PROVIDER=groq
IMAGE_API_PROVIDER=huggingface
```

### 3. 安装依赖
```bash
pip install groq huggingface_hub
```

### 4. 重启后端
```bash
cd backend
python main.py
```

---

## 使用说明

### 当前状态
- ✅ 模拟模式：所有功能使用模拟数据（无需API）
- 🔄 免费API模式：使用Groq + Hugging Face（需要配置）
- 💰 付费模式：使用OpenAI API（需要付费）

### 切换模式
在 `.env` 文件中修改：

```env
# 使用免费API
USE_FREE_API=true
TEXT_API_PROVIDER=groq
IMAGE_API_PROVIDER=huggingface

# 或使用模拟模式（无需API Key）
USE_FREE_API=false
TEXT_API_PROVIDER=mock
IMAGE_API_PROVIDER=mock
```

---

## API对比

| 功能 | OpenAI | Groq | Hugging Face | 模拟模式 |
|------|--------|------|--------------|----------|
| 文本生成 | ✅ 付费 | ✅ 免费 | ✅ 免费 | ✅ 免费 |
| 图像生成 | ✅ 付费 | ❌ | ✅ 免费 | ✅ 免费 |
| 速度 | 快 | 极快 | 中等 | 即时 |
| 质量 | 最高 | 高 | 中高 | 示例 |
| 限制 | 按量付费 | 14400/天 | 无限制 | 无限制 |

---

## 常见问题

### Q: Groq API有什么限制？
A: 每天14,400个请求，对于个人使用完全够用。

### Q: Hugging Face图像生成慢怎么办？
A: 首次使用会加载模型，之后会快很多。也可以切换到模拟模式。

### Q: 如何切换回OpenAI？
A: 在 `.env` 中设置：
```env
USE_FREE_API=false
TEXT_API_PROVIDER=openai
IMAGE_API_PROVIDER=openai
```

### Q: 可以混合使用吗？
A: 可以！例如：
```env
TEXT_API_PROVIDER=groq  # 文本用Groq
IMAGE_API_PROVIDER=mock  # 图像用模拟
```

---

## 下一步

1. ✅ 获取Groq API Key
2. ✅ 获取Hugging Face Token
3. ✅ 配置 .env 文件
4. ✅ 安装依赖
5. ✅ 重启后端测试

**祝你使用愉快！** 🎉
