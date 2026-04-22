"""
AI 文案创作模块
培育宝石专属，高转化全渠道文案
支持多种API：Groq（免费）、OpenAI（付费）
"""
from groq import Groq
import openai
from config.settings import settings

class ContentCreator:
    def __init__(self):
        # 根据配置选择API
        if settings.USE_FREE_API and settings.TEXT_API_PROVIDER == "groq":
            self.client = Groq(api_key=settings.GROQ_API_KEY)
            self.use_groq = True
        else:
            self.client = openai.AsyncOpenAI(api_key=settings.OPENAI_API_KEY)
            self.use_groq = False
        
        # 核心卖点库
        self.selling_points = {
            "环保": "环保无矿害，科技美学新选择",
            "性价比": "同等品质价格仅为天然宝石30-50%",
            "品质": "净度更高、颜色更纯正，实验室精准培育",
            "科技": "CVD/HPHT尖端科技，现代珠宝新标准",
            "合规": "与天然宝石化学成分完全相同，非仿品"
        }
    
    async def generate(
        self,
        content_type: str,
        product_info: dict,
        audience: str,
        tone: str,
        length: str
    ) -> str:
        """生成文案"""
        
        # 🔧 使用模拟模式
        USE_MOCK = not settings.USE_FREE_API
        
        if USE_MOCK:
            print(f"⚠️ 使用模拟模式 - 文案生成: {content_type}")
            return self._generate_mock_content(content_type, product_info, audience, tone, length)
        
        # 使用真实API
        print(f"🚀 使用 {'Groq' if self.use_groq else 'OpenAI'} API 生成文案")
        
        # 构建提示词
        prompt = self._build_prompt(content_type, product_info, audience, tone, length)
        
        try:
            if self.use_groq:
                # 使用Groq API - 使用最新模型
                response = self.client.chat.completions.create(
                    model="llama-3.3-70b-versatile",  # 最新的Groq免费模型
                    messages=[
                        {"role": "system", "content": self._get_system_prompt()},
                        {"role": "user", "content": prompt}
                    ],
                    temperature=0.7,
                    max_tokens=1024
                )
                content = response.choices[0].message.content
            else:
                # 使用OpenAI API
                response = await self.client.chat.completions.create(
                    model="gpt-4-turbo-preview",
                    messages=[
                        {"role": "system", "content": self._get_system_prompt()},
                        {"role": "user", "content": prompt}
                    ],
                    temperature=0.7
                )
                content = response.choices[0].message.content
            
            return content
        except Exception as e:
            print(f"❌ API调用失败: {e}")
            # 失败时返回模拟内容
            return self._generate_mock_content(content_type, product_info, audience, tone, length)
    
    def _generate_mock_content(self, content_type: str, product_info: dict, audience: str, tone: str, length: str) -> str:
        """生成模拟文案"""
        gem_type = product_info.get("gem_type", "培育钻石")
        jewelry_type = product_info.get("jewelry_type", "钻戒")
        
        templates = {
            "电商详情": f"""
【{gem_type}{jewelry_type}】科技美学，轻奢之选

✨ 产品亮点
• 实验室精准培育，净度VVS+，火彩璀璨
• 环保无矿害，现代科技美学新标准
• 性价比超高，同等品质仅为天然30-50%
• 18K金镶嵌，精工细作，佩戴舒适

💎 培育宝石优势
与天然宝石化学成分完全相同，非仿品
净度更高、颜色更纯正、火彩更强
环保可持续，符合现代消费理念

🎁 适合场景
求婚表白、纪念日礼物、日常轻奢、自我奖励

📦 品质保证
支持专业机构检测 | 终身售后服务 | 7天无理由退换
            """,
            "朋友圈文案": f"""
💎 新入手的{gem_type}{jewelry_type}，太美了！

培育宝石真的是宝藏选择：
✓ 火彩比天然的还要闪
✓ 净度超高，肉眼完美
✓ 价格只要天然的一半不到
✓ 环保可持续，良心消费

科技改变生活，轻奢也可以很聪明 ✨

#培育宝石 #轻奢珠宝 #科技美学
            """,
            "直播话术": f"""
【直播话术】

宝宝们看这款{gem_type}{jewelry_type}！

火彩看到了吗？超级闪！这是培育宝石，不是仿品哦，和天然的化学成分完全一样，只是在实验室里培育的。

优势在哪？
1️⃣ 净度更高 - VVS级别，肉眼完美
2️⃣ 价格更美 - 同等品质只要天然的30-50%
3️⃣ 环保可持续 - 无矿害，现代消费新选择

现在下单还送精美礼盒，限时优惠！
            """,
            "短视频脚本": f"""
【15秒短视频脚本】

镜头1（3秒）：特写宝石火彩
文字：这颗钻石只要天然的一半价格？

镜头2（5秒）：展示证书
文字：培育宝石 = 实验室培育 ≠ 仿品

镜头3（4秒）：佩戴效果
文字：净度更高 | 火彩更强 | 环保可持续

镜头4（3秒）：品牌logo
文字：科技美学，轻奢之选

#培育宝石 #性价比之王 #科技珠宝
            """
        }
        
        return templates.get(content_type, templates["电商详情"])
    
    def _get_system_prompt(self) -> str:
        """系统提示词"""
        return """
你是培育宝石文案专家，专注人工培育宝石行业。

核心原则：
1. 清晰区分天然宝石/培育宝石/仿品
2. 强调培育宝石优势：环保、性价比、高品质、科技美学
3. 合规表述，不虚假宣传
4. 高端轻奢调性，简洁大气
5. 高转化导向

禁止：
- 贬低天然宝石
- 混淆培育宝石与仿品
- 夸大宣传
- 冗余话术
        """
    
    def _build_prompt(self, content_type: str, product_info: dict, audience: str, tone: str, length: str) -> str:
        """构建提示词"""
        
        length_mapping = {
            "短": "50-100字",
            "中": "150-300字",
            "长": "400-600字"
        }
        
        prompt = f"""
生成{content_type}文案

产品信息：
{self._format_product_info(product_info)}

目标人群：{audience}
语言风格：{tone}
文案长度：{length_mapping[length]}

要求：
1. 植入培育宝石核心卖点
2. 适配{content_type}场景
3. {tone}调性
4. 高转化导向
5. 可直接商用
        """
        
        return prompt
    
    def _format_product_info(self, info: dict) -> str:
        """格式化产品信息"""
        lines = []
        for key, value in info.items():
            lines.append(f"- {key}: {value}")
        return "\n".join(lines)
    
    def extract_keywords(self, content: str) -> list[str]:
        """提取关键词"""
        keywords = [
            "培育宝石", "培育钻石", "环保", "性价比",
            "高品质", "科技", "轻奢", "定制"
        ]
        return [kw for kw in keywords if kw in content]
    
    def get_selling_points(self, product_info: dict) -> list[str]:
        """获取卖点"""
        points = []
        
        if "培育" in str(product_info):
            points.extend([
                self.selling_points["环保"],
                self.selling_points["性价比"],
                self.selling_points["品质"]
            ])
        
        return points
    
    async def batch_generate(self, products: list[dict], content_type: str) -> list[dict]:
        """批量生成"""
        results = []
        for product in products:
            content = await self.generate(
                content_type=content_type,
                product_info=product,
                audience="25-40岁女性",
                tone="高端",
                length="中"
            )
            results.append({
                "product": product,
                "content": content
            })
        return results
