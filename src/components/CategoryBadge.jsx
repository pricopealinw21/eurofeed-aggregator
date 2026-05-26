import { categoryConfig } from '../data/mockData'

export default function CategoryBadge({ category, size = 'sm' }) {
  const cfg = categoryConfig[category] ?? categoryConfig['economic']
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full font-semibold
      ${size === 'sm' ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-xs'}
      ${cfg.bg} ${cfg.text}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
      {cfg.label}
    </span>
  )
}
