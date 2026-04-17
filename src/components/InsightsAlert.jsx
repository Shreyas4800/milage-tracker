import { AnimatePresence, motion } from 'framer-motion'
import { AlertTriangle } from 'lucide-react'

export default function InsightsAlert({ warnings }) {
  if (!warnings?.length) return null

  return (
    <section className="mx-auto mt-8 max-w-7xl px-4 sm:px-6">
      <AnimatePresence>
        {warnings.map((warning) => (
          <motion.div
            key={warning.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mb-3 rounded-xl border border-amber-300/35 bg-amber-500/10 p-4 shadow-[0_0_20px_rgba(251,191,36,0.2)]"
          >
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 text-amber-300" size={20} />
              <div>
                <h4 className="text-sm font-bold uppercase tracking-[0.12em] text-amber-200">{warning.title}</h4>
                <p className="mt-1 text-sm text-amber-100">{warning.message}{warning.dropPercent ? ` (${warning.dropPercent.toFixed(1)}% decline)` : ''}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </section>
  )
}
