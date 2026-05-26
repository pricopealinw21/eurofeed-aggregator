import { useState, useEffect, useMemo } from 'react'
import Header from './components/Header'
import FilterChips from './components/FilterChips'
import HeroSection from './components/HeroSection'
import NewsGrid from './components/NewsGrid'
import Sidebar from './components/Sidebar'
import { mockNews } from './data/mockData'
import { getArticles, getStats } from './api/news'

// Mapare format API → format frontend
function mapArticle(a) {
  return {
    id: a.id,
    category: a.category,
    title: a.title,
    summary: a.summary || '',
    source: a.source,
    date: a.published_at
      ? new Date(a.published_at).toLocaleDateString('ro-RO', { day: 'numeric', month: 'short', year: 'numeric' })
      : 'Azi',
    readTime: a.read_time || '2 min',
    url: a.url,
    imageUrl: a.image_url,
    isAlert: a.is_alert,
    featured: a.is_alert,
  }
}

export default function App() {
  const [darkMode, setDarkMode]       = useState(() => localStorage.getItem('darkMode') === 'true')
  const [activeFilter, setActiveFilter] = useState('all')
  const [searchQuery, setSearchQuery]  = useState('')
  const [articles, setArticles]        = useState([])
  const [loading, setLoading]          = useState(true)
  const [stats, setStats]              = useState({})
  const [usingMock, setUsingMock]      = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
    localStorage.setItem('darkMode', darkMode)
  }, [darkMode])

  // Încarcă articolele la mount și când se schimbă filtrul sau căutarea
  useEffect(() => {
    let cancelled = false
    async function load() {
      setLoading(true)
      try {
        const data = await getArticles({ category: activeFilter, search: searchQuery })
        if (!cancelled) {
          setArticles(data.articles.map(mapArticle))
          setUsingMock(false)
        }
      } catch {
        // Backend oprit → fallback pe mock data
        if (!cancelled) {
          setArticles(mockNews)
          setUsingMock(true)
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => { cancelled = true }
  }, [activeFilter, searchQuery])

  // Statistici pentru counter-ele din filter chips
  useEffect(() => {
    getStats().then(setStats).catch(() => {})
  }, [articles])

  const featured  = useMemo(() => articles.find(a => a.isAlert) || articles[0], [articles])
  const secondary = useMemo(() => articles.filter(a => a !== featured).slice(0, 3), [articles, featured])
  const gridItems = useMemo(() => articles.filter(a => a !== featured && !secondary.includes(a)), [articles, featured, secondary])

  const counts = useMemo(() => ({
    total: stats.total || articles.length,
    ...( stats.by_category || {} ),
  }), [stats, articles])

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans">
      <Header darkMode={darkMode} onToggleDark={() => setDarkMode(d => !d)} />

      <main className="max-w-screen-xl mx-auto px-4 sm:px-6 py-8 space-y-8">

        {/* Banner mock data */}
        {usingMock && (
          <div className="flex items-center gap-3 p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700 rounded-xl text-sm text-amber-700 dark:text-amber-400">
            <span>⚠️</span>
            <span>Backend offline — se afișează date demo. Pornește <code className="font-mono bg-amber-100 dark:bg-amber-900/40 px-1 rounded">docker compose up</code> pentru știri reale.</span>
          </div>
        )}

        {/* Hero */}
        {featured && <HeroSection featured={featured} secondary={secondary} />}

        <div className="flex items-center gap-4">
          <div className="flex-1 h-px bg-slate-200 dark:bg-slate-800" />
          <span className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-600 whitespace-nowrap">Toate Știrile</span>
          <div className="flex-1 h-px bg-slate-200 dark:bg-slate-800" />
        </div>

        <FilterChips active={activeFilter} onChange={setActiveFilter} counts={counts} />

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8">
          <NewsGrid items={loading ? [] : gridItems} activeFilter={activeFilter} loading={loading} />
          <Sidebar onSearch={setSearchQuery} />
        </div>
      </main>

      <footer className="mt-16 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <div className="max-w-screen-xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-extrabold text-slate-800 dark:text-white">Euro<span className="text-blue-600">Feed</span></span>
          <p className="text-xs text-slate-400">Surse: MIPE · APIA · AFIR · BNR · INS · StartupCafe · Economedia · ZF · HotNews</p>
        </div>
      </footer>
    </div>
  )
}
