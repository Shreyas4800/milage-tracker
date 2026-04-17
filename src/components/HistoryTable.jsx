import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Activity, CalendarDays, ChevronDown, Fuel, Gauge, IndianRupee, Trash2 } from 'lucide-react'

const FILTERS = [
  { id: '7d', label: 'Last 7 Days' },
  { id: '30d', label: 'Last 30 Days' },
  { id: 'all', label: 'All' },
]

export default function HistoryTable({ entries, onDelete }) {
  const [activeFilter, setActiveFilter] = useState('all')
  const [expandedId, setExpandedId] = useState(null)

  const filteredEntries = useMemo(() => {
    const now = Date.now()
    const dayWindow = activeFilter === '7d' ? 7 : activeFilter === '30d' ? 30 : null
    const sortedEntries = [...entries].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))

    if (!dayWindow) return sortedEntries

    const cutoff = now - dayWindow * 24 * 60 * 60 * 1000
    return sortedEntries.filter((entry) => new Date(entry.timestamp).getTime() >= cutoff)
  }, [entries, activeFilter])

  if (!entries.length) {
    return (
      <section className="mx-auto mt-12 max-w-7xl px-4 pb-16 sm:px-6">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-8 text-center">
          <h3 className="font-display text-2xl text-white">No ride logs yet</h3>
          <p className="mt-2 text-slate-400">Your trip history will appear here after the first fuel entry.</p>
        </div>
      </section>
    )
  }

  return (
    <section className="mx-auto mt-12 max-w-7xl px-4 pb-16 sm:px-6">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="font-display text-3xl text-white">Ride History</h2>

        <div className="flex flex-wrap items-center gap-2">
          {FILTERS.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`rounded-full border px-3 py-1 text-xs uppercase tracking-[0.12em] transition-colors ${
                activeFilter === filter.id
                  ? 'border-cyan-300/40 bg-cyan-300/15 text-cyan-100'
                  : 'border-slate-700 text-slate-400 hover:text-slate-200'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {!filteredEntries.length && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-8 text-center text-slate-400">
          No rides match this filter range.
        </div>
      )}

      <div className="grid gap-3 md:grid-cols-2">
        <AnimatePresence>
          {filteredEntries.map((entry) => {
            const isExpanded = expandedId === entry.id

            return (
              <motion.div
                key={entry.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.22 }}
                className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900/85"
              >
                <button
                  onClick={() => setExpandedId((prev) => (prev === entry.id ? null : entry.id))}
                  className="w-full p-4 text-left"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="inline-flex items-center gap-2 text-sm text-cyan-300">
                        <CalendarDays size={14} />
                        {new Date(entry.timestamp).toLocaleDateString('en-IN', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </p>
                      <p className="mt-2 text-xl font-bold text-white">
                        {entry.isBaseline ? 'Full-Tank Baseline' : `${entry.mileage.toFixed(2)} km/l`}
                      </p>
                    </div>
                    <motion.span animate={{ rotate: isExpanded ? 180 : 0 }}>
                      <ChevronDown className="text-slate-400" size={18} />
                    </motion.span>
                  </div>

                  <div className="mt-3 grid grid-cols-3 gap-2 text-xs text-slate-400">
                    <p className="inline-flex items-center gap-1"><Activity size={12} /> {entry.distance.toFixed(1)} km</p>
                    <p className="inline-flex items-center gap-1"><Fuel size={12} /> {entry.fuelFilled.toFixed(1)} L</p>
                    <p className="inline-flex items-center gap-1"><Gauge size={12} /> {entry.mode === 'full' ? 'Full Tank' : 'Quick'}</p>
                  </div>
                </button>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="border-t border-slate-800 px-4 pb-4"
                    >
                      <div className="grid grid-cols-2 gap-2 pt-3 text-sm text-slate-300">
                        <p>Distance: <span className="text-white">{entry.distance.toFixed(2)} km</span></p>
                        <p>Fuel: <span className="text-white">{entry.fuelFilled.toFixed(2)} L</span></p>
                        <p>Mileage: <span className="text-white">{entry.mileage.toFixed(2)} km/l</span></p>
                        <p className="inline-flex items-center gap-1">Cost/km: <IndianRupee size={12} />{entry.costPerKm ? entry.costPerKm.toFixed(2) : '--'}</p>
                      </div>

                      <button
                        onClick={() => onDelete(entry.id)}
                        className="mt-4 inline-flex items-center gap-2 rounded-lg border border-rose-400/25 bg-rose-500/10 px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-rose-200 transition-colors hover:bg-rose-500/20"
                      >
                        <Trash2 size={14} /> Delete ride
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </section>
  )
}
