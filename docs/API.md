# GemAI 智创 - API 文档

## 基础信息

- 基础URL: `http://localhost:8000/api/v1`
- 所有响应格式: JSON
- 认证方式: Bearer Token（待实现）

## 1. AI 珠宝效果图生成

### 生成效果图

```http
POST /image/generate
```

**请求体:**

```json
{
  "gem_type": "培育钻石",
  "gem_color": null,
  "gem_clarity": "VVS",
  "gem_cut": "圆钻",
  "gem_size": "1克拉",
  "jewelry_type": "钻戒",
  "metal": "18K金",
  "style": "轻奢简约",
  "scene": "产品主图",
  "quality": "4K",
  "count": 1
}
```

**响应:**

```json
{
  "success": true,
  "images": ["https://..."],
  "prompt": "...",
  "metadata": {}
}
```

### 快速生成

```http
POST /image/quick-generate?description=1克拉培育钻石戒指
```

## 2. AI 定制设计

### 创建定制方案

```http
POST /design/create
```

**请求体:**

```json
{
  "budget": 10000,
  "occasion": "求婚",
  "gender": "女",
  "style_preference": "简约轻奢",
  "special_requirements": null
}
```

**响应:**

```json
{
  "success": true,
  "solutions": [
    {
      "solution_name": "性价比优选方案",
      "gem_selection": {},
      "setting_design": {},
      "budget_breakdown": {},
      "advantages": [],
      "production_notes": ""
    }
  ],
  "recommendation": ""
}
```

## 3. AI 珠宝精修

### 图像增强

```http
POST /enhance/enhance
Content-Type: multipart/form-data
```

**参数:**
- `file`: 图片文件
- `enhancement_type`: 增强类型
- `intensity`: 强度
- `target_use`: 目标用途

## 4. AI 文案生成

### 生成文案

```http
POST /content/generate
```

**请求体:**

```json
{
  "content_type": "电商详情",
  "product_info": {
    "name": "1克拉培育钻石戒指",
    "price": 8888
  },
  "target_audience": "25-40岁女性",
  "tone": "高端",
  "length": "中"
}
```

## 5. AI 3D 建模

### 生成3D模型

```http
POST /3d/generate
```

**请求体:**

```json
{
  "jewelry_type": "钻戒",
  "gem_specs": {},
  "setting_specs": {},
  "metal": "18K金",
  "ring_size": 13,
  "output_format": "STL"
}
```

## 6. AI 鉴宝

### 识别宝石

```http
POST /identify/identify
Content-Type: multipart/form-data
```

**参数:**
- `file`: 宝石图片

**响应:**

```json
{
  "success": true,
  "gem_category": "钻石",
  "gem_type": "圆钻",
  "material_classification": "人工培育宝石",
  "confidence": 0.92,
  "characteristics": [],
  "report": ""
}
```
