import { useEffect, useState } from 'react'

/** Floating sakura petals across the screen */
export default function SakuraPetals({ count = 25 }) {
  const [petals, setPetals] = useState([])

  useEffect(() => {
    setPetals(
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 12,
        duration: 8 + Math.random() * 10,
        size: 8 + Math.random() * 12,
        hue: Math.random() > 0.5 ? '#fda4af' : '#fbcfe8',
      }))
    )
  }, [count])

  return (
    <div className="sakura-container" aria-hidden="true">
      {petals.map((p) => (
        <span
          key={p.id}
          className="sakura-petal"
          style={{
            left: `${p.left}%`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            width: p.size,
            height: p.size,
            background: p.hue,
          }}
        />
      ))}
    </div>
  )
}
