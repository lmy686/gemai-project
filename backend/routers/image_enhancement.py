"""
功能 3: AI 珠宝修图 / 精修
一键商业级优化，保真不造假
"""
from fastapi import APIRouter, HTTPException, UploadFile, File
from pydantic import BaseModel
from typing import Literal
from ai_modules.image_enhancer import ImageEnhancer

router = APIRouter()
enhancer = ImageEnhancer()

class EnhancementRequest(BaseModel):
    enhancement_type: Literal["火彩增强", "通透度提亮", "净度优化", "金属抛光", "背景优化", "全面精修"]
    intensity: Literal["轻度", "中度", "重度"] = "中度"
    target_use: Literal["电商", "直播", "朋友圈", "高端海报"] = "电商"

class EnhancementResponse(BaseModel):
    success: bool
    enhanced_image_url: str
    before_after_comparison: str
    enhancements_applied: list[str]

@router.post("/enhance", response_model=EnhancementResponse)
async def enhance_jewelry_image(
    file: UploadFile = File(...),
    enhancement_type: str = "全面精修",
    intensity: str = "中度",
    target_use: str = "电商"
):
    """
    AI 珠宝精修
    
    优化项：
    - 宝石：火彩增强、通透度提亮、净度优化
    - 金属：抛光提亮、质感升级、去除瑕疵
    - 背景：极简高端、适配各渠道
    
    规则：保真不造假，只优化视觉质感
    """
    try:
        # 读取图片
        image_data = await file.read()
        
        # AI 增强
        result = await enhancer.enhance(
            image_data=image_data,
            enhancement_type=enhancement_type,
            intensity=intensity,
            target_use=target_use
        )
        
        return EnhancementResponse(
            success=True,
            enhanced_image_url=result["enhanced_url"],
            before_after_comparison=result["comparison_url"],
            enhancements_applied=result["applied"]
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"精修失败: {str(e)}")

@router.post("/batch-enhance")
async def batch_enhance(files: list[UploadFile] = File(...)):
    """批量精修"""
    try:
        results = []
        for file in files:
            image_data = await file.read()
            result = await enhancer.enhance(image_data, "全面精修", "中度", "电商")
            results.append(result)
        
        return {"success": True, "results": results}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"批量精修失败: {str(e)}")

@router.post("/remove-background")
async def remove_background(file: UploadFile = File(...)):
    """一键抠图 - 纯白背景"""
    try:
        image_data = await file.read()
        result = await enhancer.remove_background(image_data)
        return {"success": True, "image_url": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"抠图失败: {str(e)}")
