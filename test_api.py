import requests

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

try:
    response = requests.post(url, json=data)
    print(f"状态码: {response.status_code}")
    print(f"响应: {response.text}")
except Exception as e:
    print(f"错误: {e}")
