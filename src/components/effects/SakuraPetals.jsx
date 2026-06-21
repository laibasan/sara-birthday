import { useEffect, useState } from 'react'

export default function SakuraPetals({ count = 20 }) {
  const [petals, setPetals] = useState([])

  useEffect(() => {
    setPetals(Array.from({ length: count }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 12,
      duration: 8 + Math.random() * 10,
      size: 6 + Math.random() * 10,
      color: Math.random() > 0.5 ? '#fda4af' : '#fbcfe8',
    })))
  }, [count])

  return (
    <div className="fixed inset-0 pointer-events-none z-[2] overflow-hidden" aria-hidden="true">
      {petals.map((p) => (
        <span
          key={p.id}
          className="absolute opacity-75 animate-sakura"
          style={{
            left: `${p.left}%`,
            top: '-20px',
            width: `${p.size}px`,
            height: `${p.size * 1.4}px`,
            background: p.color,
            borderRadius: '100% 10% 100% 100% / 100% 10% 100% 100%',
            transform: `rotate(${Math.random() * 360}deg)`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}
    </div>
  )
}
