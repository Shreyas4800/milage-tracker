import { motion } from 'framer-motion'
import { Activity, ArrowDown, ArrowUp, Fuel, Gauge, IndianRupee, Map } from 'lucide-react'
import AnimatedCounter from './AnimatedCounter'

const cardConfig = [
  {
    key: 'latest',
    title: 'Latest Mileage',
    icon: Gauge,
    unit: 'km/l',
    text: 'text-cyan-300',
    border: 'border-cyan-300/30',
    glow: 'shadow-[0_0_25px_rgba(34,211,238,0.2)]',
  },
  {
    key: 'average',
    title: 'Average Mileage',
    icon: Activity,
    unit: 'km/l',
    text: 'text-orange-300',
    border: 'border-orange-300/30',
    glow: 'shadow-[0_0_25px_rgba(251,146,60,0.2)]',
  },
  {
    key: 'bestMileage',
    title: 'Best Mileage',
    icon: ArrowUp,
    unit: 'km/l',
    text: 'text-emerald-300',
    border: 'border-emerald-300/30',
    glow: 'shadow-[0_0_25px_rgba(16,185,129,0.2)]',
  },
  {
    key: 'worstMileage',
    title: 'Worst Mileage',
    icon: ArrowDown,
    unit: 'km/l',
    text: 'text-amber-300',
    border: 'border-amber-300/30',
    glow: 'shadow-[0_0_25px_rgba(245,158,11,0.2)]',
  },
  {
    key: 'fuelCost',
    title: 'Total Fuel Spent',
    icon: IndianRupee,
    unit: 'INR',
    text: 'text-rose-300',
    border: 'border-rose-300/30',
    glow: 'shadow-[0_0_25px_rgba(244,114,182,0.2)]',
  },
  {
    key: 'totalDistance',
    title: 'Total Distance',
    icon: Map,
    unit: 'km',
    text: 'text-indigo-300',
    border: 'border-indigo-300/30',
    glow: 'shadow-[0_0_25px_rgba(129,140,248,0.2)]',
  },
  {
    key: 'fuelFilled',
    title: 'Total Fuel Filled',
    icon: Fuel,
    unit: 'L',
    text: 'text-emerald-300',
    border: 'border-emerald-300/30',
    glow: 'shadow-[0_0_25px_rgba(110,231,183,0.2)]',
  },
]

export default function DashboardCards({ stats }) {
  const values = {
    latest: stats.latest?.mileage || 0,
    average: Number(stats.average) || 0,
    bestMileage: Number(stats.bestMileage) || 0,
    worstMileage: Number(stats.worstMileage) || 0,
    fuelCost: Number(stats.totalCost) || 0,
    totalDistance: Number(stats.totalDistance) || 0,
    fuelFilled: Number(stats.totalFuel) || 0,
  }

  return (
    <section className="mx-auto mt-10 max-w-7xl px-4 sm:px-6">
      <motion.h2
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="font-display text-3xl text-white sm:text-4xl"
      >
        Live Dashboard
      </motion.h2>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cardConfig.map((card, index) => {
          const Icon = card.icon

          return (
            <motion.article
              key={card.key}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.35, delay: index * 0.08 }}
              whileHover={{ y: -5 }}
              className={`group relative overflow-hidden rounded-2xl border bg-slate-900/80 p-5 ${card.border} ${card.glow}`}
            >
              <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-white/5 blur-2xl transition-transform duration-300 group-hover:scale-110" />

              <div className="relative z-10 flex items-start justify-between">
                <div>
                  <p className="text-sm text-slate-400">{card.title}</p>
                  <p className="mt-3 text-3xl font-bold text-white">
                    <AnimatedCounter value={values[card.key]} duration={0.9} />
                  </p>
                  <p className={`mt-1 text-xs uppercase tracking-[0.14em] ${card.text}`}>{card.unit}</p>
                </div>
                <Icon className={card.text} size={22} />
              </div>
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}
