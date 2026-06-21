import { useEffect, useState } from 'react'

/** Firework bursts for celebration screen */
export default function Fireworks({ active }) {
  const [bursts, setBursts] = useState([])

  useEffect(() => {
    if (!active) return
    const interval = setInterval(() => {
      setBursts((prev) => [
        ...prev.slice(-20),
        {
          id: Date.now() + Math.random(),
          x: 10 + Math.random() * 80,
          y: 10 + Math.random() * 50,
          color: ['#2dd4bf', '#a855f7', '#fbbf24', '#f87171', '#34d399'][
            Math.floor(Math.random() * 5)
          ],
        },
      ])
    }, 600)
    return () => clearInterval(interval)
  }, [active])

  if (!active) return null

  return (
    <div className="fireworks-container" aria-hidden="true">
      {bursts.map((b) => (
        <div
          key={b.id}
          className="firework-burst"
          style={{ left: `${b.x}%`, top: `${b.y}%`, '--fw-color': b.color }}
        >
          {Array.from({ length: 12 }).map((_, i) => (
            <span
              key={i}
              className="firework-particle"
              style={{ transform: `rotate(${i * 30}deg) translateY(-40px)` }}
            />
          ))}
        </div>
      ))}
    </div>
  )
}
