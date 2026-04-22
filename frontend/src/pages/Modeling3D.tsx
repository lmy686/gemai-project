import { useState } from 'react'
import axios from 'axios'

export default function Modeling3D() {
  const [loading, setLoading] = useState(false)
  const [model, setModel] = useState<any>(null)
  const [error, setError] = useState('')
  
  const [formData, setFormData] = useState({
    jewelry_type: '钻戒',
    gem_type: '培育钻石',
    gem_size: '1克拉',
    metal: '18K金',
    ring_size: 13,
    output_format: 'STL'
  })

  const handleGenerate = async () => {
    console.log('🚀 开始生成3D模型...')
    setLoading(true)
    setError('')
    
    try {
      const requestData = {
        jewelry_type: formData.jewelry_type,
        gem_specs: {
          type: formData.gem_type,
          size: formData.gem_size,
          diameter: "6.5mm",
          depth: "4.0mm"
        },
        setting_specs: {
          height: "7.0mm",
          band_width: "2.0mm",
          prongs: 6
        },
        metal: formData.metal,
        ring_size: formData.ring_size,
        output_format: formData.output_format
      }
      
      console.log('📤 发送请求:', requestData)
      
      const response = await axios.post('http://localhost:8000/api/v1/3d/generate', requestData, {
        timeout: 30000,
        headers: {
          'Content-Type': 'application/json'
        }
      })
      
      console.log('✅ 模型生成成功:', response.data)
      setModel(response.data)
      alert('3D模型生成成功！')
    } catch (error: any) {
      console.error('❌ 生成失败 - 完整错误:', error)
      console.error('❌ 错误响应:', error.response)
      
      let errorMsg = '生成失败'
      if (error.response) {
        errorMsg = error.response.data?.detail || `服务器错误: ${error.response.status}`
      } else if (error.request) {
        errorMsg = '无法连接到后端服务器'
      } else {
        errorMsg = error.message
      }
      
      setError(errorMsg)
      alert('生成失败: ' + errorMsg)
    } finally {
      setLoading(false)
    }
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
          🎨 AI 3D 建模
        </h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 bg-black/40 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
            <h2 className="text-xl font-semibold text-white mb-6">模型参数</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-white/90 mb-2">首饰类型</label>
                <select
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-amber-400"
                  value={formData.jewelry_type}
                  onChange={(e) => setFormData({...formData, jewelry_type: e.target.value})}
                >
                  <option className="bg-slate-800">钻戒</option>
                  <option className="bg-slate-800">吊坠</option>
                  <option className="bg-slate-800">耳饰</option>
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
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-white/90 mb-2">宝石尺寸</label>
                <select
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-amber-400"
                  value={formData.gem_size}
                  onChange={(e) => setFormData({...formData, gem_size: e.target.value})}
                >
                  <option className="bg-slate-800">0.5克拉</option>
                  <option className="bg-slate-800">1克拉</option>
                  <option className="bg-slate-800">1.5克拉</option>
                  <option className="bg-slate-800">2克拉</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-white/90 mb-2">材质</label>
                <select
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-amber-400"
                  value={formData.metal}
                  onChange={(e) => setFormData({...formData, metal: e.target.value})}
                >
                  <option className="bg-slate-800">18K金</option>
                  <option className="bg-slate-800">铂金</option>
                  <option className="bg-slate-800">玫瑰金</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-white/90 mb-2">戒指尺寸</label>
                <input
                  type="number"
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-amber-400"
                  value={formData.ring_size}
                  onChange={(e) => setFormData({...formData, ring_size: Number(e.target.value)})}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-white/90 mb-2">输出格式</label>
                <select
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-amber-400"
                  value={formData.output_format}
                  onChange={(e) => setFormData({...formData, output_format: e.target.value})}
                >
                  <option className="bg-slate-800">STL</option>
                  <option className="bg-slate-800">OBJ</option>
                  <option className="bg-slate-800">STEP</option>
                </select>
              </div>

              <button
                onClick={handleGenerate}
                disabled={loading}
                className="w-full bg-gradient-to-r from-amber-500 to-yellow-600 text-white py-3 rounded-lg font-semibold hover:from-amber-600 hover:to-yellow-700 disabled:opacity-50 transition-all shadow-lg"
              >
                {loading ? '生成中...' : '🎨 生成3D模型'}
              </button>

              {error && (
                <div className="p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-200 text-sm">
                  {error}
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-2 bg-black/40 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
            <h2 className="text-xl font-semibold text-white mb-6">模型预览</h2>
            
            {loading ? (
              <div className="flex flex-col items-center justify-center h-96">
                <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-amber-400 mb-4"></div>
                <p className="text-white/80">AI 正在生成3D模型...</p>
              </div>
            ) : model === null ? (
              <div className="flex flex-col items-center justify-center h-96 bg-white/5 rounded-lg border-2 border-dashed border-white/20">
                <div className="text-6xl mb-4">🎨</div>
                <p className="text-white/60">设置参数后点击生成按钮</p>
                <p className="text-white/40 text-sm mt-2">工业级STL/OBJ格式，可直接开模</p>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="grid grid-cols-3 gap-4">
                  {model.previews.map((preview: string, index: number) => (
                    <img key={index} src={preview} alt={`预览${index + 1}`} className="w-full rounded-lg" />
                  ))}
                </div>

                <div className="bg-white/10 rounded-xl p-4 border border-white/20">
                  <h3 className="text-amber-400 font-semibold mb-3">模型规格</h3>
                  <div className="grid grid-cols-2 gap-3 text-sm text-white/80">
                    {Object.entries(model.specs).map(([key, value]) => (
                      <div key={key}>
                        <span className="text-white/60">{key}：</span>
                        <span className="font-semibold">{value as string}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white/10 rounded-xl p-4 border border-white/20">
                  <h3 className="text-amber-400 font-semibold mb-3">生产说明</h3>
                  <pre className="text-white/70 text-sm whitespace-pre-wrap">{model.notes}</pre>
                </div>

                <button className="w-full bg-amber-500/20 border border-amber-500/50 rounded-lg py-3 text-amber-400 hover:bg-amber-500/30 transition-all">
                  📥 下载模型文件
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
