import { useState } from 'react'
import axios from 'axios'

export default function GemIdentification() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [error, setError] = useState('')
  const [previewUrl, setPreviewUrl] = useState('')

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // 显示预览
    const reader = new FileReader()
    reader.onload = (e) => {
      setPreviewUrl(e.target?.result as string)
    }
    reader.readAsDataURL(file)

    // 开始识别
    console.log('🚀 开始识别宝石...')
    setLoading(true)
    setError('')
    setResult(null)
    
    try {
      const formData = new FormData()
      formData.append('file', file)
      
      const response = await axios.post('http://localhost:8000/api/v1/identify/identify', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      })
      
      console.log('✅ 识别结果:', response.data)
      setResult(response.data)
      alert('识别成功！')
    } catch (error: any) {
      console.error('❌ 识别失败:', error)
      const errorMsg = error.response?.data?.detail || error.message || '识别失败'
      setError(errorMsg)
      alert('识别失败: ' + errorMsg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* 背景 */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/133ef5f29d914b4db64f963032bead37.jpg)' }}
      ></div>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>

      <div className="relative max-w-7xl mx-auto px-4 py-12 z-10">
        <h1 className="text-4xl font-serif font-bold text-white mb-8 drop-shadow-lg">
          🔍 AI 鉴宝
        </h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* 上传区域 */}
          <div className="bg-black/40 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
            <h2 className="text-xl font-semibold text-white mb-6">上传图片</h2>
            
            <div className="space-y-4">
              <label className="block">
                <div className="border-2 border-dashed border-white/30 rounded-xl p-8 text-center cursor-pointer hover:border-amber-400 transition-all">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  {previewUrl ? (
                    <img src={previewUrl} alt="预览" className="max-h-96 mx-auto rounded-lg" />
                  ) : (
                    <>
                      <div className="text-6xl mb-4">📸</div>
                      <p className="text-white/80 mb-2">点击上传宝石图片</p>
                      <p className="text-white/50 text-sm">支持 JPG、PNG 格式</p>
                    </>
                  )}
                </div>
              </label>

              {previewUrl && (
                <button
                  onClick={() => {
                    setPreviewUrl('')
                    setResult(null)
                    setError('')
                  }}
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white hover:bg-white/20 transition-all"
                >
                  重新上传
                </button>
              )}

              {error && (
                <div className="p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-200 text-sm">
                  {error}
                </div>
              )}
            </div>
          </div>

          {/* 识别结果 */}
          <div className="bg-black/40 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
            <h2 className="text-xl font-semibold text-white mb-6">鉴定结果</h2>
            
            {loading ? (
              <div className="flex flex-col items-center justify-center h-96">
                <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-amber-400 mb-4"></div>
                <p className="text-white/80">AI 正在识别中...</p>
              </div>
            ) : result === null ? (
              <div className="flex flex-col items-center justify-center h-96 bg-white/5 rounded-lg border-2 border-dashed border-white/20">
                <div className="text-6xl mb-4">💎</div>
                <p className="text-white/60">上传图片后自动识别</p>
                <p className="text-white/40 text-sm mt-2">快速鉴定宝石品类和材质</p>
              </div>
            ) : (
              <div className="space-y-6">
                {/* 基本信息 */}
                <div className="bg-white/10 rounded-xl p-4 border border-white/20">
                  <h3 className="text-amber-400 font-semibold mb-3">基本信息</h3>
                  <div className="space-y-2 text-white/80">
                    <div className="flex justify-between">
                      <span>宝石品类：</span>
                      <span className="font-semibold">{result.category}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>切工类型：</span>
                      <span className="font-semibold">{result.type}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>材质分类：</span>
                      <span className="font-semibold text-amber-400">{result.classification}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>置信度：</span>
                      <span className="font-semibold">{(result.confidence * 100).toFixed(1)}%</span>
                    </div>
                  </div>
                </div>

                {/* 特征标注 */}
                <div className="bg-white/10 rounded-xl p-4 border border-white/20">
                  <h3 className="text-amber-400 font-semibold mb-3">特征标注</h3>
                  <ul className="space-y-2 text-white/80">
                    {result.characteristics.map((char: string, index: number) => (
                      <li key={index} className="flex items-start">
                        <span className="text-amber-400 mr-2">•</span>
                        <span>{char}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 规格估计 */}
                {result.estimated_specs && (
                  <div className="bg-white/10 rounded-xl p-4 border border-white/20">
                    <h3 className="text-amber-400 font-semibold mb-3">规格估计</h3>
                    <div className="grid grid-cols-2 gap-3 text-sm text-white/80">
                      {Object.entries(result.estimated_specs).map(([key, value]) => (
                        <div key={key} className="bg-white/5 rounded p-2">
                          <p className="text-white/60 text-xs">{key}</p>
                          <p className="font-semibold">{value as string}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 建议 */}
                {result.suggestions && (
                  <div className="bg-amber-500/10 rounded-xl p-4 border border-amber-500/30">
                    <h3 className="text-amber-400 font-semibold mb-3">💡 专业建议</h3>
                    <ul className="space-y-2 text-white/80 text-sm">
                      {result.suggestions.map((suggestion: string, index: number) => (
                        <li key={index} className="flex items-start">
                          <span className="text-amber-400 mr-2">•</span>
                          <span>{suggestion}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* 免责声明 */}
                <div className="text-white/50 text-xs text-center p-3 bg-white/5 rounded-lg">
                  ⚠️ 本报告由AI初步鉴定生成，仅供参考。如需权威鉴定，请送检专业机构（GIA/IGI/NGTC）。
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
