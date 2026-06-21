import { useState, useEffect } from 'react'
import { getCountdownParts } from '../../utils/dateUnlock'

/** Live countdown to June 27 using local time */
export default function CountdownTimer() {
  const [parts, setParts] = useState(getCountdownParts())

  useEffect(() => {
    const interval = setInterval(() => setParts(getCountdownParts()), 1000)
    return () => clearInterval(interval)
  }, [])

  if (!parts) return null

  const units = [
    { label: 'Days', value: parts.days },
    { label: 'Hours', value: parts.hours },
    { label: 'Min', value: parts.minutes },
    { label: 'Sec', value: parts.seconds },
  ]

  return (
    <div className="flex gap-3 justify-center flex-wrap">
      {units.map((u) => (
        <div key={u.label} className="glass px-4 py-3 min-w-[4rem] text-center">
          <div className="font-cinzel text-2xl text-gold-glow">{String(u.value).padStart(2, '0')}</div>
          <div className="text-white/40 text-xs uppercase">{u.label}</div>
        </div>
      ))}
    </div>
  )
}
