const toNumber = (value) => {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : 0
}

const getLastFullTankCalculatedEntry = (entries) => {
  const fullEntries = (entries || []).filter((entry) => entry?.mode === 'full' && !entry?.isBaseline)
  return fullEntries.length ? fullEntries[fullEntries.length - 1] : null
}

const getLastFullTankReferenceEntry = (entries) => {
  const fullEntries = (entries || []).filter((entry) => entry?.mode === 'full')
  return fullEntries.length ? fullEntries[fullEntries.length - 1] : null
}

export const useMileageCalculator = () => {
  const calculateEntry = ({ mode, formData, entries }) => {
    const currentOdometer = toNumber(formData.currentOdometer)
    const fuelFilled = toNumber(formData.fuelFilled)
    const fuelCost = toNumber(formData.fuelCost)

    const warnings = []
    if (fuelFilled > 0 && fuelFilled < 2) {
      warnings.push({
        type: 'partialRefill',
        message: 'Partial refill detected. Mileage may be inaccurate.',
      })
    }

    if (mode === 'full') {
      const reference = getLastFullTankReferenceEntry(entries)

      if (!reference) {
        return {
          entry: {
            mode: 'full',
            isBaseline: true,
            isFullTank: true,
            currentOdometer,
            fuelFilled,
            fuelCost,
            previousOdometer: null,
            distance: 0,
            mileage: 0,
            costPerKm: 0,
            warnings,
          },
          warnings,
        }
      }

      const distance = currentOdometer - toNumber(reference.currentOdometer)
      const mileage = distance > 0 && fuelFilled > 0 ? distance / fuelFilled : 0
      const costPerKm = fuelCost > 0 && distance > 0 ? fuelCost / distance : 0

      return {
        entry: {
          mode: 'full',
          isBaseline: false,
          isFullTank: true,
          previousOdometer: toNumber(reference.currentOdometer),
          currentOdometer,
          distance,
          fuelFilled,
          mileage,
          fuelCost,
          costPerKm,
          warnings,
        },
        warnings,
      }
    }

    const previousOdometer = toNumber(formData.previousOdometer)
    const distance = currentOdometer - previousOdometer
    const mileage = distance > 0 && fuelFilled > 0 ? distance / fuelFilled : 0
    const costPerKm = fuelCost > 0 && distance > 0 ? fuelCost / distance : 0

    return {
      entry: {
        mode: 'quick',
        isBaseline: false,
        isFullTank: false,
        previousOdometer,
        currentOdometer,
        distance,
        fuelFilled,
        mileage,
        fuelCost,
        costPerKm,
        warnings,
      },
      warnings,
    }
  }

  const getDefaultMode = () => 'full'

  const getReferenceHint = (mode, entries) => {
    if (mode === 'quick') {
      const previous = entries?.length ? entries[entries.length - 1] : null
      return previous?.currentOdometer || ''
    }

    const lastFull = getLastFullTankReferenceEntry(entries)
    return lastFull?.currentOdometer || ''
  }

  const hasFullTankBaseline = (entries) => Boolean(getLastFullTankReferenceEntry(entries))

  const getLastCalculatedFullEntry = (entries) => getLastFullTankCalculatedEntry(entries)

  return {
    calculateEntry,
    getDefaultMode,
    getReferenceHint,
    hasFullTankBaseline,
    getLastCalculatedFullEntry,
  }
}
