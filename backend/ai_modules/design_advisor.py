"""
AI 定制设计顾问
智能推荐最优方案，最大化性价比
"""
from typing import Optional

class DesignAdvisor:
    async def generate_solutions(
        self,
        budget: float,
        occasion: str,
        gender: str,
        style: str,
        requirements: Optional[str]
    ) -> list[dict]:
        """
        生成3套最优定制方案
        """
        solutions = []
        
        # 方案1: 性价比优选
        solutions.append({
            "solution_name": "性价比优选方案",
            "gem_selection": self._select_gem_for_budget(budget * 0.6, "高性价比"),
            "setting_design": self._design_setting(style, "简约"),
            "side_stones": self._select_side_stones(budget * 0.15),
            "budget_breakdown": {
                "主石": budget * 0.6,
                "戒托": budget * 0.25,
                "配石": budget * 0.15
            },
            "advantages": [
                "培育宝石性价比最高",
                "净度颜色优于天然同价位",
                "适合日常佩戴",
                "易于量产定制"
            ],
            "production_notes": "标准工艺，7-10天交付"
        })
        
        # 方案2: 品质升级
        solutions.append({
            "solution_name": "品质升级方案",
            "gem_selection": self._select_gem_for_budget(budget * 0.7, "高品质"),
            "setting_design": self._design_setting(style, "精致"),
            "side_stones": self._select_side_stones(budget * 0.1),
            "budget_breakdown": {
                "主石": budget * 0.7,
                "戒托": budget * 0.2,
                "配石": budget * 0.1
            },
            "advantages": [
                "主石克拉数更大",
                "切工火彩更优",
                "适合重要场合",
                "保值性更好"
            ],
            "production_notes": "精工制作，10-15天交付"
        })
        
        # 方案3: 设计感方案
        solutions.append({
            "solution_name": "设计感方案",
            "gem_selection": self._select_gem_for_budget(budget * 0.5, "平衡"),
            "setting_design": self._design_setting(style, "独特"),
            "side_stones": self._select_side_stones(budget * 0.25),
            "budget_breakdown": {
                "主石": budget * 0.5,
                "戒托": budget * 0.25,
                "配石": budget * 0.25
            },
            "advantages": [
                "设计独特吸睛",
                "配石丰富层次感",
                "适合个性表达",
                "社交传播性强"
            ],
            "production_notes": "定制设计，15-20天交付"
        })
        
        return solutions
    
    def _select_gem_for_budget(self, gem_budget: float, priority: str) -> dict:
        """根据预算选择宝石"""
        if gem_budget < 3000:
            return {
                "type": "培育钻石",
                "size": "0.5克拉",
                "clarity": "VS",
                "color": "F-G",
                "cut": "圆钻",
                "estimated_price": gem_budget
            }
        elif gem_budget < 8000:
            return {
                "type": "培育钻石",
                "size": "1克拉",
                "clarity": "VVS",
                "color": "D-E",
                "cut": "圆钻",
                "estimated_price": gem_budget
            }
        else:
            return {
                "type": "培育钻石",
                "size": "1.5克拉",
                "clarity": "IF",
                "color": "D",
                "cut": "圆钻",
                "estimated_price": gem_budget
            }
    
    def _design_setting(self, style: str, level: str) -> dict:
        """设计戒托"""
        return {
            "style": style,
            "level": level,
            "metal": "18K金",
            "prongs": "六爪" if level == "简约" else "密镶",
            "features": ["抛光工艺", "舒适内圈"]
        }
    
    def _select_side_stones(self, budget: float) -> Optional[dict]:
        """选择配石"""
        if budget < 500:
            return None
        return {
            "type": "培育钻石碎钻",
            "count": "16-20颗",
            "total_carat": "0.2克拉",
            "arrangement": "环绕镶嵌"
        }
    
    def get_recommendation(self, solutions: list[dict], request) -> str:
        """生成推荐建议"""
        if request.occasion == "求婚":
            return "推荐方案2（品质升级），求婚场合建议主石克拉数优先，培育钻石性价比高，可选更大克拉数。"
        elif request.budget < 5000:
            return "推荐方案1（性价比优选），预算内最大化主石品质，培育宝石优势明显。"
        else:
            return "推荐方案3（设计感方案），预算充足可追求设计独特性，提升整体美感。"
    
    async def optimize(self, current_design: dict, target: str) -> dict:
        """优化设计"""
        optimized = current_design.copy()
        
        if target == "降低成本":
            optimized["optimization"] = "简化配石，优化戒托工艺，保持主石品质"
        elif target == "提升品质":
            optimized["optimization"] = "升级主石净度，增加配石数量"
        elif target == "简化生产":
            optimized["optimization"] = "采用标准镶嵌工艺，减少定制环节"
        
        return optimized
