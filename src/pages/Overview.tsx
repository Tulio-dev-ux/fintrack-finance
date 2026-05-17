import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { TrendingUp, TrendingDown, Wallet, CreditCard } from 'lucide-react'

const cashflow = [
  { month: 'Mar', income: 4200, expenses: 2800 },
  { month: 'Apr', income: 4500, expenses: 3100 },
  { month: 'May', income: 3900, expenses: 2600 },
  { month: 'Jun', income: 5200, expenses: 3400 },
  { month: 'Jul', income: 4800, expenses: 2900 },
  { month: 'Aug', income: 5600, expenses: 3200 },
]

const recent = [
  { name: 'Netflix',        category: 'Entertainment', amount: -15.99,  date: 'Today' },
  { name: 'Salary',         category: 'Income',        amount: 5600.00, date: 'Today' },
  { name: 'Supermarket',    category: 'Food',          amount: -124.50, date: 'Yesterday' },
  { name: 'Uber',           category: 'Transport',     amount: -18.40,  date: 'Yesterday' },
  { name: 'Freelance',      category: 'Income',        amount: 800.00,  date: 'Aug 28' },
  { name: 'Electric Bill',  category: 'Utilities',     amount: -89.00,  date: 'Aug 27' },
]

const catColors: Record<string, string> = {
  Entertainment: '#8b5cf6', Income: '#10b981', Food: '#f59e0b',
  Transport: '#06b6d4', Utilities: '#ec4899', Other: '#6b7280',
}

export function Overview() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-white">Financial Overview</h1>
        <p className="text-gray-400 text-sm mt-1">August 2024</p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Balance',   value: '$12,480', icon: Wallet,      color: '#06b6d4', change: '+8%' },
          { label: 'Income',    value: '$5,600',  icon: TrendingUp,  color: '#10b981', change: '+16%' },
          { label: 'Expenses',  value: '$3,200',  icon: TrendingDown,color: '#ec4899', change: '+4%' },
          { label: 'Savings',   value: '$2,400',  icon: CreditCard,  color: '#6366f1', change: '+22%' },
        ].map(c => (
          <div key={c.label} className="bg-[#161616] border border-white/5 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-gray-400 text-xs">{c.label}</span>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${c.color}20` }}>
                <c.icon size={16} style={{ color: c.color }} />
              </div>
            </div>
            <p className="text-white text-xl font-bold">{c.value}</p>
            <p className="text-emerald-400 text-xs mt-1">{c.change} this month</p>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="bg-[#161616] border border-white/5 rounded-xl p-5">
        <h3 className="text-white font-semibold mb-4">Cash Flow</h3>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={cashflow}>
            <defs>
              <linearGradient id="inc" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/><stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="exp" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ec4899" stopOpacity={0.3}/><stop offset="95%" stopColor="#ec4899" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#222" />
            <XAxis dataKey="month" stroke="#555" tick={{ fontSize: 12 }} />
            <YAxis stroke="#555" tick={{ fontSize: 12 }} />
            <Tooltip contentStyle={{ background: '#1a1a1a', border: '1px solid #333', borderRadius: 8 }} />
            <Area type="monotone" dataKey="income"   stroke="#10b981" fill="url(#inc)" strokeWidth={2} />
            <Area type="monotone" dataKey="expenses" stroke="#ec4899" fill="url(#exp)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Recent */}
      <div className="bg-[#161616] border border-white/5 rounded-xl p-5">
        <h3 className="text-white font-semibold mb-4">Recent Transactions</h3>
        <div className="space-y-3">
          {recent.map((t, i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold"
                  style={{ background: `${catColors[t.category] ?? '#6b7280'}20`, color: catColors[t.category] ?? '#6b7280' }}>
                  {t.name[0]}
                </div>
                <div>
                  <p className="text-white text-sm font-medium">{t.name}</p>
                  <p className="text-gray-500 text-xs">{t.category} · {t.date}</p>
                </div>
              </div>
              <span className={`text-sm font-semibold ${t.amount > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                {t.amount > 0 ? '+' : ''}{t.amount.toFixed(2)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
