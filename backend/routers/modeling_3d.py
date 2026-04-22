"""
功能 5: AI 3D 建模
工业级 STL/OBJ 格式，可直接开模打版
"""
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field
from typing import Literal, Optional
from ai_modules.model_3d_generator import Model3DGenerator

router = APIRouter()
model_gen = Model3DGenerator()

class Model3DRequest(BaseModel):
    jewelry_type: Literal["钻戒", "吊坠", "手链", "耳饰", "项链"]
    gem_specs: dict = Field(..., description="宝石规格")
    setting_specs: dict = Field(..., description="镶嵌规格")
    metal: Literal["18K金", "铂金", "925银"]
    ring_size: Optional[float] = Field(None, description="戒指尺寸（仅戒指）")
    output_format: Literal["STL", "OBJ", "STEP"] = "STL"

class Model3DResponse(BaseModel):
    success: bool
    model_url: str
    previews: list[str]
    specs: dict
    notes: str
    download_ready: bool = True

@router.post("/generate", response_model=Model3DResponse)
async def generate_3d_model(request: Model3DRequest):
    """
    生成 3D 模型
    
    - STL/OBJ 工业级格式
    - 可直接 3D 打印
    - 可直接开模打版
    - 参数精准，工厂可用
    """
    try:
        result = await model_gen.generate(
            jewelry_type=request.jewelry_type,
            gem_specs=request.gem_specs,
            setting_specs=request.setting_specs,
            metal=request.metal,
            ring_size=request.ring_size,
            output_format=request.output_format
        )
        
        return Model3DResponse(
            success=result.get("success", True),
            model_url=result["model_url"],
            previews=result["previews"],
            specs=result["specs"],
            notes=result["notes"],
            download_ready=result.get("download_ready", True)
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"建模失败: {str(e)}")

@router.post("/modify")
async def modify_model(model_id: str, modifications: dict):
    """修改现有模型"""
    try:
        result = await model_gen.modify(model_id, modifications)
        return {"success": True, "modified_model": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"修改失败: {str(e)}")

@router.get("/preview/{model_id}")
async def preview_model(model_id: str):
    """预览 3D 模型"""
    try:
        preview = await model_gen.get_preview(model_id)
        return {"success": True, "preview": preview}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"预览失败: {str(e)}")
