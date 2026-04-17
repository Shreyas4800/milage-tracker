import { motion } from 'framer-motion'
import { Activity, Fuel, Gauge } from 'lucide-react'
import Hero from '../components/Hero'

const highlights = [
  {
    title: 'Mileage Intelligence',
    text: 'Visualize fuel efficiency patterns and identify performance shifts quickly.',
    icon: Gauge,
    accent: 'text-cyan-300',
    border: 'border-cyan-300/30',
  },
  {
    title: 'Expense Visibility',
    text: 'Track fuel spend and cost per kilometer for every refill cycle.',
    icon: Fuel,
    accent: 'text-orange-300',
    border: 'border-orange-300/30',
  },
  {
    title: 'Actionable Alerts',
    text: 'Detect sudden mileage drops and take preventive maintenance steps.',
    icon: Activity,
    accent: 'text-rose-300',
    border: 'border-rose-300/30',
  },
]

export default function Home({ onAddClick, onGoDashboard }) {
  return (
    <>
      <Hero onAddClick={onAddClick} onExplore={onGoDashboard} />

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="grid gap-4 md:grid-cols-3">
          {highlights.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.35, delay: index * 0.08 }}
                className={`rounded-2xl border bg-slate-900/80 p-5 ${item.border}`}
              >
                <Icon className={item.accent} size={22} />
                <h3 className="mt-3 font-display text-xl text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-400">{item.text}</p>
              </motion.article>
            )
          })}
        </div>
      </section>
    </>
  )
}
