"""
测试图像生成API
"""
import requests
import json

def test_image_generation():
    print("🚀 测试图像生成API...")
    
    url = "http://localhost:8000/api/v1/image/generate"
    
    data = {
        "gem_type": "培育钻石",
        "gem_color": "无色",
        "gem_clarity": "VVS",
        "gem_cut": "圆钻",
        "gem_size": "1克拉",
        "jewelry_type": "钻戒",
        "metal": "18K金",
        "style": "简约轻奢",
        "scene": "产品主图",
        "quality": "4K",
        "count": 1
    }
    
    print(f"📤 请求URL: {url}")
    print(f"📤 请求数据: {json.dumps(data, ensure_ascii=False, indent=2)}")
    print("\n⏳ 正在生成图片（首次使用可能需要20-30秒加载模型）...\n")
    
    try:
        response = requests.post(url, json=data, timeout=120)
        
        print(f"✅ 状态码: {response.status_code}")
        
        if response.status_code == 200:
            result = response.json()
            print(f"✅ 响应: {json.dumps(result, ensure_ascii=False, indent=2)}")
            print(f"\n🎉 成功生成 {len(result.get('images', []))} 张图片！")
        else:
            print(f"❌ 错误: {response.text}")
            
    except requests.exceptions.Timeout:
        print("⏰ 请求超时（这是正常的，首次使用Hugging Face需要加载模型）")
        print("💡 建议：再试一次，第二次会快很多")
    except Exception as e:
        print(f"❌ 错误: {e}")

if __name__ == "__main__":
    test_image_generation()
