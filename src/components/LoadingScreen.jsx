import { motion } from 'framer-motion'
import { Gauge } from 'lucide-react'

export default function LoadingScreen() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#05070a]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,0.15),transparent_35%),radial-gradient(circle_at_80%_70%,rgba(251,146,60,0.15),transparent_35%)]" />
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative z-10 flex flex-col items-center"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
          className="rounded-2xl border border-cyan-300/35 bg-slate-900/80 p-5"
        >
          <Gauge className="text-cyan-300" size={38} />
        </motion.div>
        <p className="mt-4 font-display text-2xl tracking-wide text-white">Igniting Dashboard...</p>
      </motion.div>
    </div>
  )
}
