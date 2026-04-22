# GemAI 智创 - 项目结构

```
gemai-ai/
├── backend/                    # Python FastAPI 后端
│   ├── main.py                # 应用入口
│   ├── config/                # 配置管理
│   │   ├── __init__.py
│   │   └── settings.py        # 环境变量配置
│   ├── routers/               # API 路由
│   │   ├── __init__.py
│   │   ├── image_generation.py      # 功能1: AI画图
│   │   ├── custom_design.py         # 功能2: 定制设计
│   │   ├── image_enhancement.py     # 功能3: 珠宝精修
│   │   ├── content_generation.py    # 功能4: 文案带货
│   │   ├── modeling_3d.py           # 功能5: 3D建模
│   │   └── gem_identification.py    # 功能6: AI鉴宝
│   └── ai_modules/            # AI 核心模块
│       ├── __init__.py
│       ├── image_generator.py       # 图像生成引擎
│       ├── image_enhancer.py        # 图像增强引擎
│       ├── design_advisor.py        # 设计顾问
│       ├── content_creator.py       # 文案创作
│       ├── model_3d_generator.py    # 3D建模
│       └── gem_identifier.py        # 宝石识别
│
├── frontend/                   # React + TypeScript 前端
│   ├── src/
│   │   ├── App.tsx            # 应用主组件
│   │   ├── main.tsx           # 入口文件
│   │   ├── index.css          # 全局样式
│   │   ├── components/        # 通用组件
│   │   │   └── Layout.tsx     # 布局组件
│   │   └── pages/             # 页面组件
│   │       ├── Home.tsx                # 首页
│   │       ├── ImageGeneration.tsx     # AI画图页
│   │       ├── CustomDesign.tsx        # 定制设计页
│   │       ├── ImageEnhancement.tsx    # 珠宝精修页
│   │       ├── ContentGeneration.tsx   # 文案带货页
│   │       ├── Modeling3D.tsx          # 3D建模页
│   │       └── GemIdentification.tsx   # AI鉴宝页
│   ├── package.json           # 依赖配置
│   ├── vite.config.ts         # Vite 配置
│   ├── tailwind.config.js     # Tailwind 配置
│   ├── tsconfig.json          # TypeScript 配置
│   └── index.html             # HTML 模板
│
├── docs/                       # 文档
│   ├── API.md                 # API 文档
│   └── DEPLOYMENT.md          # 部署指南
│
├── requirements.txt            # Python 依赖
├── .env.example               # 环境变量示例
├── .gitignore                 # Git 忽略配置
├── README.md                  # 项目说明
└── PROJECT_STRUCTURE.md       # 本文件
```

## 核心技术栈

### 后端
- **框架**: FastAPI
- **AI引擎**: OpenAI GPT-4 / DALL-E 3
- **图像处理**: Pillow / OpenCV
- **数据库**: PostgreSQL + Redis

### 前端
- **框架**: React 18 + TypeScript
- **路由**: React Router v6
- **状态管理**: Zustand + React Query
- **样式**: Tailwind CSS
- **构建工具**: Vite

## 六大核心功能

1. **AI 珠宝效果图生成** - 10秒出4K高清商用图
2. **AI 宝石定制设计** - 智能推荐最优方案
3. **AI 珠宝修图/精修** - 一键商业级优化
4. **AI 文案+带货** - 全渠道高转化文案
5. **AI 3D 建模** - 工业级开模打版
6. **AI 鉴宝/智能分类** - 快速识别鉴定

## 开发规范

- 后端遵循 RESTful API 设计
- 前端采用函数式组件 + Hooks
- 代码注释清晰，便于维护
- 所有功能模块化，易于扩展
