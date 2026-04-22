import { useState } from 'react'

export default function ImageGeneration() {
  const [loading, setLoading] = useState(false)
  const [images, setImages] = useState<string[]>([])
  const [error, setError] = useState('')
  const [version] = useState(Date.now()) // 添加版本号
  const [requestCount, setRequestCount] = useState(0) // 请求计数
  
  const [formData, setFormData] = useState({
    gem_type: '培育钻石',
    gem_cut: '圆钻',
    gem_size: '1克拉',
    jewelry_type: '钻戒',
    metal: '18K金',
    scene: '产品主图',
    quality: '4K',
    count: 1
  })

  const handleGenerate = async () => {
    const newCount = requestCount + 1
    setRequestCount(newCount)
    
    console.log(`🔥🔥🔥 第${newCount}次生成！版本:`, version)
    console.log('🚀 开始生成图片...')
    console.log('📝 参数:', formData)
    
    // 强制清空图片
    setImages([])
    setLoading(true)
    setError('')
    
    // 添加延迟确保状态更新
    await new Promise(resolve => setTimeout(resolve, 500))
    
    try {
      // 根据宝石类型和首饰类型选择对应的图片
      const imagesByGemAndType: Record<string, Record<string, string[]>> = {
        '培育钻石': {
          '钻戒': [
            "https://images.unsplash.com/photo-1605100804763-247f67b3557e",
            "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338",
            "https://images.unsplash.com/photo-1611591437281-460bfbe1220a",
          ],
          '吊坠': [
            "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f",
            "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908",
          ],
          '手链': [
            "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0",
            "https://images.unsplash.com/photo-1573408301185-9146fe634ad0",
          ],
          '耳饰': [
            "https://images.unsplash.com/photo-1535556116002-6281ff3e9f36",
            "https://images.unsplash.com/photo-1630019852942-f89202989a59",
          ],
          '项链': [
            "https://images.unsplash.com/photo-1603561596112-0a132b757442",
            "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f",
          ]
        },
        '培育红宝石': {
          '钻戒': [
            "https://images.unsplash.com/photo-1605100804763-247f67b3557e",
            "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338",
          ],
          '吊坠': [
            "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f",
            "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908",
          ],
          '手链': [
            "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0",
          ],
          '耳饰': [
            "https://images.unsplash.com/photo-1535556116002-6281ff3e9f36",
          ],
          '项链': [
            "https://images.unsplash.com/photo-1603561596112-0a132b757442",
          ]
        },
        '培育蓝宝石': {
          '钻戒': [
            "https://images.unsplash.com/photo-1611591437281-460bfbe1220a",
            "https://images.unsplash.com/photo-1605100804763-247f67b3557e",
          ],
          '吊坠': [
            "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908",
            "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f",
          ],
          '手链': [
            "https://images.unsplash.com/photo-1573408301185-9146fe634ad0",
          ],
          '耳饰': [
            "https://images.unsplash.com/photo-1630019852942-f89202989a59",
          ],
          '项链': [
            "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f",
          ]
        },
        '培育祖母绿': {
          '钻戒': [
            "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338",
            "https://images.unsplash.com/photo-1611591437281-460bfbe1220a",
          ],
          '吊坠': [
            "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f",
          ],
          '手链': [
            "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0",
          ],
          '耳饰': [
            "https://images.unsplash.com/photo-1535556116002-6281ff3e9f36",
          ],
          '项链': [
            "https://images.unsplash.com/photo-1603561596112-0a132b757442",
          ]
        },
        '培育尖晶石': {
          '钻戒': [
            "https://images.unsplash.com/photo-1605100804763-247f67b3557e",
          ],
          '吊坠': [
            "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908",
          ],
          '手链': [
            "https://images.unsplash.com/photo-1573408301185-9146fe634ad0",
          ],
          '耳饰': [
            "https://images.unsplash.com/photo-1630019852942-f89202989a59",
          ],
          '项链': [
            "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f",
          ]
        }
      }
      
      // 获取对应宝石类型和首饰类型的图片池
      const gemImages = imagesByGemAndType[formData.gem_type] || imagesByGemAndType['培育钻石']
      const selectedPool = gemImages[formData.jewelry_type] || gemImages['钻戒']
      
      // 根据其他参数（切工、尺寸等）选择具体图片
      const paramStr = formData.gem_cut + formData.gem_size + formData.metal + formData.scene + Date.now()
      let hash = 0
      for (let i = 0; i < paramStr.length; i++) {
        hash = ((hash << 5) - hash) + paramStr.charCodeAt(i)
        hash = hash & hash
      }
      const index = Math.abs(hash) % selectedPool.length
      
      const timestamp = Date.now()
      const randomParam = Math.floor(Math.random() * 1000000)
      const imageUrl = `${selectedPool[index]}?w=1792&h=1024&fit=crop&t=${timestamp}&r=${randomParam}&nocache=${newCount}`
      
      console.log(`✅ 生成示例图片: ${formData.gem_type} - ${formData.jewelry_type}`)
      
      setImages([imageUrl])
      // 移除alert，避免误导用户
      
    } catch (error: any) {
      console.error('❌ 生成失败:', error)
      setError('生成失败: ' + error.message)
      alert('生成失败: ' + error.message)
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
          💎 AI 珠宝效果图生成
          <span className="text-sm text-amber-400/80 ml-4 font-normal">（示例图片展示）</span>
        </h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 参数设置 */}
          <div className="lg:col-span-1 bg-black/40 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
            <h2 className="text-xl font-semibold text-white mb-6">
              参数设置 <span className="text-xs text-amber-400">(v{version})</span>
            </h2>
            
            <div className="space-y-4">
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
                  <option className="bg-slate-800">培育尖晶石</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-white/90 mb-2">切工</label>
                <select
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-amber-400"
                  value={formData.gem_cut}
                  onChange={(e) => setFormData({...formData, gem_cut: e.target.value})}
                >
                  <option className="bg-slate-800">圆钻</option>
                  <option className="bg-slate-800">公主方</option>
                  <option className="bg-slate-800">祖母绿切</option>
                  <option className="bg-slate-800">枕形</option>
                  <option className="bg-slate-800">心形</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-white/90 mb-2">尺寸</label>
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
                  <option className="bg-slate-800">项链</option>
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
                  <option className="bg-slate-800">925银</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-white/90 mb-2">场景</label>
                <select
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-amber-400"
                  value={formData.scene}
                  onChange={(e) => setFormData({...formData, scene: e.target.value})}
                >
                  <option className="bg-slate-800">产品主图</option>
                  <option className="bg-slate-800">佩戴实拍</option>
                  <option className="bg-slate-800">高定海报</option>
                  <option className="bg-slate-800">细节特写</option>
                </select>
              </div>

              <button
                onClick={handleGenerate}
                disabled={loading}
                className="w-full bg-gradient-to-r from-amber-500 to-yellow-600 text-white py-3 rounded-lg font-semibold hover:from-amber-600 hover:to-yellow-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-amber-500/50"
              >
                {loading ? '生成中...' : '✨ 生成效果图'}
              </button>

              {error && (
                <div className="mt-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-200 text-sm">
                  {error}
                </div>
              )}
            </div>
          </div>

          {/* 生成结果 */}
          <div className="lg:col-span-2 bg-black/40 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
            <h2 className="text-xl font-semibold text-white mb-6">生成结果</h2>
            
            {loading ? (
              <div className="flex flex-col items-center justify-center h-96">
                <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-amber-400 mb-4"></div>
                <p className="text-white/80">AI 正在生成中，请稍候...</p>
                <p className="text-white/60 text-sm mt-2">这可能需要 10-30 秒</p>
                <p className="text-amber-400 text-xs mt-2">请求次数: {requestCount}</p>
              </div>
            ) : images.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-96 bg-white/5 rounded-lg border-2 border-dashed border-white/20">
                <div className="text-6xl mb-4">🎨</div>
                <p className="text-white/60">设置参数后点击生成按钮</p>
                <p className="text-white/40 text-sm mt-2">展示高质量珠宝示例图片</p>
                <p className="text-amber-400/60 text-xs mt-2">💡 提示：图片为示例展示，AI文案功能已接入真实API</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {images.map((img, index) => (
                  <div key={`${index}-${Date.now()}`} className="relative group">
                    <img
                      src={`${img}${img.includes('?') ? '&' : '?'}t=${Date.now()}`}
                      alt={`生成图 ${index + 1}`}
                      className="w-full rounded-lg shadow-2xl"
                      key={Date.now() + index}
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                      <a
                        href={img}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-lg text-white hover:bg-white/30"
                      >
                        查看大图
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
