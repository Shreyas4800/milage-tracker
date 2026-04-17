import { motion, useScroll, useTransform } from 'framer-motion'
import { Gauge, Bike, Flame, Rocket, TrendingUp } from 'lucide-react'
import { useRef } from 'react'

export default function Hero({ onAddClick, onExplore }) {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  }

  return (
    <section ref={sectionRef} className="relative min-h-[92vh] flex items-center justify-center overflow-hidden px-4 sm:px-6">
      <motion.div style={{ y: bgY }} className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,0.28),transparent_35%),radial-gradient(circle_at_80%_20%,rgba(251,146,60,0.26),transparent_35%),radial-gradient(circle_at_50%_80%,rgba(248,113,113,0.22),transparent_40%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(120deg,#040506_0%,#10131a_45%,#121927_100%)] opacity-95" />
        <div className="speed-lines" />

        <motion.div
          className="absolute top-20 left-16 h-56 w-56 rounded-full bg-cyan-300/20 blur-3xl"
          animate={{
            x: [0, 35, 0],
            y: [0, 28, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-10 right-10 h-56 w-56 rounded-full bg-orange-400/20 blur-3xl"
          animate={{
            x: [0, -35, 0],
            y: [0, -28, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, delay: 0.4, ease: 'easeInOut' }}
        />
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto max-w-6xl"
      >
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <motion.div variants={itemVariants} className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-xs uppercase tracking-[0.25em] text-cyan-200">
              <Rocket size={14} />
              Premium Ride Analytics
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="font-display text-4xl leading-tight text-white sm:text-6xl lg:text-7xl"
            >
              Track Your Ride.
              <span className="block bg-gradient-to-r from-cyan-300 via-white to-orange-400 bg-clip-text text-transparent">Master Your Mileage.</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-5 max-w-2xl text-base text-slate-300 sm:text-lg"
            >
              A smart, speed-inspired mileage tracker for bike and car enthusiasts. Log each fuel refill, detect drops in performance, and visualize every trend in a sleek race-console interface.
            </motion.p>

            <motion.div variants={itemVariants} className="mt-8 flex flex-wrap items-center gap-3">
              <button
                onClick={onAddClick}
                className="rounded-xl border border-cyan-300/35 bg-gradient-to-r from-cyan-300 to-orange-400 px-6 py-3 font-semibold text-slate-950 shadow-[0_0_24px_rgba(34,211,238,0.35)] transition-transform hover:-translate-y-1"
              >
                Start Logging
              </button>
              <button
                onClick={onExplore}
                className="rounded-xl border border-slate-600 bg-slate-900/70 px-6 py-3 font-semibold text-slate-100 transition-colors hover:border-cyan-300/40 hover:text-cyan-200"
              >
                Explore Dashboard
              </button>
            </motion.div>

            <motion.div variants={itemVariants} className="mt-8 flex flex-wrap gap-4 text-xs text-slate-300 sm:text-sm">
              <div className="inline-flex items-center gap-2 rounded-lg bg-slate-900/75 px-3 py-2">
                <Bike size={16} className="text-cyan-300" /> Bike + Car Ready
              </div>
              <div className="inline-flex items-center gap-2 rounded-lg bg-slate-900/75 px-3 py-2">
                <Flame size={16} className="text-orange-300" /> Fuel Insights
              </div>
              <div className="inline-flex items-center gap-2 rounded-lg bg-slate-900/75 px-3 py-2">
                <TrendingUp size={16} className="text-rose-300" /> Mileage Trends
              </div>
            </motion.div>
          </div>

          <motion.div variants={itemVariants} className="relative mx-auto max-w-sm">
            <div className="rounded-3xl border border-cyan-300/20 bg-slate-950/85 p-5 shadow-[0_0_40px_rgba(6,182,212,0.2)]">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.2em] text-cyan-200">Speedometer</span>
                <Gauge className="text-cyan-300" />
              </div>
              <div className="relative mx-auto mt-8 h-56 w-56 rounded-full border-[12px] border-slate-800/90 bg-gradient-to-br from-slate-900 to-slate-800">
                <div className="absolute inset-6 rounded-full border border-cyan-300/20" />
                <motion.div
                  animate={{ rotate: [10, 165, 80, 145, 95] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute left-1/2 top-1/2 h-[3px] w-24 origin-left -translate-y-1/2 rounded-full bg-gradient-to-r from-orange-400 to-rose-500 shadow-[0_0_14px_rgba(251,146,60,0.8)]"
                />
                <div className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />
                <div className="absolute bottom-9 left-1/2 -translate-x-1/2 rounded-md bg-slate-900 px-3 py-1 text-xs text-slate-200">
                  Ride Pulse Live
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="mt-10 flex justify-center"
        >
          <div className="flex h-10 w-6 justify-center rounded-full border border-cyan-300/50 bg-slate-900/60">
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mt-2 h-2 w-1 rounded-full bg-cyan-300"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
