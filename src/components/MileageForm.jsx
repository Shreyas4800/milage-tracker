import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertTriangle, Gauge, Sparkles, X } from 'lucide-react'
import { useMileageCalculator } from '../hooks/useMileageCalculator'

export default function MileageForm({
  onSubmit,
  onCancel,
  previousEntry,
  entries,
  defaultMode,
  getReferenceHint,
  hasFullTankBaseline,
  onButtonTapSound,
}) {
  const { calculateEntry } = useMileageCalculator()
  const [mode, setMode] = useState(defaultMode || 'full')
  const [formData, setFormData] = useState({
    previousOdometer: previousEntry?.currentOdometer || '',
    currentOdometer: '',
    fuelFilled: '',
    fuelCost: '',
  })
  const [errors, setErrors] = useState({})

  const isBaselineEntry = mode === 'full' && !hasFullTankBaseline

  const modeOptions = [
    {
      id: 'full',
      title: 'Full Tank Mode',
      subtitle: 'Recommended for accurate mileage',
    },
    {
      id: 'quick',
      title: 'Quick Mode',
      subtitle: 'Fast logging, lower accuracy',
    },
  ]

  const validateForm = () => {
    const newErrors = {}
    const curr = parseFloat(formData.currentOdometer)
    const fuel = parseFloat(formData.fuelFilled)

    if (!formData.currentOdometer) newErrors.currentOdometer = 'Required'
    if (!isBaselineEntry && !formData.fuelFilled) newErrors.fuelFilled = 'Required'

    if (mode === 'quick' && !formData.previousOdometer) {
      newErrors.previousOdometer = 'Required'
    }

    if (mode === 'quick' && formData.previousOdometer && formData.currentOdometer) {
      const prev = parseFloat(formData.previousOdometer)
      if (curr <= prev) {
        newErrors.currentOdometer = 'Must be greater than previous'
      }
    }

    if (mode === 'full' && hasFullTankBaseline && formData.currentOdometer) {
      const reference = Number(getReferenceHint('full', entries) || 0)
      if (curr <= reference) {
        newErrors.currentOdometer = 'Must be greater than last full-tank odometer'
      }
    }

    if (!isBaselineEntry && fuel <= 0 && formData.fuelFilled) {
      newErrors.fuelFilled = 'Must be greater than 0'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }))
    }
  }

  const handleModeChange = (nextMode) => {
    onButtonTapSound?.()
    setMode(nextMode)
    setErrors({})
    setFormData((prev) => ({
      ...prev,
      previousOdometer: getReferenceHint?.(nextMode, entries) || prev.previousOdometer,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validateForm()) return

    const { entry } = calculateEntry({
      mode,
      formData,
      entries,
    })

    onSubmit(entry)

    setFormData({
      previousOdometer: getReferenceHint?.(mode, [...entries, entry]) || '',
      currentOdometer: '',
      fuelFilled: '',
      fuelCost: '',
    })
  }

  const referenceForPreview = mode === 'full' ? Number(getReferenceHint?.('full', entries) || 0) : Number(formData.previousOdometer || 0)
  const previewDistance = (parseFloat(formData.currentOdometer) || 0) - referenceForPreview
  const previewFuel = parseFloat(formData.fuelFilled) || 0
  const previewMileage = !isBaselineEntry && previewDistance > 0 && previewFuel > 0 ? (previewDistance / previewFuel).toFixed(2) : '--'

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm"
        onClick={onCancel}
      >
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.25 }}
          className="mx-auto mt-20 w-[94%] max-w-3xl rounded-2xl border border-cyan-300/25 bg-slate-950/95 p-6 shadow-[0_0_35px_rgba(34,211,238,0.22)] sm:p-8"
          onClick={(event) => event.stopPropagation()}
        >
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="font-display text-2xl text-white">Log Ride Data</h2>
              <p className="text-sm text-slate-400">For best accuracy, always fill full tank.</p>
            </div>
            <button
              onClick={onCancel}
              className="rounded-lg border border-slate-700 bg-slate-900 p-2 text-slate-300 transition-colors hover:text-white"
              aria-label="Close form"
            >
              <X size={20} />
            </button>
          </div>

          <div className="mb-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {modeOptions.map((option) => (
              <button
                type="button"
                key={option.id}
                onClick={() => handleModeChange(option.id)}
                className={`rounded-xl border p-3 text-left transition-all ${
                  mode === option.id
                    ? 'border-cyan-300/40 bg-cyan-300/10 shadow-[0_0_18px_rgba(34,211,238,0.2)]'
                    : 'border-slate-700 bg-slate-900/60 hover:border-slate-500'
                }`}
              >
                <p className="text-sm font-semibold text-white">{option.title}</p>
                <p className="text-xs text-slate-400">{option.subtitle}</p>
              </button>
            ))}
          </div>

          {mode === 'full' && (
            <div className="mb-5 rounded-lg border border-cyan-300/25 bg-cyan-300/10 p-3 text-sm text-cyan-100">
              {isBaselineEntry
                ? 'First full-tank entry: Fill full tank and enter current odometer to set your baseline.'
                : 'Full Tank Mode active: Enter odometer and full-tank refill volume for highest mileage accuracy.'}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {mode === 'quick' && (
                <div>
                  <label className="mb-2 block text-sm text-slate-300">Previous Odometer (km)</label>
                  <input
                    type="number"
                    name="previousOdometer"
                    value={formData.previousOdometer}
                    onChange={handleChange}
                    placeholder="e.g. 12050"
                    className={`input-base ${errors.previousOdometer ? 'input-error' : ''}`}
                  />
                  {errors.previousOdometer && <p className="mt-1 text-xs text-rose-300">{errors.previousOdometer}</p>}
                </div>
              )}

              {mode === 'full' && (
                <div>
                  <label className="mb-2 block text-sm text-slate-300">Last Full-Tank Odometer</label>
                  <input
                    type="number"
                    value={getReferenceHint?.('full', entries) || ''}
                    disabled
                    className="input-base cursor-not-allowed opacity-70"
                  />
                </div>
              )}

              <div>
                <label className="mb-2 block text-sm text-slate-300">Current Odometer (km)</label>
                <input
                  type="number"
                  name="currentOdometer"
                  value={formData.currentOdometer}
                  onChange={handleChange}
                  placeholder="e.g. 12210"
                  className={`input-base ${errors.currentOdometer ? 'input-error' : ''}`}
                />
                {errors.currentOdometer && <p className="mt-1 text-xs text-rose-300">{errors.currentOdometer}</p>}
              </div>

              {!isBaselineEntry && (
                <div>
                  <label className="mb-2 block text-sm text-slate-300">Fuel Filled (liters)</label>
                  <input
                    type="number"
                    step="0.1"
                    name="fuelFilled"
                    value={formData.fuelFilled}
                    onChange={handleChange}
                    placeholder="e.g. 6.2"
                    className={`input-base ${errors.fuelFilled ? 'input-error' : ''}`}
                  />
                  {errors.fuelFilled && <p className="mt-1 text-xs text-rose-300">{errors.fuelFilled}</p>}
                  {previewFuel > 0 && previewFuel < 2 && (
                    <p className="mt-1 inline-flex items-center gap-1 text-xs text-amber-300">
                      <AlertTriangle size={13} /> Partial refill detected. Mileage may be inaccurate.
                    </p>
                  )}
                </div>
              )}

              <div>
                <label className="mb-2 block text-sm text-slate-300">Fuel Cost (optional)</label>
                <input
                  type="number"
                  step="0.01"
                  name="fuelCost"
                  value={formData.fuelCost}
                  onChange={handleChange}
                  placeholder="e.g. 650"
                  className="input-base"
                />
              </div>
            </div>

            <div className="grid gap-3 rounded-xl border border-slate-800 bg-slate-900/80 p-4 sm:grid-cols-3">
              <div className="rounded-lg bg-slate-950/80 p-3">
                <p className="text-xs uppercase tracking-[0.12em] text-slate-400">Distance</p>
                <p className="mt-1 text-lg font-bold text-cyan-300">{previewDistance > 0 ? `${previewDistance.toFixed(2)} km` : '--'}</p>
              </div>
              <div className="rounded-lg bg-slate-950/80 p-3">
                <p className="text-xs uppercase tracking-[0.12em] text-slate-400">Mileage</p>
                <p className="mt-1 inline-flex items-center gap-2 text-lg font-bold text-orange-300">
                  <Gauge size={16} /> {previewMileage === '--' ? '--' : `${previewMileage} km/l`}
                </p>
              </div>
              <div className="rounded-lg bg-slate-950/80 p-3">
                <p className="text-xs uppercase tracking-[0.12em] text-slate-400">Mode</p>
                <p className="mt-1 inline-flex items-center gap-2 text-lg font-bold text-rose-300">
                  <Sparkles size={16} /> {mode === 'full' ? 'Full Tank' : 'Quick'}
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onCancel}
                className="rounded-lg border border-slate-700 px-5 py-2.5 text-slate-200 transition-colors hover:bg-slate-900"
              >
                Cancel
              </button>
              <button
                type="submit"
                onClick={onButtonTapSound}
                className="rounded-lg border border-cyan-300/25 bg-gradient-to-r from-cyan-300 to-orange-400 px-5 py-2.5 font-bold text-slate-950 shadow-[0_0_18px_rgba(34,211,238,0.35)] transition-transform hover:-translate-y-[1px]"
              >
                {isBaselineEntry ? 'Set Baseline' : 'Save Entry'}
              </button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
