import { useState } from 'react'
import { CalendarClock, Search, Send, AlertTriangle, ChevronRight } from 'lucide-react'
import { deadlines, categoryConfig } from '../data/mockData'

function DeadlinesWidget() {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-700 flex items-center gap-2">
        <CalendarClock className="w-4 h-4 text-orange-500" />
        <h3 className="font-bold text-sm text-slate-800 dark:text-slate-100">Termene Limită Active</h3>
      </div>

      <div className="divide-y divide-slate-100 dark:divide-slate-700/60">
        {deadlines.map(d => {
          const cfg = categoryConfig[d.category]
          return (
            <div key={d.id} className="px-5 py-3.5 hover:bg-slate-50 dark:hover:bg-slate-700/50 cursor-pointer transition-colors group">
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                    {d.title}
                  </p>
                  <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">{d.date}</p>
                </div>
                <div className="flex-shrink-0 text-right">
                  <div className={`text-xs font-black px-2 py-0.5 rounded-full ${d.urgent ? 'bg-red-100 text-red-600 dark:bg-red-900/40 dark:text-red-400' : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-400'}`}>
                    {d.daysLeft}z
                  </div>
                </div>
              </div>
              {d.urgent && (
                <div className="flex items-center gap-1 mt-1.5">
                  <AlertTriangle className="w-3 h-3 text-red-500" />
                  <span className="text-[10px] font-semibold text-red-500 uppercase tracking-wide">Urgent</span>
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div className="px-5 py-3 border-t border-slate-100 dark:border-slate-700">
        <button className="flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:gap-2 transition-all">
          Vezi toate termenele <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  )
}

function SearchWidget({ onSearch }) {
  const [val, setVal] = useState('')
  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 space-y-3">
      <div className="flex items-center gap-2">
        <Search className="w-4 h-4 text-blue-500" />
        <h3 className="font-bold text-sm text-slate-800 dark:text-slate-100">Caută Știri</h3>
      </div>
      <div className="relative">
        <input
          type="text"
          value={val}
          onChange={e => { setVal(e.target.value); onSearch(e.target.value) }}
          placeholder="ex: PNRR, APIA, IMM..."
          className="w-full pl-4 pr-10 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600
            bg-slate-50 dark:bg-slate-700/50 text-slate-800 dark:text-slate-200
            placeholder-slate-400 text-sm
            focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
      </div>
    </div>
  )
}

function NewsletterWidget() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = e => { e.preventDefault(); if (email) setSent(true) }

  return (
    <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-5 text-white space-y-3 shadow-lg shadow-blue-500/25">
      <div>
        <h3 className="font-bold text-base">📬 Newsletter Zilnic</h3>
        <p className="text-blue-100 text-xs mt-1">Primești cele mai importante oportunități de finanțare direct pe email.</p>
      </div>

      {sent ? (
        <div className="bg-white/20 rounded-xl p-3 text-center">
          <p className="text-sm font-semibold">✅ Abonare confirmată!</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-2">
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="adresa@email.ro"
            className="w-full px-4 py-2.5 rounded-xl bg-white/15 border border-white/25 text-white placeholder-blue-200 text-sm focus:outline-none focus:ring-2 focus:ring-white/50"
          />
          <button type="submit" className="w-full flex items-center justify-center gap-2 py-2.5 bg-white text-blue-600 font-bold text-sm rounded-xl hover:bg-blue-50 transition-colors">
            <Send className="w-4 h-4" /> Abonează-mă
          </button>
        </form>
      )}
    </div>
  )
}

export default function Sidebar({ onSearch }) {
  return (
    <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
      <SearchWidget onSearch={onSearch} />
      <DeadlinesWidget />
      <NewsletterWidget />
    </aside>
  )
}
