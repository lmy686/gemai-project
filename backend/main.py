"""
GemAI 智创 - 主应用入口
人工培育宝石全栈 AI 智能体
"""
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
import uvicorn

from routers import (
    image_generation,
    custom_design,
    image_enhancement,
    content_generation,
    modeling_3d,
    gem_identification
)
from config.settings import settings

@asynccontextmanager
async def lifespan(app: FastAPI):
    """应用生命周期管理"""
    print("🚀 GemAI 智创启动中...")
    yield
    print("👋 GemAI 智创关闭")

app = FastAPI(
    title="GemAI 智创",
    description="人工培育宝石全栈 AI 智能体",
    version="1.0.0",
    lifespan=lifespan
)

# CORS 配置
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 注册路由
app.include_router(image_generation.router, prefix="/api/v1/image", tags=["AI画图"])
app.include_router(custom_design.router, prefix="/api/v1/design", tags=["定制设计"])
app.include_router(image_enhancement.router, prefix="/api/v1/enhance", tags=["珠宝精修"])
app.include_router(content_generation.router, prefix="/api/v1/content", tags=["文案带货"])
app.include_router(modeling_3d.router, prefix="/api/v1/3d", tags=["3D建模"])
app.include_router(gem_identification.router, prefix="/api/v1/identify", tags=["AI鉴宝"])

@app.get("/")
async def root():
    return {
        "name": "GemAI 智创",
        "version": "1.0.0",
        "status": "running",
        "description": "人工培育宝石全栈 AI 智能体"
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True
    )
