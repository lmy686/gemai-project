export default function Home() {
  const features = [
    {
      title: 'AI 珠宝效果图',
      desc: '10秒出4K高清商用图',
      icon: '🎨',
      link: '/image-gen',
      gradient: 'from-amber-400 to-yellow-600'
    },
    {
      title: 'AI 定制设计',
      desc: '智能推荐最优方案',
      icon: '💎',
      link: '/design',
      gradient: 'from-rose-400 to-pink-600'
    },
    {
      title: 'AI 珠宝精修',
      desc: '一键商业级优化',
      icon: '✨',
      link: '/enhance',
      gradient: 'from-yellow-400 to-amber-600'
    },
    {
      title: 'AI 文案带货',
      desc: '全渠道高转化文案',
      icon: '📝',
      link: '/content',
      gradient: 'from-orange-400 to-red-600'
    },
    {
      title: 'AI 3D 建模',
      desc: '工业级开模打版',
      icon: '🔷',
      link: '/3d',
      gradient: 'from-cyan-400 to-blue-600'
    },
    {
      title: 'AI 鉴宝',
      desc: '快速识别鉴定',
      icon: '🔍',
      link: '/identify',
      gradient: 'from-purple-400 to-indigo-600'
    }
  ]

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* 背景图片 */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/133ef5f29d914b4db64f963032bead37.jpg)',
        }}
      ></div>
      
      {/* 深色遮罩层 */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70"></div>
      
      {/* 温暖的金色光晕叠加 */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-yellow-600/10 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-4 py-20 z-10">
        {/* 标题区域 */}
        <div className="text-center mb-20">
          <div className="inline-block mb-8">
            <div className="text-8xl mb-4 filter drop-shadow-[0_0_40px_rgba(251,191,36,0.8)]">💎</div>
          </div>
          <h1 className="text-6xl md:text-7xl font-serif font-bold mb-6 text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)] whitespace-nowrap tracking-wide">
            GemAI 智创
          </h1>
          <p className="text-2xl text-white/95 font-light mb-6 tracking-widest drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
            人工培育宝石全栈 AI 智能体
          </p>
          <div className="flex items-center justify-center gap-4 text-sm text-white/90 font-light tracking-wider">
            <span className="px-5 py-2 bg-black/40 backdrop-blur-md rounded-full border border-white/20">高端轻奢</span>
            <span className="px-5 py-2 bg-black/40 backdrop-blur-md rounded-full border border-white/20">极简专业</span>
            <span className="px-5 py-2 bg-black/40 backdrop-blur-md rounded-full border border-white/20">科技珠宝</span>
          </div>
        </div>

        {/* 功能卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => (
            <a
              key={index}
              href={feature.link}
              className="group relative bg-black/30 backdrop-blur-xl rounded-2xl p-8 border border-white/10 hover:border-white/30 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-amber-900/40 overflow-hidden"
            >
              {/* 金色光晕背景 */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
              
              {/* 大理石质感 */}
              <div className="absolute inset-0 bg-gradient-to-br from-stone-700/10 to-transparent"></div>
              
              {/* 内容 */}
              <div className="relative z-10">
                <div className="text-5xl mb-6 transform group-hover:scale-110 transition-transform duration-300 filter group-hover:drop-shadow-[0_0_20px_rgba(251,191,36,0.6)]">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-serif font-semibold text-white mb-3 group-hover:text-amber-200 transition-colors drop-shadow-lg">
                  {feature.title}
                </h3>
                <p className="text-white/80 group-hover:text-white/90 transition-colors text-sm drop-shadow-md">
                  {feature.desc}
                </p>
              </div>

              {/* 金色边框光效 */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-amber-500/0 via-amber-400/30 to-amber-500/0 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500"></div>
            </a>
          ))}
        </div>

        {/* 核心优势 */}
        <div className="text-center">
          <div className="inline-block bg-black/40 backdrop-blur-xl rounded-3xl p-12 border border-white/20 shadow-2xl shadow-black/50">
            <h3 className="text-3xl font-serif font-bold text-white mb-10 tracking-wide drop-shadow-lg">
              核心优势
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
              <div className="group">
                <div className="text-5xl mb-4 transform group-hover:scale-125 transition-transform duration-300 filter group-hover:drop-shadow-[0_0_20px_rgba(251,191,36,0.6)]">🌱</div>
                <div className="text-white/90 font-light tracking-wide drop-shadow-md">环保无矿害</div>
              </div>
              <div className="group">
                <div className="text-5xl mb-4 transform group-hover:scale-125 transition-transform duration-300 filter group-hover:drop-shadow-[0_0_20px_rgba(251,191,36,0.6)]">💰</div>
                <div className="text-white/90 font-light tracking-wide drop-shadow-md">性价比高</div>
              </div>
              <div className="group">
                <div className="text-5xl mb-4 transform group-hover:scale-125 transition-transform duration-300 filter group-hover:drop-shadow-[0_0_20px_rgba(251,191,36,0.6)]">💎</div>
                <div className="text-white/90 font-light tracking-wide drop-shadow-md">净度更高</div>
              </div>
              <div className="group">
                <div className="text-5xl mb-4 transform group-hover:scale-125 transition-transform duration-300 filter group-hover:drop-shadow-[0_0_20px_rgba(251,191,36,0.6)]">🔬</div>
                <div className="text-white/90 font-light tracking-wide drop-shadow-md">科技美学</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
