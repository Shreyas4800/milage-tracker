import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Charts from '../components/Charts'
import DashboardCards from '../components/DashboardCards'
import HistoryTable from '../components/HistoryTable'
import InsightsAlert from '../components/InsightsAlert'

export default function DashboardPage({ entries, stats, warnings, onDeleteEntry, onAddClick }) {
  const hasCalculatedEntries = entries.some((entry) => !entry.isBaseline && entry.distance > 0 && entry.fuelFilled > 0)
  const [showSkeleton, setShowSkeleton] = useState(Boolean(hasCalculatedEntries))

  useEffect(() => {
    if (!hasCalculatedEntries) {
      setShowSkeleton(false)
      return
    }

    setShowSkeleton(true)
    const timeout = setTimeout(() => setShowSkeleton(false), 550)
    return () => clearTimeout(timeout)
  }, [hasCalculatedEntries])

  return (
    <div className="pb-8">
      <InsightsAlert warnings={warnings} />

      {hasCalculatedEntries ? (
        <>
          {showSkeleton ? (
            <section className="mx-auto mt-10 grid max-w-7xl grid-cols-1 gap-4 px-4 sm:grid-cols-2 sm:px-6 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0.35 }}
                  animate={{ opacity: [0.35, 0.55, 0.35] }}
                  transition={{ duration: 1.1, repeat: Infinity, delay: index * 0.08 }}
                  className="h-32 rounded-2xl border border-slate-800 bg-slate-900/80"
                />
              ))}
            </section>
          ) : (
            <>
              <DashboardCards stats={stats} />
              <Charts entries={entries} />
              <HistoryTable entries={entries} onDelete={onDeleteEntry} />
            </>
          )}
        </>
      ) : (
        <>
          <section className="mx-auto mt-10 max-w-4xl px-4 pb-8 text-center sm:px-6">
            <div className="rounded-2xl border border-cyan-300/25 bg-slate-900/80 p-10">
              <h2 className="font-display text-3xl text-white">Your dashboard is warming up</h2>
              <p className="mx-auto mt-3 max-w-xl text-slate-400">
                {entries.length
                  ? 'Baseline saved. Add one more full-tank ride to unlock analytics charts and insights.'
                  : 'Add your first fuel log to unlock mileage charts, cost trends, and ride insights.'}
              </p>
              <button
                onClick={onAddClick}
                className="mt-6 rounded-xl border border-cyan-300/35 bg-gradient-to-r from-cyan-300 to-orange-400 px-6 py-3 font-bold text-slate-950 shadow-[0_0_18px_rgba(34,211,238,0.35)]"
              >
                {entries.length ? 'Add Next Full-Tank Entry' : 'Add First Entry'}
              </button>
            </div>
          </section>

          {entries.length > 0 && <HistoryTable entries={entries} onDelete={onDeleteEntry} />}
        </>
      )}
    </div>
  )
}
