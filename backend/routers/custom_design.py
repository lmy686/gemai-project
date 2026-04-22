"""
功能 2: AI 宝石定制设计
智能推荐最优方案，最大化性价比
"""
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field
from typing import Optional, Literal
from ai_modules.design_advisor import DesignAdvisor

router = APIRouter()
advisor = DesignAdvisor()

class CustomDesignRequest(BaseModel):
    budget: float = Field(..., description="预算（元）")
    occasion: Literal["求婚", "日常", "送礼", "轻奢", "纪念日", "生日"] = "日常"
    gender: Literal["女", "男", "中性"] = "女"
    style_preference: Optional[str] = Field("简约轻奢", description="风格偏好")
    special_requirements: Optional[str] = Field(None, description="特殊要求")

class DesignSolution(BaseModel):
    solution_name: str
    gem_selection: dict
    setting_design: dict
    side_stones: Optional[dict]
    budget_breakdown: dict
    advantages: list[str]
    production_notes: str

class CustomDesignResponse(BaseModel):
    success: bool
    solutions: list[DesignSolution]
    recommendation: str

@router.post("/create", response_model=CustomDesignResponse)
async def create_custom_design(request: CustomDesignRequest):
    """
    生成3套最优定制方案
    
    - 自动选型培育宝石
    - 高性价比推荐
    - 适配工厂量产/个人定制
    """
    try:
        solutions = await advisor.generate_solutions(
            budget=request.budget,
            occasion=request.occasion,
            gender=request.gender,
            style=request.style_preference,
            requirements=request.special_requirements
        )
        
        recommendation = advisor.get_recommendation(solutions, request)
        
        return CustomDesignResponse(
            success=True,
            solutions=solutions,
            recommendation=recommendation
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"设计失败: {str(e)}")

@router.post("/optimize")
async def optimize_design(current_design: dict, target: str):
    """
    优化现有设计
    
    target: "降低成本" | "提升品质" | "简化生产"
    """
    try:
        optimized = await advisor.optimize(current_design, target)
        return {"success": True, "optimized_design": optimized}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"优化失败: {str(e)}")
