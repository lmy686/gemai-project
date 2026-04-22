import { useState } from 'react'

export default function ImageEnhancement() {
  const [previewUrl, setPreviewUrl] = useState('')
  const [enhanced, setEnhanced] = useState(false)

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      setPreviewUrl(e.target?.result as string)
      setEnhanced(false)
    }
    reader.readAsDataURL(file)
  }

  const handleEnhance = () => {
    setEnhanced(true)
    alert('图像增强完成！（模拟模式）\n\n实际效果：\n• 火彩增强 +25%\n• 通透度提亮 +30%\n• 清晰度优化 +20%')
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
          ✨ AI 珠宝精修
        </h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-black/40 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
            <h2 className="text-xl font-semibold text-white mb-6">原图上传</h2>
            
            <label className="block">
              <div className="border-2 border-dashed border-white/30 rounded-xl p-8 text-center cursor-pointer hover:border-amber-400 transition-all">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                {previewUrl ? (
                  <img src={previewUrl} alt="原图" className="max-h-96 mx-auto rounded-lg" />
                ) : (
                  <>
                    <div className="text-6xl mb-4">📸</div>
                    <p className="text-white/80 mb-2">点击上传珠宝图片</p>
                    <p className="text-white/50 text-sm">支持 JPG、PNG 格式</p>
                  </>
                )}
              </div>
            </label>

            {previewUrl && (
              <button
                onClick={handleEnhance}
                className="w-full mt-4 bg-gradient-to-r from-amber-500 to-yellow-600 text-white py-3 rounded-lg font-semibold hover:from-amber-600 hover:to-yellow-700 transition-all shadow-lg"
              >
                ✨ 一键精修
              </button>
            )}
          </div>

          <div className="bg-black/40 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
            <h2 className="text-xl font-semibold text-white mb-6">精修效果</h2>
            
            {!previewUrl ? (
              <div className="flex flex-col items-center justify-center h-96 bg-white/5 rounded-lg border-2 border-dashed border-white/20">
                <div className="text-6xl mb-4">✨</div>
                <p className="text-white/60">上传图片后自动精修</p>
                <p className="text-white/40 text-sm mt-2">火彩增强 | 通透提亮 | 背景优化</p>
              </div>
            ) : enhanced ? (
              <div>
                <div className="relative">
                  <img src={previewUrl} alt="精修后" className="w-full rounded-lg mb-4" style={{filter: 'brightness(1.15) contrast(1.1) saturate(1.2)'}} />
                  <div className="absolute top-2 right-2 bg-amber-500/80 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    ✨ 已增强
                  </div>
                </div>
                <div className="bg-white/10 rounded-lg p-4 text-white/80 text-sm space-y-2">
                  <p className="font-semibold text-amber-400 mb-2">✅ 优化完成</p>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="bg-white/5 rounded p-2 text-center">
                      <p className="text-xs text-white/60">火彩增强</p>
                      <p className="text-amber-400 font-bold">+25%</p>
                    </div>
                    <div className="bg-white/5 rounded p-2 text-center">
                      <p className="text-xs text-white/60">通透度</p>
                      <p className="text-amber-400 font-bold">+30%</p>
                    </div>
                    <div className="bg-white/5 rounded p-2 text-center">
                      <p className="text-xs text-white/60">清晰度</p>
                      <p className="text-amber-400 font-bold">+20%</p>
                    </div>
                  </div>
                  <p className="text-xs text-white/50 mt-3">💡 模拟模式：使用CSS滤镜模拟增强效果</p>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-96 text-white/60">
                点击"一键精修"开始处理
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
