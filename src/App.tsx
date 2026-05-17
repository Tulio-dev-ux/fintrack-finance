import { useState } from 'react'
import { Overview } from './pages/Overview'
import { Transactions } from './pages/Transactions'
import { Budget } from './pages/Budget'
import { LayoutDashboard, ArrowLeftRight, PieChart, Wallet, TrendingUp } from 'lucide-react'

type Page = 'overview' | 'transactions' | 'budget'

const nav = [
  { id: 'overview',     label: 'Overview',      icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions',   icon: ArrowLeftRight },
  { id: 'budget',       label: 'Budget',         icon: PieChart },
] as const

export default function App() {
  const [page, setPage] = useState<Page>('overview')

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Top nav */}
      <header className="border-b border-white/5 bg-[#111]">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-cyan-500 flex items-center justify-center">
              <TrendingUp size={14} className="text-white" />
            </div>
            <span className="font-bold text-white text-sm">FinTrack</span>
          </div>
          <nav className="flex items-center gap-1">
            {nav.map(({ id, label, icon: Icon }) => (
              <button key={id} onClick={() => setPage(id)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${page === id ? 'bg-cyan-500/20 text-cyan-400' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
              >
                <Icon size={15} />{label}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-cyan-600/30 flex items-center justify-center text-xs font-bold text-cyan-400">TB</div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6">
        {page === 'overview'     && <Overview />}
        {page === 'transactions' && <Transactions />}
        {page === 'budget'       && <Budget />}
      </main>
    </div>
  )
}
