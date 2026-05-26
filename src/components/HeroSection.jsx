import { Clock, ExternalLink, ArrowRight } from 'lucide-react'
import CategoryBadge from './CategoryBadge'
import { categoryConfig } from '../data/mockData'

function FeaturedCard({ item }) {
  const cfg = categoryConfig[item.category]
  const open = () => item.url && window.open(item.url, '_blank', 'noopener')
  return (
    <div onClick={open} className={`relative rounded-3xl overflow-hidden bg-gradient-to-br ${cfg.gradient} p-8 flex flex-col justify-end min-h-[340px] cursor-pointer group shadow-2xl`}>
      {/* Noise texture overlay */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white via-transparent to-transparent pointer-events-none" />

      {/* Alert pulse for urgent items */}
      {item.category === 'alert' && (
        <div className="absolute top-5 right-5 flex items-center gap-2">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-white" />
          </span>
          <span className="text-white/90 text-xs font-bold uppercase tracking-widest">Alertă</span>
        </div>
      )}

      <div className="relative z-10 space-y-4">
        <CategoryBadge category={item.category} size="md" />

        <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight group-hover:underline decoration-white/50 underline-offset-4">
          {item.title}
        </h2>

        <p className="text-white/80 text-sm leading-relaxed line-clamp-3">
          {item.summary}
        </p>

        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-4 text-white/70 text-xs font-medium">
            <span className="font-bold text-white">{item.source}</span>
            <span>{item.date}</span>
            <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{item.readTime}</span>
          </div>
          <button className="flex items-center gap-1.5 bg-white/20 hover:bg-white/30 text-white text-xs font-semibold px-3 py-1.5 rounded-full transition-colors">
            Citește <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  )
}

function SmallCard({ item }) {
  const cfg = categoryConfig[item.category]
  const open = () => item.url && window.open(item.url, '_blank', 'noopener')
  return (
    <div onClick={open} className={`group flex gap-4 p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-${cfg.dot.replace('bg-','')} hover:shadow-md cursor-pointer transition-all duration-200`}>
      {/* Color accent bar */}
      <div className={`w-1 rounded-full flex-shrink-0 ${cfg.dot}`} />

      <div className="flex-1 min-w-0 space-y-2">
        <CategoryBadge category={item.category} />
        <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 line-clamp-2">
          {item.title}
        </h3>
        <div className="flex items-center gap-3 text-xs text-slate-400 dark:text-slate-500">
          <span className="font-semibold text-slate-600 dark:text-slate-400">{item.source}</span>
          <span>{item.date}</span>
          <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{item.readTime}</span>
        </div>
      </div>
    </div>
  )
}

export default function HeroSection({ featured, secondary }) {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-5 gap-4">
      {/* Big card — left, takes 3/5 */}
      <div className="lg:col-span-3">
        <FeaturedCard item={featured} />
      </div>

      {/* Small cards — right, takes 2/5 */}
      <div className="lg:col-span-2 flex flex-col gap-4">
        {secondary.map(item => <SmallCard key={item.id} item={item} />)}
      </div>
    </section>
  )
}
