import { useState } from 'react'
import axios from 'axios'

export default function ContentGeneration() {
  const [loading, setLoading] = useState(false)
  const [content, setContent] = useState('')
  const [error, setError] = useState('')
  
  const [formData, setFormData] = useState({
    content_type: '电商详情',
    gem_type: '培育钻石',
    jewelry_type: '钻戒',
    gem_size: '1克拉',
    metal: '18K金',
    audience: '25-40岁女性',
    tone: '高端',
    length: '中'
  })

  const handleGenerate = async () => {
    console.log('🚀 开始生成文案...')
    setLoading(true)
    setError('')
    
    try {
      const requestData = {
        content_type: formData.content_type,
        product_info: {
          gem_type: formData.gem_type,
          jewelry_type: formData.jewelry_type,
          gem_size: formData.gem_size,
          metal: formData.metal
        },
        target_audience: formData.audience,
        tone: formData.tone,
        length: formData.length
      }
      
      console.log('📤 发送请求:', requestData)
      
      const response = await axios.post('http://localhost:8000/api/v1/content/generate', requestData, {
        timeout: 30000,
        headers: {
          'Content-Type': 'application/json'
        }
      })
      
      console.log('✅ 收到文案:', response.data)
      setContent(response.data.content)
      alert('文案生成成功！')
    } catch (err: any) {
      console.error('❌ 生成失败:', err)
      
      let errorMsg = '生成失败'
      if (err.response) {
        errorMsg = err.response.data?.detail || `服务器错误: ${err.response.status}`
      } else if (err.request) {
        errorMsg = '无法连接到后端服务器'
      } else {
        errorMsg = err.message
      }
      
      setError(errorMsg)
      alert('生成失败: ' + errorMsg)
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(content)
    alert('文案已复制到剪贴板！')
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/133ef5f29d914b4db64f963032bead37.jpg)' }}
      ></div>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>

      <div className="relative max-w-7xl mx-auto px-4 py-12 z-10">
        <h1 className="text-4xl font-serif font-bold text-white mb-8 drop-shadow-lg">
          📝 AI 文案带货
        </h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 bg-black/40 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
            <h2 className="text-xl font-semibold text-white mb-6">文案设置</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-white/90 mb-2">文案类型</label>
                <select
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-amber-400"
                  value={formData.content_type}
                  onChange={(e) => setFormData({...formData, content_type: e.target.value})}
                >
                  <option className="bg-slate-800">电商详情</option>
                  <option className="bg-slate-800">朋友圈</option>
                  <option className="bg-slate-800">直播话术</option>
                  <option className="bg-slate-800">短视频脚本</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-white/90 mb-2">宝石类型</label>
                <select
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-amber-400"
                  value={formData.gem_type}
                  onChange={(e) => setFormData({...formData, gem_type: e.target.value})}
                >
                  <option className="bg-slate-800">培育钻石</option>
                  <option className="bg-slate-800">培育红宝石</option>
                  <option className="bg-slate-800">培育蓝宝石</option>
                  <option className="bg-slate-800">培育祖母绿</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-white/90 mb-2">首饰类型</label>
                <select
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-amber-400"
                  value={formData.jewelry_type}
                  onChange={(e) => setFormData({...formData, jewelry_type: e.target.value})}
                >
                  <option className="bg-slate-800">钻戒</option>
                  <option className="bg-slate-800">吊坠</option>
                  <option className="bg-slate-800">手链</option>
                  <option className="bg-slate-800">耳饰</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-white/90 mb-2">目标人群</label>
                <select
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-amber-400"
                  value={formData.audience}
                  onChange={(e) => setFormData({...formData, audience: e.target.value})}
                >
                  <option className="bg-slate-800">25-40岁女性</option>
                  <option className="bg-slate-800">年轻情侣</option>
                  <option className="bg-slate-800">高端客户</option>
                  <option className="bg-slate-800">大众消费者</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-white/90 mb-2">语言风格</label>
                <select
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-amber-400"
                  value={formData.tone}
                  onChange={(e) => setFormData({...formData, tone: e.target.value})}
                >
                  <option className="bg-slate-800">高端</option>
                  <option className="bg-slate-800">亲和</option>
                  <option className="bg-slate-800">专业</option>
                  <option className="bg-slate-800">活泼</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-white/90 mb-2">文案长度</label>
                <select
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-amber-400"
                  value={formData.length}
                  onChange={(e) => setFormData({...formData, length: e.target.value})}
                >
                  <option className="bg-slate-800">短</option>
                  <option className="bg-slate-800">中</option>
                  <option className="bg-slate-800">长</option>
                </select>
              </div>

              <button
                onClick={handleGenerate}
                disabled={loading}
                className="w-full bg-gradient-to-r from-amber-500 to-yellow-600 text-white py-3 rounded-lg font-semibold hover:from-amber-600 hover:to-yellow-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-amber-500/50"
              >
                {loading ? '生成中...' : '✨ 生成文案'}
              </button>

              {error && (
                <div className="mt-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-200 text-sm">
                  {error}
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-2 bg-black/40 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-white">生成文案</h2>
              {content && (
                <button
                  onClick={copyToClipboard}
                  className="px-4 py-2 bg-amber-500/20 border border-amber-500/50 rounded-lg text-amber-400 hover:bg-amber-500/30 transition-all text-sm"
                >
                  📋 复制文案
                </button>
              )}
            </div>
            
            {loading ? (
              <div className="flex flex-col items-center justify-center h-96">
                <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-amber-400 mb-4"></div>
                <p className="text-white/80">AI 正在创作文案...</p>
              </div>
            ) : content === '' ? (
              <div className="flex flex-col items-center justify-center h-96 bg-white/5 rounded-lg border-2 border-dashed border-white/20">
                <div className="text-6xl mb-4">📝</div>
                <p className="text-white/60">设置参数后点击生成按钮</p>
                <p className="text-white/40 text-sm mt-2">AI将生成高转化商用文案</p>
              </div>
            ) : (
              <div className="bg-white/10 rounded-xl p-6 border border-white/20">
                <div className="text-white/90 whitespace-pre-wrap leading-relaxed">
                  {content}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
