"""
功能 1: AI 珠宝效果图生成
支持培育钻石、培育彩宝全品类，10秒出4K高清商用图
"""
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field
from typing import Optional, Literal
from ai_modules.image_generator import ImageGenerator

router = APIRouter()
image_gen = ImageGenerator()

class ImageGenerationRequest(BaseModel):
    # 宝石参数
    gem_type: Literal["培育钻石", "培育红宝石", "培育蓝宝石", "培育祖母绿", "培育尖晶石"]
    gem_color: Optional[str] = Field(None, description="颜色（如：鸽血红、矢车菊蓝）")
    gem_clarity: Optional[str] = Field("VVS", description="净度")
    gem_cut: Literal["圆钻", "公主方", "祖母绿切", "枕形", "心形", "椭圆", "梨形"] = "圆钻"
    gem_size: Optional[str] = Field("1克拉", description="尺寸")
    
    # 款式参数
    jewelry_type: Literal["钻戒", "吊坠", "手链", "耳饰", "项链", "排钻", "豪镶", "简镶"]
    metal: Literal["18K金", "铂金", "玫瑰金", "925银"] = "18K金"
    style: Optional[str] = Field("轻奢简约", description="风格")
    
    # 场景参数
    scene: Literal["佩戴实拍", "产品主图", "高定海报", "细节特写"] = "产品主图"
    
    # 输出参数
    quality: Literal["标准", "高清", "4K"] = "4K"
    count: int = Field(1, ge=1, le=4, description="生成数量")

class ImageGenerationResponse(BaseModel):
    success: bool
    images: list[str]
    prompt: str
    metadata: dict

@router.post("/generate", response_model=ImageGenerationResponse)
async def generate_jewelry_image(request: ImageGenerationRequest):
    """
    生成培育宝石珠宝效果图
    
    - 10秒出图
    - 4K高清
    - 商用级质量
    - 火彩通透、光影高级
    """
    try:
        print(f"🎨 收到图像生成请求:")
        print(f"  - 宝石: {request.gem_type}")
        print(f"  - 切工: {request.gem_cut}")
        print(f"  - 首饰: {request.jewelry_type}")
        print(f"  - 场景: {request.scene}")
        
        # 构建精准描述词
        prompt = image_gen.build_prompt(
            gem_type=request.gem_type,
            gem_color=request.gem_color,
            gem_clarity=request.gem_clarity,
            gem_cut=request.gem_cut,
            gem_size=request.gem_size,
            jewelry_type=request.jewelry_type,
            metal=request.metal,
            style=request.style,
            scene=request.scene
        )
        
        print(f"📝 生成的Prompt: {prompt[:100]}...")
        
        # 生成图像
        images = await image_gen.generate(
            prompt=prompt,
            quality=request.quality,
            count=request.count
        )
        
        print(f"✅ 成功生成 {len(images)} 张图片")
        
        return ImageGenerationResponse(
            success=True,
            images=images,
            prompt=prompt,
            metadata={
                "gem_type": request.gem_type,
                "jewelry_type": request.jewelry_type,
                "quality": request.quality
            }
        )
    except Exception as e:
        print(f"❌ 生成失败: {e}")
        raise HTTPException(status_code=500, detail=f"生成失败: {str(e)}")

@router.post("/quick-generate")
async def quick_generate(description: str):
    """
    快速生成 - 用户直接描述需求
    
    示例: "1克拉培育钻石戒指，18K金，简约款"
    """
    try:
        result = await image_gen.quick_generate(description)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"生成失败: {str(e)}")
