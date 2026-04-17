import { motion } from 'framer-motion'
import {
  Area,
  AreaChart,
  ComposedChart,
  LineChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

const AnimatedTooltip = ({ active, payload, label, accentColor }) => {
  if (!active || !payload || !payload.length) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-lg border bg-slate-950/95 p-2 text-xs text-slate-200"
      style={{ borderColor: accentColor }}
    >
      <p className="mb-1 font-semibold" style={{ color: accentColor }}>{label}</p>
      {payload.map((point) => (
        <p key={point.dataKey}>
          {point.name}: <span className="font-semibold">{Number(point.value || 0).toFixed(2)}</span>
        </p>
      ))}
    </motion.div>
  )
}

export default function Charts({ entries }) {
  if (!entries || entries.length === 0) return null

  const calculatedEntries = entries.filter((entry) => !entry.isBaseline && entry.distance > 0 && entry.fuelFilled > 0)
  if (!calculatedEntries.length) return null

  const chartData = calculatedEntries.map((entry, index) => ({
    date: new Date(entry.timestamp).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }),
    mileage: parseFloat(entry.mileage),
    expense: parseFloat(entry.fuelCost),
    fuelFilled: parseFloat(entry.fuelFilled),
    efficiencyTrend: 0,
    costPerKm: parseFloat(entry.costPerKm),
    index,
  }))

  chartData.forEach((item, index) => {
    const start = Math.max(0, index - 2)
    const subset = chartData.slice(start, index + 1)
    const avg = subset.reduce((sum, value) => sum + value.mileage, 0) / subset.length
    item.efficiencyTrend = Number(avg.toFixed(2))
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section className="mx-auto mt-12 max-w-7xl px-4 sm:px-6">
      <div>
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="font-display text-3xl text-white sm:text-4xl"
        >
          Analytics & Trends
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {/* Mileage Chart */}
          <motion.div
            variants={itemVariants}
            className="rounded-2xl border border-cyan-300/25 bg-slate-900/85 p-6"
          >
            <h3 className="text-xl font-semibold text-white">Mileage Over Time</h3>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={chartData} margin={{ top: 18, right: 24, left: 0, bottom: 8 }}>
                <defs>
                  <linearGradient id="mileageGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00d9ff" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#00d9ff" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="4 4" stroke="#334155" opacity={0.3} />
                <XAxis dataKey="date" stroke="#94a3b8" tick={{ fontSize: 12 }} />
                <YAxis stroke="#94a3b8" tick={{ fontSize: 12 }} />
                <Tooltip
                  content={<AnimatedTooltip accentColor="#00d9ff" />}
                />
                <Legend wrapperStyle={{ paddingTop: '14px' }} />
                <Area
                  type="monotone"
                  dataKey="mileage"
                  stroke="#00d9ff"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#mileageGradient)"
                  name="Mileage (km/l)"
                />
                <Line
                  type="monotone"
                  dataKey="mileage"
                  stroke="#00d9ff"
                  strokeWidth={2.5}
                  dot={{ fill: '#00d9ff', r: 4 }}
                  activeDot={{ r: 6, fill: '#22d3ee' }}
                  name="Mileage Line"
                />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Fuel Expense Chart */}
          <motion.div
            variants={itemVariants}
            className="rounded-2xl border border-orange-300/25 bg-slate-900/85 p-6"
          >
            <h3 className="text-xl font-semibold text-white">Fuel Expenses Over Time</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData} margin={{ top: 18, right: 24, left: 0, bottom: 8 }}>
                <defs>
                  <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ff6b35" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="4 4" stroke="#334155" opacity={0.3} />
                <XAxis dataKey="date" stroke="#94a3b8" tick={{ fontSize: 12 }} />
                <YAxis stroke="#94a3b8" tick={{ fontSize: 12 }} />
                <Tooltip
                  content={<AnimatedTooltip accentColor="#ff6b35" />}
                />
                <Legend wrapperStyle={{ paddingTop: '14px' }} />
                <Line
                  type="monotone"
                  dataKey="expense"
                  stroke="url(#expenseGradient)"
                  strokeWidth={3}
                  dot={{ fill: '#fb923c', r: 4 }}
                  activeDot={{ r: 6, fill: '#fdba74' }}
                  name="Fuel Cost (INR)"
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Cost Per KM Trend */}
          {chartData.some((d) => d.costPerKm > 0) && (
            <motion.div
              variants={itemVariants}
              className="rounded-2xl border border-rose-300/25 bg-slate-900/85 p-6 lg:col-span-2"
            >
              <h3 className="text-xl font-semibold text-white">Cost Per Kilometer</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData} margin={{ top: 18, right: 24, left: 0, bottom: 8 }}>
                  <defs>
                    <linearGradient id="colorCostPerKm" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ff0055" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#ff0055" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="4 4" stroke="#334155" opacity={0.3} />
                  <XAxis dataKey="date" stroke="#94a3b8" tick={{ fontSize: 12 }} />
                  <YAxis stroke="#94a3b8" tick={{ fontSize: 12 }} />
                  <Tooltip
                    content={<AnimatedTooltip accentColor="#ff0055" />}
                  />
                  <Legend wrapperStyle={{ paddingTop: '14px' }} />
                  <Line
                    type="monotone"
                    dataKey="costPerKm"
                    stroke="#ff0055"
                    strokeWidth={3}
                    dot={{ fill: '#ff0055', r: 4 }}
                    activeDot={{ r: 6, fill: '#fb7185' }}
                    name="₹/km"
                  />
                </LineChart>
              </ResponsiveContainer>
            </motion.div>
          )}

          <motion.div
            variants={itemVariants}
            className="rounded-2xl border border-indigo-300/25 bg-slate-900/85 p-6 lg:col-span-2"
          >
            <h3 className="text-xl font-semibold text-white">Mileage vs Fuel Efficiency Trend</h3>
            <ResponsiveContainer width="100%" height={320}>
              <ComposedChart data={chartData} margin={{ top: 18, right: 24, left: 0, bottom: 8 }}>
                <CartesianGrid strokeDasharray="4 4" stroke="#334155" opacity={0.3} />
                <XAxis dataKey="date" stroke="#94a3b8" tick={{ fontSize: 12 }} />
                <YAxis yAxisId="left" stroke="#94a3b8" tick={{ fontSize: 12 }} />
                <YAxis yAxisId="right" orientation="right" stroke="#94a3b8" tick={{ fontSize: 12 }} />
                <Tooltip content={<AnimatedTooltip accentColor="#818cf8" />} />
                <Legend wrapperStyle={{ paddingTop: '14px' }} />
                <Bar yAxisId="right" dataKey="fuelFilled" fill="#475569" radius={[8, 8, 0, 0]} name="Fuel Filled (L)" />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="mileage"
                  stroke="#22d3ee"
                  strokeWidth={2.8}
                  dot={{ fill: '#22d3ee', r: 4 }}
                  name="Mileage (km/l)"
                />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="efficiencyTrend"
                  stroke="#818cf8"
                  strokeWidth={2.4}
                  strokeDasharray="6 5"
                  dot={false}
                  name="Efficiency Trend"
                />
              </ComposedChart>
            </ResponsiveContainer>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
