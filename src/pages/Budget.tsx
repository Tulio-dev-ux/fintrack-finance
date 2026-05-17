import { RadialBarChart, RadialBar, ResponsiveContainer, Tooltip } from 'recharts'

const categories = [
  { name: 'Food & Dining',  budget: 600,  spent: 420,  color: '#f59e0b' },
  { name: 'Transport',      budget: 200,  spent: 180,  color: '#06b6d4' },
  { name: 'Entertainment',  budget: 150,  spent: 95,   color: '#8b5cf6' },
  { name: 'Utilities',      budget: 300,  spent: 289,  color: '#ec4899' },
  { name: 'Health',         budget: 200,  spent: 50,   color: '#ef4444' },
  { name: 'Shopping',       budget: 400,  spent: 310,  color: '#f97316' },
]

export function Budget() {
  const totalBudget = categories.reduce((s, c) => s + c.budget, 0)
  const totalSpent  = categories.reduce((s, c) => s + c.spent, 0)
  const pct = Math.round((totalSpent / totalBudget) * 100)

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-bold text-white">Budget Tracker</h1>

      {/* Overall */}
      <div className="bg-[#161616] border border-white/5 rounded-xl p-5 flex flex-col sm:flex-row items-center gap-6">
        <div style={{ width: 160, height: 160 }}>
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart cx="50%" cy="50%" innerRadius="60%" outerRadius="90%"
              data={[{ value: pct, fill: pct > 80 ? '#ec4899' : '#06b6d4' }]} startAngle={90} endAngle={-270}>
              <RadialBar dataKey="value" cornerRadius={8} background={{ fill: '#222' }} />
            </RadialBarChart>
          </ResponsiveContainer>
        </div>
        <div>
          <p className="text-gray-400 text-sm mb-1">Total Budget Used</p>
          <p className="text-4xl font-black text-white">{pct}%</p>
          <p className="text-gray-400 text-sm mt-2">${totalSpent.toLocaleString()} of ${totalBudget.toLocaleString()}</p>
          <p className="text-emerald-400 text-sm mt-1">${(totalBudget - totalSpent).toLocaleString()} remaining</p>
        </div>
      </div>

      {/* Categories */}
      <div className="grid sm:grid-cols-2 gap-4">
        {categories.map(cat => {
          const pct = Math.round((cat.spent / cat.budget) * 100)
          const over = pct > 90
          return (
            <div key={cat.name} className="bg-[#161616] border border-white/5 rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: cat.color }} />
                  <span className="text-white text-sm font-medium">{cat.name}</span>
                </div>
                <span className={`text-xs font-medium ${over ? 'text-red-400' : 'text-gray-400'}`}>{pct}%</span>
              </div>
              <div className="h-2 bg-white/5 rounded-full overflow-hidden mb-2">
                <div className="h-full rounded-full transition-all" style={{ width: `${Math.min(pct, 100)}%`, background: over ? '#ef4444' : cat.color }} />
              </div>
              <div className="flex justify-between text-xs text-gray-500">
                <span>${cat.spent} spent</span>
                <span>${cat.budget} budget</span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
