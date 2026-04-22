import { useState } from 'react'
import axios from 'axios'

export default function CustomDesign() {
  const [loading, setLoading] = useState(false)
  const [solutions, setSolutions] = useState<any[]>([])
  const [error, setError] = useState('')
  
  const [formData, setFormData] = useState({
    budget: 10000,
    occasion: '求婚',
    gender: '女',
    style_preference: '简约轻奢',
    special_requirements: ''
  })

  const handleGenerate = async () => {
    console.log('🚀 开始生成定制方案...')
    setLoading(true)
    setError('')
    
    try {
      const response = await axios.post('http://localhost:8000/api/v1/design/create', formData)
      console.log('✅ 收到方案:', response.data)
      setSolutions(response.data.solutions)
      alert('方案生成成功！')
    } catch (error: any) {
      console.error('❌ 生成失败:', error)
      const errorMsg = error.response?.data?.detail || error.message || '生成失败'
      setError(errorMsg)
      alert('生成失败: ' + errorMsg)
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
          💍 AI 定制设计
        </h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 需求输入 */}
          <div className="lg:col-span-1 bg-black/40 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
            <h2 className="text-xl font-semibold text-white mb-6">需求设置</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-white/90 mb-2">预算（元）</label>
                <input
                  type="number"
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-amber-400"
                  value={formData.budget}
                  onChange={(e) => setFormData({...formData, budget: Number(e.target.value)})}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-white/90 mb-2">佩戴场合</label>
                <select
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-amber-400"
                  value={formData.occasion}
                  onChange={(e) => setFormData({...formData, occasion: e.target.value})}
                >
                  <option className="bg-slate-800">求婚</option>
                  <option className="bg-slate-800">日常佩戴</option>
                  <option className="bg-slate-800">送礼</option>
                  <option className="bg-slate-800">纪念日</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-white/90 mb-2">性别</label>
                <select
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-amber-400"
                  value={formData.gender}
                  onChange={(e) => setFormData({...formData, gender: e.target.value})}
                >
                  <option className="bg-slate-800">女</option>
                  <option className="bg-slate-800">男</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-white/90 mb-2">风格偏好</label>
                <select
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-amber-400"
                  value={formData.style_preference}
                  onChange={(e) => setFormData({...formData, style_preference: e.target.value})}
                >
                  <option className="bg-slate-800">简约轻奢</option>
                  <option className="bg-slate-800">华丽复古</option>
                  <option className="bg-slate-800">现代时尚</option>
                  <option className="bg-slate-800">经典永恒</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-white/90 mb-2">特殊要求（可选）</label>
                <textarea
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-amber-400 h-24"
                  placeholder="例如：喜欢心形切工、需要刻字等"
                  value={formData.special_requirements}
                  onChange={(e) => setFormData({...formData, special_requirements: e.target.value})}
                />
              </div>

              <button
                onClick={handleGenerate}
                disabled={loading}
                className="w-full bg-gradient-to-r from-amber-500 to-yellow-600 text-white py-3 rounded-lg font-semibold hover:from-amber-600 hover:to-yellow-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-amber-500/50"
              >
                {loading ? '生成中...' : '✨ 生成定制方案'}
              </button>

              {error && (
                <div className="mt-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-200 text-sm">
                  {error}
                </div>
              )}
            </div>
          </div>

          {/* 方案展示 */}
          <div className="lg:col-span-2 bg-black/40 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
            <h2 className="text-xl font-semibold text-white mb-6">定制方案</h2>
            
            {loading ? (
              <div className="flex flex-col items-center justify-center h-96">
                <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-amber-400 mb-4"></div>
                <p className="text-white/80">AI 正在生成最优方案...</p>
              </div>
            ) : solutions.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-96 bg-white/5 rounded-lg border-2 border-dashed border-white/20">
                <div className="text-6xl mb-4">💍</div>
                <p className="text-white/60">填写需求后点击生成按钮</p>
                <p className="text-white/40 text-sm mt-2">AI将为您推荐3套最优方案</p>
              </div>
            ) : (
              <div className="space-y-6">
                {solutions.map((solution, index) => (
                  <div key={index} className="bg-white/10 rounded-xl p-6 border border-white/20">
                    <h3 className="text-lg font-semibold text-amber-400 mb-4">
                      方案 {index + 1}：{solution.solution_name}
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <h4 className="text-white/90 font-medium mb-2">💎 主石选择</h4>
                        <div className="text-white/70 text-sm space-y-1">
                          <p>类型：{solution.gem_selection.type}</p>
                          <p>尺寸：{solution.gem_selection.size}</p>
                          <p>净度：{solution.gem_selection.clarity}</p>
                          <p>颜色：{solution.gem_selection.color}</p>
                          <p>切工：{solution.gem_selection.cut}</p>
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="text-white/90 font-medium mb-2">⚙️ 镶嵌设计</h4>
                        <div className="text-white/70 text-sm space-y-1">
                          <p>风格：{solution.setting_design.style}</p>
                          <p>材质：{solution.setting_design.metal}</p>
                          <p>镶嵌：{solution.setting_design.prongs}</p>
                        </div>
                      </div>
                    </div>

                    <div className="mb-4">
                      <h4 className="text-white/90 font-medium mb-2">💰 预算分配</h4>
                      <div className="grid grid-cols-3 gap-2 text-sm">
                        <div className="bg-white/5 rounded p-2 text-center">
                          <p className="text-white/60">主石</p>
                          <p className="text-amber-400 font-semibold">¥{solution.budget_breakdown.主石}</p>
                        </div>
                        <div className="bg-white/5 rounded p-2 text-center">
                          <p className="text-white/60">戒托</p>
                          <p className="text-amber-400 font-semibold">¥{solution.budget_breakdown.戒托}</p>
                        </div>
                        <div className="bg-white/5 rounded p-2 text-center">
                          <p className="text-white/60">配石</p>
                          <p className="text-amber-400 font-semibold">¥{solution.budget_breakdown.配石}</p>
                        </div>
                      </div>
                    </div>

                    <div className="mb-4">
                      <h4 className="text-white/90 font-medium mb-2">✨ 方案优势</h4>
                      <ul className="text-white/70 text-sm space-y-1">
                        {solution.advantages.map((adv: string, i: number) => (
                          <li key={i}>• {adv}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="text-white/60 text-sm">
                      📦 {solution.production_notes}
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
