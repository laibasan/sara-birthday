import { useEffect, useState } from 'react'

export default function Fireworks({ active }) {
  const [bursts, setBursts] = useState([])

  useEffect(() => {
    if (!active) return
    const iv = setInterval(() => {
      setBursts((b) => [...b.slice(-15), {
        id: Date.now() + Math.random(),
        x: 10 + Math.random() * 80,
        y: 10 + Math.random() * 50,
        color: ['#2dd4bf', '#a855f7', '#fbbf24', '#f87171', '#f97316'][Math.floor(Math.random() * 5)],
      }])
    }, 700)
    return () => clearInterval(iv)
  }, [active])

  if (!active) return null

  return (
    <div className="fixed inset-0 pointer-events-none z-50" aria-hidden="true">
      {bursts.map((b) => (
        <div key={b.id} className="absolute" style={{ left: `${b.x}%`, top: `${b.y}%` }}>
          {Array.from({ length: 10 }).map((_, i) => (
            <span
              key={i}
              className="absolute w-1.5 h-1.5 rounded-full animate-ping"
              style={{
                background: b.color,
                transform: `rotate(${i * 36}deg) translateY(-30px)`,
                animationDuration: '1.2s',
              }}
            />
          ))}
        </div>
      ))}
    </div>
  )
}
