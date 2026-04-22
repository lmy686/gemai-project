// 测试axios请求
const axios = require('axios');

async function testRequest() {
    console.log('🚀 测试axios请求...');
    
    try {
        const response = await axios.post('http://localhost:8000/api/v1/content/generate', {
            content_type: "电商详情",
            product_info: {
                gem_type: "培育钻石",
                jewelry_type: "钻戒",
                gem_size: "1克拉",
                metal: "18K金"
            },
            target_audience: "25-40岁女性",
            tone: "高端",
            length: "中"
        }, {
            timeout: 30000,
            headers: {
                'Content-Type': 'application/json'
            }
        });
        
        console.log('✅ 成功！');
        console.log('状态码:', response.status);
        console.log('响应:', JSON.stringify(response.data, null, 2));
    } catch (error) {
        console.error('❌ 失败！');
        if (error.response) {
            console.error('响应错误:', error.response.status, error.response.data);
        } else if (error.request) {
            console.error('请求错误:', error.message);
        } else {
            console.error('其他错误:', error.message);
        }
    }
}

testRequest();
