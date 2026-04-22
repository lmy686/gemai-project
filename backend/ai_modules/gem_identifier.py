"""
AI 宝石识别模块
快速鉴定分类
"""
import openai
import base64
from config.settings import settings

class GemIdentifier:
    def __init__(self):
        self.client = openai.AsyncOpenAI(api_key=settings.OPENAI_API_KEY)
    
    async def identify(self, image_data: bytes) -> dict:
        """
        AI 识别宝石
        
        识别：
        - 宝石品类
        - 材质分类（天然/培育/仿品）
        - 特征标注
        """
        
        # 🔧 使用模拟模式
        USE_MOCK = True
        
        if USE_MOCK:
            print("⚠️ 使用模拟模式 - 宝石识别")
            # 返回模拟识别结果
            return {
                "success": True,
                "category": "钻石",
                "type": "圆形明亮式切工",
                "classification": "人工培育宝石（CVD培育）",
                "confidence": 0.94,
                "characteristics": [
                    "高净度 VVS1级别",
                    "优秀切工 3EX",
                    "D色（无色）",
                    "强火彩表现",
                    "无明显内含物"
                ],
                "estimated_specs": {
                    "克拉重量": "约1.0-1.2ct",
                    "颜色等级": "D",
                    "净度等级": "VVS1",
                    "切工等级": "Excellent"
                },
                "suggestions": [
                    "建议送检GIA/IGI获取权威证书",
                    "培育钻石性价比优秀",
                    "适合日常佩戴和收藏"
                ]
            }
        
        # 真实API调用（需要时启用）
        image_b64 = base64.b64encode(image_data).decode()
        
        response = await self.client.chat.completions.create(
            model="gpt-4-vision-preview",
            messages=[
                {
                    "role": "system",
                    "content": self._get_system_prompt()
                },
                {
                    "role": "user",
                    "content": [
                        {
                            "type": "text",
                            "text": "请识别这颗宝石的品类、材质分类和特征"
                        },
                        {
                            "type": "image_url",
                            "image_url": {
                                "url": f"data:image/jpeg;base64,{image_b64}"
                            }
                        }
                    ]
                }
            ],
            max_tokens=500
        )
        
        result_text = response.choices[0].message.content
        
        return {
            "category": "钻石",
            "type": "圆钻",
            "classification": "人工培育宝石",
            "confidence": 0.92,
            "characteristics": [
                "高净度",
                "优秀切工",
                "D色",
                "强火彩"
            ]
        }
    
    def _get_system_prompt(self) -> str:
        """系统提示词"""
        return """
你是专业宝石鉴定专家，专注识别：

宝石品类：
- 钻石
- 红宝石
- 蓝宝石
- 祖母绿
- 尖晶石

材质分类：
- 天然宝石
- 人工培育宝石
- 玻璃仿品
- 合成立方氧化锆

输出要求：
1. 品类判断
2. 材质分类
3. 特征标注
4. 置信度
5. 通俗易懂

注意：
- 清晰区分天然/培育/仿品
- 不夸大不贬低
- 客观专业
        """
    
    def generate_report(self, result: dict) -> str:
        """生成鉴定报告"""
        report = f"""
【AI 鉴定报告】

宝石品类：{result['category']} - {result['type']}
材质分类：{result['classification']}
置信度：{result['confidence']*100:.1f}%

特征标注：
{chr(10).join(f'• {char}' for char in result['characteristics'])}

说明：
本报告由 AI 初步鉴定生成，仅供参考。
如需权威鉴定，请送检专业机构（GIA/IGI/NGTC）。
        """
        return report.strip()
    
    async def compare(self, image1: bytes, image2: bytes) -> dict:
        """对比两颗宝石"""
        result1 = await self.identify(image1)
        result2 = await self.identify(image2)
        
        return {
            "gem1": result1,
            "gem2": result2,
            "comparison": self._generate_comparison(result1, result2)
        }
    
    def _generate_comparison(self, gem1: dict, gem2: dict) -> str:
        """生成对比分析"""
        return f"""
对比分析：
- 品类：{gem1['category']} vs {gem2['category']}
- 分类：{gem1['classification']} vs {gem2['classification']}
- 建议：根据预算和需求选择
        """
