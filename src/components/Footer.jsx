import { motion } from 'framer-motion'
import { Cpu, Lock, MapPin, Sparkles, Wifi } from 'lucide-react'

const upcoming = [
  { label: 'GPS Tracking', icon: MapPin },
  { label: 'OBD Smart Sync', icon: Wifi },
  { label: 'AI Insights', icon: Sparkles },
  { label: 'Multi-Vehicle Support', icon: Cpu },
]

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-black/40 px-4 py-12 sm:px-6">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <h3 className="font-display text-2xl text-white">Future Features</h3>
          <p className="mt-2 max-w-xl text-sm text-slate-400">UI previews for upcoming capabilities. These blocks are visual placeholders in the frontend-only version.</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {upcoming.map((item, index) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.28, delay: index * 0.06 }}
                  className="rounded-xl border border-slate-700/70 bg-slate-900/70 px-4 py-3 text-sm text-slate-200 shadow-[0_0_18px_rgba(15,23,42,0.35)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="inline-flex items-center gap-2">
                      <Icon size={16} className="text-cyan-300" />
                      {item.label}
                    </p>
                    <span className="inline-flex items-center gap-1 rounded-full border border-amber-300/30 bg-amber-500/10 px-2 py-0.5 text-[10px] uppercase tracking-[0.12em] text-amber-200">
                      <Lock size={10} /> Premium
                    </span>
                  </div>
                  <p className="mt-1 text-xs uppercase tracking-[0.12em] text-orange-300">Coming Soon</p>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
          <p className="text-xs uppercase tracking-[0.16em] text-slate-500">Smart Mileage Tracker</p>
          <p className="mt-2 font-display text-xl text-white">Built with React + Tailwind + Framer Motion + Recharts</p>
          <p className="mt-3 text-sm text-slate-400">All data is stored locally in your browser using localStorage, ready for instant deployment on Vercel.</p>
        </div> */}
      </div>
    </footer>
  )
}
