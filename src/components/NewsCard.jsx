import { Clock, ExternalLink } from 'lucide-react'
import CategoryBadge from './CategoryBadge'
import { categoryConfig } from '../data/mockData'

export default function NewsCard({ item }) {
  const cfg = categoryConfig[item.category]
  const open = () => item.url && window.open(item.url, '_blank', 'noopener')

  return (
    <article onClick={open} className="group bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 cursor-pointer flex flex-col">

      {/* Colored top accent */}
      <div className={`h-1 w-full bg-gradient-to-r ${cfg.gradient}`} />

      <div className="p-5 flex flex-col gap-3 flex-1">
        {/* Category + read time */}
        <div className="flex items-center justify-between">
          <CategoryBadge category={item.category} />
          <span className="flex items-center gap-1 text-xs text-slate-400 dark:text-slate-500">
            <Clock className="w-3 h-3" />
            {item.readTime}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-bold text-slate-900 dark:text-white leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 line-clamp-3 text-[0.95rem]">
          {item.title}
        </h3>

        {/* Summary */}
        <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3 flex-1">
          {item.summary}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-700/60 mt-auto">
          <div className="flex items-center gap-2">
            <div className={`w-6 h-6 rounded-md ${cfg.bg} ${cfg.text} flex items-center justify-center text-[10px] font-black`}>
              {item.source.charAt(0)}
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{item.source}</p>
              <p className="text-[11px] text-slate-400 dark:text-slate-500">{item.date}</p>
            </div>
          </div>
          <button className="p-1.5 rounded-lg text-slate-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-colors">
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </article>
  )
}
