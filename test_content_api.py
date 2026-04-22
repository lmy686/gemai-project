"""
直接测试文案生成API
"""
import requests
import json

url = "http://localhost:8000/api/v1/content/generate"

data = {
    "content_type": "电商详情",
    "product_info": {
        "gem_type": "培育钻石",
        "jewelry_type": "钻戒",
        "gem_size": "1克拉",
        "metal": "18K金"
    },
    "target_audience": "25-40岁女性",
    "tone": "高端",
    "length": "中"
}

print("🚀 测试文案生成API...")
print(f"📤 请求URL: {url}")
print(f"📤 请求数据: {json.dumps(data, ensure_ascii=False, indent=2)}")

try:
    response = requests.post(url, json=data, timeout=10)
    print(f"\n✅ 状态码: {response.status_code}")
    print(f"✅ 响应: {json.dumps(response.json(), ensure_ascii=False, indent=2)}")
except Exception as e:
    print(f"\n❌ 错误: {e}")
