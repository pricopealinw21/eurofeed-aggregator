import { Moon, Sun, Zap, Bell } from 'lucide-react'

export default function Header({ darkMode, onToggleDark }) {
  const now = new Date().toLocaleDateString('ro-RO', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

  return (
    <header className="sticky top-0 z-50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6">

        {/* Top bar */}
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center shadow-md shadow-blue-500/30">
              <Zap className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <div>
              <span className="font-extrabold text-slate-900 dark:text-white text-xl tracking-tight">Euro<span className="text-blue-600">Feed</span></span>
              <div className="flex items-center gap-1.5 -mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                <span className="text-[10px] font-semibold text-green-600 dark:text-green-400 uppercase tracking-wider">Live</span>
              </div>
            </div>
          </div>

          {/* Nav links — hidden on mobile */}
          <nav className="hidden md:flex items-center gap-1">
            {['Fonduri UE', 'Agricultură', 'Economic', 'Startup', 'PNRR'].map(item => (
              <button key={item} className="px-3.5 py-1.5 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors">
                {item}
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <span className="hidden lg:block text-xs text-slate-400 dark:text-slate-500 font-medium capitalize">{now}</span>

            <button className="relative p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>

            <button onClick={onToggleDark} className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Breaking news ticker */}
      <div className="bg-gradient-to-r from-red-600 to-rose-600 py-1.5 overflow-hidden">
        <div className="flex items-center gap-3 px-4 animate-pulse-dot">
          <span className="flex-shrink-0 bg-white text-red-600 text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-widest">Breaking</span>
          <p className="text-white text-xs font-medium truncate">
            🚨 PNRR: Ghidul Solicitantului C9 publicat oficial — 450 mil. euro pentru digitalizarea IMM-urilor &nbsp;·&nbsp; APIA confirmă plata a 3,2 mld. euro pentru 800.000 fermieri &nbsp;·&nbsp; Start-Up Nation 2026 în consultare publică
          </p>
        </div>
      </div>
    </header>
  )
}
