import NewsCard from './NewsCard'
import { LayoutGrid } from 'lucide-react'

export default function NewsGrid({ items, activeFilter }) {
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <LayoutGrid className="w-12 h-12 text-slate-300 dark:text-slate-600 mb-4" />
        <p className="text-slate-500 dark:text-slate-400 font-medium">Nicio știre pentru această categorie.</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
          {activeFilter === 'all' ? 'Toate știrile' : 'Rezultate filtrate'} · {items.length} articole
        </h2>
        <select className="text-xs text-slate-500 dark:text-slate-400 bg-transparent border-0 cursor-pointer focus:outline-none">
          <option>Cele mai noi</option>
          <option>Relevanță</option>
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {items.map(item => (
          <NewsCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  )
}
