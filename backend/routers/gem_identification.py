"""
功能 6: AI 鉴宝 / 智能分类
上传图片即可快速识别鉴定
"""
from fastapi import APIRouter, HTTPException, UploadFile, File
from pydantic import BaseModel
from typing import Literal
from ai_modules.gem_identifier import GemIdentifier

router = APIRouter()
identifier = GemIdentifier()

class IdentificationResult(BaseModel):
    success: bool
    category: str
    type: str
    classification: str
    confidence: float
    characteristics: list[str]
    estimated_specs: dict = {}
    suggestions: list[str] = []

@router.post("/identify", response_model=IdentificationResult)
async def identify_gem(file: UploadFile = File(...)):
    """
    AI 鉴宝 - 上传图片识别
    
    识别能力：
    - 宝石品类：钻石/红宝/蓝宝/祖母绿/尖晶石
    - 材质分类：天然/培育/仿品
    - 特征标注
    
    输出简易鉴定报告，通俗易懂
    """
    try:
        # 读取图片
        image_data = await file.read()
        
        # AI 识别
        result = await identifier.identify(image_data)
        
        # 生成报告
        report = identifier.generate_report(result)
        
        return IdentificationResult(
            success=result.get("success", True),
            category=result["category"],
            type=result["type"],
            classification=result["classification"],
            confidence=result["confidence"],
            characteristics=result["characteristics"],
            estimated_specs=result.get("estimated_specs", {}),
            suggestions=result.get("suggestions", [])
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"识别失败: {str(e)}")

@router.post("/compare")
async def compare_gems(file1: UploadFile = File(...), file2: UploadFile = File(...)):
    """对比两颗宝石"""
    try:
        image1 = await file1.read()
        image2 = await file2.read()
        
        comparison = await identifier.compare(image1, image2)
        return {"success": True, "comparison": comparison}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"对比失败: {str(e)}")
