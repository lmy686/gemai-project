import { Outlet, Link } from 'react-router-dom'

export default function Layout() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-900 via-neutral-800 to-stone-900">
      <nav className="bg-stone-900/60 backdrop-blur-xl border-b border-amber-900/20 shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <Link to="/" className="inline-flex items-center gap-3 hover:opacity-80 transition-all duration-300 group">
            <div className="text-5xl transform group-hover:scale-110 transition-transform duration-300 filter drop-shadow-[0_0_20px_rgba(251,191,36,0.5)]">💎</div>
            <div className="flex flex-col">
              <span className="text-2xl font-serif font-bold bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-300 bg-clip-text text-transparent leading-tight">
                GemAI 智创
              </span>
              <span className="text-xs text-amber-200/60 tracking-wider">人工培育宝石全栈 AI 智能体</span>
            </div>
          </Link>
        </div>
      </nav>
      <main>
        <Outlet />
      </main>
    </div>
  )
}
