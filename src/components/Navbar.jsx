import { motion } from 'framer-motion'
import { Gauge, MoonStar, Plus, Radio, Sparkles, SunMedium, Volume2, VolumeX } from 'lucide-react'

export default function Navbar({ onAddClick, activePage, onPageChange, entryCount, theme, soundEnabled, onThemeToggle, onSoundToggle }) {
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'dashboard', label: 'Dashboard' },
  ]

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-cyan-300/15 bg-black/55 backdrop-blur-2xl"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            className="rounded-xl bg-slate-900/80 p-2 border border-cyan-300/20"
          >
            <Gauge className="text-cyan-300" size={22} />
          </motion.div>
          <div>
            <h1 className="font-display text-lg sm:text-xl tracking-wide text-white">Smart Mileage</h1>
            <p className="text-[11px] text-cyan-300/90">Track Your Ride. Own Your Mileage.</p>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/70 p-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className="relative px-4 py-2 text-sm font-semibold text-slate-300 transition-colors"
            >
              {activePage === item.id && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-cyan-400/20"
                  transition={{ type: 'spring', stiffness: 320, damping: 25 }}
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={onThemeToggle}
            className="hidden rounded-xl border border-slate-700 bg-slate-900/70 p-2 text-slate-300 transition-colors hover:text-cyan-200 sm:inline-flex"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? <MoonStar size={16} /> : <SunMedium size={16} />}
          </button>

          <button
            onClick={onSoundToggle}
            className="hidden rounded-xl border border-slate-700 bg-slate-900/70 p-2 text-slate-300 transition-colors hover:text-cyan-200 sm:inline-flex"
            aria-label="Toggle sound"
          >
            {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </button>

          <div className="hidden sm:flex items-center gap-1 rounded-full border border-orange-400/25 bg-orange-500/10 px-3 py-1 text-xs text-orange-300">
            <Radio size={12} />
            <span>{entryCount} logs</span>
          </div>

          <motion.button
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onAddClick}
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl border border-cyan-300/35 bg-gradient-to-r from-cyan-300 to-orange-400 px-3 py-2 text-sm font-bold text-slate-950 shadow-[0_0_18px_rgba(34,211,238,0.35)] sm:px-4"
          >
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
            <Plus size={16} />
            <span>Add Entry</span>
            <Sparkles size={14} className="opacity-70 transition-opacity group-hover:opacity-100" />
          </motion.button>
        </div>
      </div>
    </motion.nav>
  )
}
