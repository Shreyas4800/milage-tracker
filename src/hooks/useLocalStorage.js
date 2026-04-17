import { useState, useEffect } from 'react'

const sanitizeEntries = (entries) => {
  if (!Array.isArray(entries)) return []

  return entries
    .map((entry) => ({
      ...entry,
      id: entry?.id ?? Date.now(),
      timestamp: entry?.timestamp ?? new Date().toISOString(),
      currentOdometer: Number(entry?.currentOdometer) || 0,
      previousOdometer: Number(entry?.previousOdometer) || 0,
      distance: Number(entry?.distance) || 0,
      fuelFilled: Number(entry?.fuelFilled) || 0,
      mileage: Number(entry?.mileage) || 0,
      fuelCost: Number(entry?.fuelCost) || 0,
      costPerKm: Number(entry?.costPerKm) || 0,
      mode: entry?.mode || 'quick',
      isBaseline: Boolean(entry?.isBaseline),
      warnings: Array.isArray(entry?.warnings) ? entry.warnings : [],
    }))
    .filter((entry) => Number.isFinite(entry.currentOdometer))
}

const getCalculatedEntries = (entries) =>
  (entries || []).filter((entry) => !entry.isBaseline && entry.distance > 0 && entry.fuelFilled > 0 && entry.mileage > 0)

const normalizeStoredValue = (key, value) => {
  if (key === 'mileageEntries') return sanitizeEntries(value)
  return value
}

export const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? normalizeStoredValue(key, JSON.parse(item)) : initialValue
    } catch (error) {
      console.error('Error reading from localStorage:', error)
      return initialValue
    }
  })

  useEffect(() => {
    const handleStorageSync = () => {
      try {
        const latest = window.localStorage.getItem(key)
        if (latest) {
          setStoredValue(normalizeStoredValue(key, JSON.parse(latest)))
        }
      } catch (error) {
        console.error('Error syncing localStorage:', error)
      }
    }

    window.addEventListener('storage', handleStorageSync)
    return () => window.removeEventListener('storage', handleStorageSync)
  }, [key])

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value
      const sanitizedValue = normalizeStoredValue(key, valueToStore)
      setStoredValue(sanitizedValue)
      window.localStorage.setItem(key, JSON.stringify(sanitizedValue))
    } catch (error) {
      console.error('Error writing to localStorage:', error)
    }
  }

  return [storedValue, setValue]
}

export const getMileageStats = (entries) => {
  const validEntries = getCalculatedEntries(entries)

  if (!validEntries.length) {
    return {
      latest: null,
      average: 0,
      bestMileage: 0,
      worstMileage: 0,
      totalCost: 0,
      totalDistance: 0,
      totalFuel: 0,
    }
  }

  const totalDistance = validEntries.reduce((sum, entry) => sum + (entry.distance || 0), 0)
  const totalCost = validEntries.reduce((sum, entry) => sum + (entry.fuelCost || 0), 0)
  const totalFuel = validEntries.reduce((sum, entry) => sum + (entry.fuelFilled || 0), 0)

  const average = totalFuel > 0 ? totalDistance / totalFuel : 0
  const latest = validEntries[validEntries.length - 1] || null
  const bestMileage = Math.max(...validEntries.map((entry) => entry.mileage || 0))
  const worstMileage = Math.min(...validEntries.map((entry) => entry.mileage || 0))

  return {
    latest,
    average,
    bestMileage,
    worstMileage,
    totalCost,
    totalDistance,
    totalFuel,
  }
}

export const getSmartWarnings = (entries, threshold = 15) => {
  if (!entries?.length) return []

  const warnings = []
  const latestEntry = entries[entries.length - 1]
  if (latestEntry?.warnings?.some((warning) => warning.type === 'partialRefill')) {
    warnings.push({
      id: 'partial-refill',
      type: 'warning',
      title: 'Partial refill detected',
      message: 'Mileage may be inaccurate because fuel filled is below 2 liters.',
    })
  }

  const validEntries = getCalculatedEntries(entries)
  if (validEntries.length < 2) return warnings

  const latest = validEntries[validEntries.length - 1]
  const previous = validEntries[validEntries.length - 2]

  if (!latest || !previous || !previous.mileage || previous.mileage <= 0) return warnings

  const percentChange = ((latest.mileage - previous.mileage) / previous.mileage) * 100

  if (percentChange < -threshold) {
    warnings.push({
      id: 'mileage-drop',
      type: 'warning',
      title: 'Mileage dropped significantly',
      message: 'Mileage dropped significantly. Check tire pressure or engine condition.',
      dropPercent: Math.abs(percentChange),
    })
  }

  return warnings
}
