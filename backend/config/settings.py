"""
配置管理
"""
from pydantic_settings import BaseSettings
from typing import List
import os
from pathlib import Path

# 获取项目根目录
BASE_DIR = Path(__file__).resolve().parent.parent.parent

class Settings(BaseSettings):
    # 应用配置
    APP_NAME: str = "GemAI 智创"
    VERSION: str = "1.0.0"
    DEBUG: bool = True
    
    # API Keys
    OPENAI_API_KEY: str = ""
    GROQ_API_KEY: str = ""
    HUGGINGFACE_API_KEY: str = ""
    TOGETHER_API_KEY: str = ""
    
    # API 选择
    USE_FREE_API: bool = True
    TEXT_API_PROVIDER: str = "groq"  # groq, openai, together
    IMAGE_API_PROVIDER: str = "huggingface"  # huggingface, together, mock
    
    # 数据库
    DATABASE_URL: str = "postgresql://user:password@localhost/gemai"
    REDIS_URL: str = "redis://localhost:6379"
    
    # CORS
    CORS_ORIGINS: List[str] = ["http://localhost:3000", "http://localhost:3001", "http://localhost:5173"]
    
    # 文件存储
    UPLOAD_DIR: str = "./uploads"
    OUTPUT_DIR: str = "./outputs"
    
    # AI 模型配置
    DEFAULT_IMAGE_MODEL: str = "dall-e-3"
    DEFAULT_TEXT_MODEL: str = "gpt-4-turbo-preview"
    
    class Config:
        env_file = str(BASE_DIR / ".env")
        env_file_encoding = 'utf-8'
        case_sensitive = True

settings = Settings()

# 打印配置信息用于调试
if settings.DEBUG:
    print(f"📝 配置加载完成")
    print(f"🆓 免费API模式: {'启用' if settings.USE_FREE_API else '禁用'}")
    print(f"📝 文本API: {settings.TEXT_API_PROVIDER}")
    print(f"🎨 图像API: {settings.IMAGE_API_PROVIDER}")
    if settings.GROQ_API_KEY:
        print(f"🔑 Groq API Key: 已配置")
    if settings.HUGGINGFACE_API_KEY:
        print(f"🔑 Hugging Face API Key: 已配置")
    print(f"📂 .env 文件路径: {BASE_DIR / '.env'}")
