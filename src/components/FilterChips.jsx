import { filters } from '../data/mockData'

export default function FilterChips({ active, onChange, counts }) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
      {filters.map(f => {
        const isActive = active === f.id
        const count = f.id === 'all' ? counts.total : (counts[f.id] || 0)
        return (
          <button
            key={f.id}
            onClick={() => onChange(f.id)}
            className={`
              flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold
              transition-all duration-200 border
              ${isActive
                ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/25 scale-105'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-600 hover:text-blue-600 dark:hover:text-blue-400'
              }
            `}
          >
            {f.label}
            {count > 0 && (
              <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${isActive ? 'bg-white/25 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400'}`}>
                {count}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
