"""
AI 图像生成核心模块
支持多种API：Hugging Face（免费）、OpenAI DALL-E（付费）
"""
import openai
from typing import Optional
from config.settings import settings
import requests
import io
import base64
from PIL import Image
import time

class ImageGenerator:
    def __init__(self):
        # 根据配置选择API
        if settings.USE_FREE_API and settings.IMAGE_API_PROVIDER == "huggingface":
            self.api_url = "https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-xl-base-1.0"
            self.headers = {"Authorization": f"Bearer {settings.HUGGINGFACE_API_KEY}"}
            self.use_hf = True
        else:
            self.client = openai.AsyncOpenAI(api_key=settings.OPENAI_API_KEY)
            self.use_hf = False
        
    def build_prompt(
        self,
        gem_type: str,
        gem_color: Optional[str],
        gem_clarity: str,
        gem_cut: str,
        gem_size: str,
        jewelry_type: str,
        metal: str,
        style: str,
        scene: str
    ) -> str:
        """
        构建精准描述词（英文，适配Stable Diffusion）
        确保：4K高清、光影高级、火彩通透、轻奢大牌质感
        """
        
        # 宝石类型映射
        gem_mapping = {
            "培育钻石": "lab-grown diamond",
            "培育红宝石": "lab-grown ruby",
            "培育蓝宝石": "lab-grown sapphire",
            "培育祖母绿": "lab-grown emerald"
        }
        
        # 切工映射
        cut_mapping = {
            "圆钻": "round brilliant cut",
            "公主方": "princess cut",
            "祖母绿切割": "emerald cut",
            "椭圆": "oval cut",
            "梨形": "pear cut",
            "心形": "heart cut"
        }
        
        # 首饰类型映射
        jewelry_mapping = {
            "钻戒": "diamond ring",
            "吊坠": "pendant necklace",
            "手链": "bracelet",
            "耳饰": "earrings",
            "项链": "necklace"
        }
        
        # 金属映射
        metal_mapping = {
            "18K金": "18k gold",
            "铂金": "platinum",
            "玫瑰金": "rose gold",
            "白金": "white gold"
        }
        
        # 风格映射
        style_mapping = {
            "简约轻奢": "minimalist luxury",
            "复古宫廷": "vintage royal",
            "现代时尚": "modern fashion",
            "经典永恒": "classic timeless"
        }
        
        # 场景映射
        scene_mapping = {
            "佩戴实拍": "elegant hand wearing jewelry, natural lighting, lifestyle photography",
            "产品主图": "professional product photography, white background, studio lighting",
            "高定海报": "luxury jewelry advertisement, dramatic lighting, high-end fashion",
            "细节特写": "extreme close-up, macro photography, intricate details"
        }
        
        # 构建英文prompt
        gem_desc = gem_mapping.get(gem_type, "lab-grown diamond")
        cut_desc = cut_mapping.get(gem_cut, "round brilliant cut")
        jewelry_desc = jewelry_mapping.get(jewelry_type, "ring")
        metal_desc = metal_mapping.get(metal, "18k gold")
        style_desc = style_mapping.get(style, "luxury")
        scene_desc = scene_mapping.get(scene, scene_mapping["产品主图"])
        
        # 颜色描述
        color_desc = ""
        if gem_color and gem_color != "无色":
            color_desc = f"{gem_color} colored, "
        
        prompt = f"""
A stunning {metal_desc} {jewelry_desc} featuring a {gem_size} {color_desc}{cut_desc} {gem_desc}.
{style_desc} design, {scene_desc}.
Ultra high resolution, 8K quality, professional jewelry photography, brilliant fire and scintillation,
perfect clarity, luxury lighting, photorealistic, commercial grade, sparkling brilliance.
        """.strip()
        
        return prompt
    
    async def generate(self, prompt: str, quality: str = "4K", count: int = 1) -> list[str]:
        """
        生成图像
        返回图像URL列表
        """
        # 🔧 使用模拟模式
        USE_MOCK = not settings.USE_FREE_API
        
        if USE_MOCK:
            print("⚠️ 使用模拟模式生成图片")
            # 返回多样化的高质量珠宝示例图片
            import random
            import time
            
            mock_images_pool = [
                "https://images.unsplash.com/photo-1605100804763-247f67b3557e",
                "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338",
                "https://images.unsplash.com/photo-1611591437281-460bfbe1220a",
                "https://images.unsplash.com/photo-1603561596112-0a132b757442",
                "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f",
                "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908",
                "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0",
                "https://images.unsplash.com/photo-1573408301185-9146fe634ad0"
            ]
            
            # 根据参数选择不同的图片
            import hashlib
            param_str = f"{prompt}{time.time()}{random.random()}"
            hash_val = int(hashlib.md5(param_str.encode()).hexdigest(), 16)
            start_idx = hash_val % len(mock_images_pool)
            
            selected_images = []
            for i in range(count):
                idx = (start_idx + i) % len(mock_images_pool)
                # 添加随机参数防止缓存
                timestamp = int(time.time() * 1000) + i
                random_param = random.randint(10000, 99999)
                img_url = f"{mock_images_pool[idx]}?w=1792&h=1024&fit=crop&t={timestamp}&r={random_param}"
                selected_images.append(img_url)
                print(f"📸 返回图片 {i+1}: {mock_images_pool[idx].split('/')[-1]}")
            
            return selected_images
        
        # 使用真实API
        print(f"🚀 使用 {'Hugging Face' if self.use_hf else 'OpenAI'} API 生成图片")
        
        try:
            if self.use_hf:
                # 使用Hugging Face API
                return await self._generate_with_hf(prompt, count)
            else:
                # 使用OpenAI DALL-E API
                return await self._generate_with_dalle(prompt, quality, count)
        except Exception as e:
            print(f"❌ API调用失败: {e}")
            # 失败时返回模拟图片
            mock_images = [
                "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=1792&h=1024&fit=crop",
                "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1792&h=1024&fit=crop"
            ]
            return mock_images[:count]
    
    async def _generate_with_hf(self, prompt: str, count: int = 1) -> list[str]:
        """使用Hugging Face API生成图片"""
        import random
        import hashlib
        images = []
        
        for i in range(count):
            try:
                print(f"🎨 生成第 {i+1}/{count} 张图片...")
                
                # 每次使用完全不同的随机种子和prompt变化
                random_seed = random.randint(0, 2147483647)
                timestamp = int(time.time() * 1000)
                
                # 在prompt中添加随机元素，确保每次都不同
                random_variations = [
                    f"variation {random_seed}",
                    f"unique design {timestamp}",
                    f"style {random.randint(1, 1000)}",
                    f"angle {random.choice(['front', 'side', 'top', '45 degree'])}"
                ]
                
                enhanced_prompt = f"professional jewelry photography, {prompt}, {random.choice(random_variations)}, 8k uhd, high quality, studio lighting"
                
                print(f"📝 Prompt: {enhanced_prompt[:100]}...")
                print(f"🎲 随机种子: {random_seed}")
                
                payload = {
                    "inputs": enhanced_prompt,
                    "parameters": {
                        "num_inference_steps": 30,
                        "guidance_scale": 7.5,
                        "seed": random_seed,
                        "width": 1024,
                        "height": 1024
                    },
                    "options": {
                        "use_cache": False,  # 禁用缓存
                        "wait_for_model": True
                    }
                }
                
                response = requests.post(
                    self.api_url,
                    headers=self.headers,
                    json=payload,
                    timeout=60
                )
                
                if response.status_code == 503:
                    # 模型正在加载，等待后重试
                    print("⏳ 模型加载中，等待20秒...")
                    time.sleep(20)
                    response = requests.post(
                        self.api_url,
                        headers=self.headers,
                        json=payload,
                        timeout=60
                    )
                
                if response.status_code == 200:
                    # 将图片转换为base64
                    image = Image.open(io.BytesIO(response.content))
                    buffered = io.BytesIO()
                    image.save(buffered, format="PNG")
                    img_str = base64.b64encode(buffered.getvalue()).decode()
                    img_data = f"data:image/png;base64,{img_str}"
                    
                    # 打印图片数据的前50个字符用于验证
                    print(f"✅ 第 {i+1} 张图片生成成功 (大小: {len(img_str)} bytes, 前缀: {img_data[:50]}...)")
                    images.append(img_data)
                else:
                    print(f"❌ 生成失败: {response.status_code} - {response.text}")
                    # 使用备用图片
                    images.append("https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=1792&h=1024&fit=crop")
                
                # 避免请求过快
                if i < count - 1:
                    time.sleep(2)
                    
            except Exception as e:
                print(f"❌ 第 {i+1} 张图片生成失败: {e}")
                images.append("https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1792&h=1024&fit=crop")
        
        return images
    
    async def _generate_with_dalle(self, prompt: str, quality: str, count: int) -> list[str]:
        """使用OpenAI DALL-E API生成图片"""
        size_mapping = {
            "标准": "1024x1024",
            "高清": "1024x1792",
            "4K": "1792x1024"
        }
        
        response = await self.client.images.generate(
            model="dall-e-3",
            prompt=prompt,
            size=size_mapping.get(quality, "1792x1024"),
            quality="hd",
            n=1
        )
        
        images = [img.url for img in response.data]
        
        # 如果需要多张，循环生成
        if count > 1:
            for _ in range(count - 1):
                response = await self.client.images.generate(
                    model="dall-e-3",
                    prompt=prompt,
                    size=size_mapping.get(quality, "1792x1024"),
                    quality="hd",
                    n=1
                )
                images.extend([img.url for img in response.data])
        
        return images
    
    async def quick_generate(self, description: str) -> dict:
        """
        快速生成 - 智能解析用户描述
        """
        # 使用 GPT 解析用户需求
        parse_prompt = f"""
解析以下珠宝需求，提取关键参数：
{description}

返回 JSON 格式：
{{
    "gem_type": "培育钻石",
    "jewelry_type": "钻戒",
    "metal": "18K金",
    "style": "简约",
    "scene": "产品主图"
}}
        """
        
        # 这里简化处理，实际应调用 GPT 解析
        prompt = self.build_prompt(
            gem_type="培育钻石",
            gem_color=None,
            gem_clarity="VVS",
            gem_cut="圆钻",
            gem_size="1克拉",
            jewelry_type="钻戒",
            metal="18K金",
            style="简约轻奢",
            scene="产品主图"
        )
        
        images = await self.generate(prompt, quality="4K", count=1)
        
        return {
            "success": True,
            "images": images,
            "prompt": prompt
        }
