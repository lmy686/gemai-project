"""
功能 4: AI 文案 + 带货
培育宝石专属，高转化全渠道文案
"""
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field
from typing import Literal, Optional
from ai_modules.content_creator import ContentCreator

router = APIRouter()
creator = ContentCreator()

class ContentRequest(BaseModel):
    content_type: Literal["电商详情", "朋友圈", "直播话术", "短视频脚本", "产品介绍"]
    product_info: dict = Field(..., description="产品信息")
    target_audience: Optional[str] = Field("25-40岁女性", description="目标人群")
    tone: Literal["高端", "亲和", "专业", "活泼"] = "高端"
    length: Literal["短", "中", "长"] = "中"

class ContentResponse(BaseModel):
    success: bool
    content: str
    keywords: list[str]
    selling_points: list[str]

@router.post("/generate", response_model=ContentResponse)
async def generate_content(request: ContentRequest):
    """
    生成培育宝石专属文案
    
    核心卖点：
    - 环保无矿害
    - 性价比高
    - 净度更高、颜色更纯正
    - 科技美学
    
    合规表述，清晰区分天然/培育宝石
    """
    try:
        content = await creator.generate(
            content_type=request.content_type,
            product_info=request.product_info,
            audience=request.target_audience,
            tone=request.tone,
            length=request.length
        )
        
        keywords = creator.extract_keywords(content)
        selling_points = creator.get_selling_points(request.product_info)
        
        return ContentResponse(
            success=True,
            content=content,
            keywords=keywords,
            selling_points=selling_points
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"生成失败: {str(e)}")

@router.post("/batch-generate")
async def batch_generate(products: list[dict], content_type: str):
    """批量生成文案"""
    try:
        results = await creator.batch_generate(products, content_type)
        return {"success": True, "results": results}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"批量生成失败: {str(e)}")
