import { useEffect, useRef, useState } from 'react'

export default function AnimatedCounter({ value, duration = 1 }) {
  const [displayValue, setDisplayValue] = useState(0)
  const prevValueRef = useRef(0)

  useEffect(() => {
    let startValue = prevValueRef.current
    const targetValue = parseFloat(value) || 0
    const totalFrames = Math.max(1, Math.floor(duration * 60))
    const increment = (targetValue - startValue) / totalFrames
    let currentValue = startValue
    let frame = 0

    const interval = setInterval(() => {
      frame += 1
      currentValue += increment
      if (frame >= totalFrames) {
        setDisplayValue(targetValue)
        prevValueRef.current = targetValue
        clearInterval(interval)
      } else {
        setDisplayValue(parseFloat(currentValue.toFixed(2)))
      }
    }, 1000 / 60)

    return () => clearInterval(interval)
  }, [value, duration])

  return displayValue.toFixed(2)
}
