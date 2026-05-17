import { useState } from 'react'
import { Search, Filter } from 'lucide-react'

const all = [
  { name: 'Salary',        category: 'Income',        amount: 5600,   date: 'Aug 30', type: 'income' },
  { name: 'Netflix',       category: 'Entertainment', amount: -15.99, date: 'Aug 30', type: 'expense' },
  { name: 'Supermarket',   category: 'Food',          amount: -124.5, date: 'Aug 29', type: 'expense' },
  { name: 'Uber',          category: 'Transport',     amount: -18.4,  date: 'Aug 29', type: 'expense' },
  { name: 'Freelance',     category: 'Income',        amount: 800,    date: 'Aug 28', type: 'income' },
  { name: 'Electric Bill', category: 'Utilities',     amount: -89,    date: 'Aug 27', type: 'expense' },
  { name: 'Gym',           category: 'Health',        amount: -49.9,  date: 'Aug 26', type: 'expense' },
  { name: 'Amazon',        category: 'Shopping',      amount: -67.3,  date: 'Aug 25', type: 'expense' },
  { name: 'Spotify',       category: 'Entertainment', amount: -9.99,  date: 'Aug 24', type: 'expense' },
  { name: 'Dividend',      category: 'Income',        amount: 120,    date: 'Aug 22', type: 'income' },
]

const catColors: Record<string, string> = {
  Income: '#10b981', Entertainment: '#8b5cf6', Food: '#f59e0b',
  Transport: '#06b6d4', Utilities: '#ec4899', Health: '#ef4444',
  Shopping: '#f97316', Other: '#6b7280',
}

export function Transactions() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<'all' | 'income' | 'expense'>('all')

  const filtered = all.filter(t => {
    const matchSearch = t.name.toLowerCase().includes(search.toLowerCase()) || t.category.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'all' || t.type === filter
    return matchSearch && matchFilter
  })

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-bold text-white">Transactions</h1>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex items-center gap-2 bg-[#161616] border border-white/5 rounded-lg px-3 py-2 flex-1">
          <Search size={15} className="text-gray-500" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search transactions..."
            className="bg-transparent text-sm text-gray-300 placeholder:text-gray-500 outline-none w-full" />
        </div>
        <div className="flex items-center gap-2">
          <Filter size={15} className="text-gray-500" />
          {(['all','income','expense'] as const).map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all ${filter === f ? 'bg-cyan-500/20 text-cyan-400' : 'bg-[#161616] border border-white/5 text-gray-400 hover:text-white'}`}>
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-[#161616] border border-white/5 rounded-xl overflow-hidden">
        <table className="w-full">
          <thead><tr className="border-b border-white/5">
            {['Transaction','Category','Date','Amount'].map(h => (
              <th key={h} className="text-left px-4 py-3 text-xs text-gray-500 uppercase tracking-wider">{h}</th>
            ))}
          </tr></thead>
          <tbody>
            {filtered.map((t, i) => (
              <tr key={i} className="border-b border-white/5 last:border-0 hover:bg-white/2 transition-colors">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold"
                      style={{ background: `${catColors[t.category] ?? '#6b7280'}20`, color: catColors[t.category] ?? '#6b7280' }}>
                      {t.name[0]}
                    </div>
                    <span className="text-white text-sm font-medium">{t.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className="px-2 py-0.5 rounded-full text-xs font-medium"
                    style={{ background: `${catColors[t.category] ?? '#6b7280'}20`, color: catColors[t.category] ?? '#6b7280' }}>
                    {t.category}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-400 text-sm">{t.date}</td>
                <td className={`px-4 py-3 text-sm font-semibold ${t.amount > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                  {t.amount > 0 ? '+' : ''}${Math.abs(t.amount).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
