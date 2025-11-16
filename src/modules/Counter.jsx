import { useEffect, useRef, useState } from 'react'

export default function Counter({ from = 0, to = 100, duration = 1200, className = '' }) {
  const [value, setValue] = useState(from)
  const rafRef = useRef()
  const startRef = useRef()

  useEffect(() => {
    const step = (timestamp) => {
      if (!startRef.current) startRef.current = timestamp
      const progress = Math.min((timestamp - startRef.current) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.floor(from + (to - from) * eased))
      if (progress < 1) rafRef.current = requestAnimationFrame(step)
    }
    rafRef.current = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafRef.current)
  }, [from, to, duration])

  return <span className={className}>{value}</span>
}
