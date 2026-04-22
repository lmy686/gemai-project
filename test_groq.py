"""
测试Groq API是否正常工作
"""
from groq import Groq
import os
from dotenv import load_dotenv

# 加载环境变量
load_dotenv()

# 获取API Key
api_key = os.getenv("GROQ_API_KEY")

if not api_key:
    print("❌ 未找到GROQ_API_KEY")
    exit(1)

print(f"✅ API Key已加载: {api_key[:20]}...")

try:
    # 创建客户端
    client = Groq(api_key=api_key)
    
    print("🚀 正在调用Groq API...")
    
    # 测试调用
    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",  # 最新模型
        messages=[
            {"role": "system", "content": "你是一个珠宝文案专家"},
            {"role": "user", "content": "为培育钻石戒指写一段50字的宣传文案"}
        ],
        temperature=0.7,
        max_tokens=200
    )
    
    content = response.choices[0].message.content
    
    print("✅ Groq API调用成功！")
    print("\n生成的文案：")
    print("-" * 50)
    print(content)
    print("-" * 50)
    
except Exception as e:
    print(f"❌ Groq API调用失败: {e}")
    print("\n可能的原因：")
    print("1. API Key不正确")
    print("2. 网络连接问题（需要科学上网）")
    print("3. API配额用完")
