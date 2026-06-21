import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Fireworks({ active }) {
  const [bursts, setBursts] = useState([])

  useEffect(() => {
    if (!active) return
    const iv = setInterval(() => {
      const id = Date.now() + Math.random()
      const color = ['#2dd4bf', '#a855f7', '#fbbf24', '#f87171', '#f97316'][Math.floor(Math.random() * 5)]
      const x = 10 + Math.random() * 80
      const y = 10 + Math.random() * 55
      const particleCount = 18
      const particles = Array.from({ length: particleCount }).map((_, i) => {
        const angle = (i * 2 * Math.PI) / particleCount + (Math.random() * 0.3 - 0.15)
        const distance = 50 + Math.random() * 70
        return {
          id: i,
          tx: Math.cos(angle) * distance,
          ty: Math.sin(angle) * distance,
        }
      })
      setBursts((b) => [...b.slice(-10), { id, x, y, color, particles }])
    }, 550)
    return () => clearInterval(iv)
  }, [active])

  if (!active) return null

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden" aria-hidden="true">
      <AnimatePresence>
        {bursts.map((b) => (
          <div key={b.id} className="absolute" style={{ left: `${b.x}%`, top: `${b.y}%` }}>
            {b.particles.map((p) => (
              <motion.div
                key={p.id}
                initial={{ x: 0, y: 0, scale: 1.5, opacity: 1 }}
                animate={{ x: p.tx, y: p.ty, scale: 0, opacity: 0 }}
                transition={{ duration: 1.1, ease: 'easeOut' }}
                className="absolute w-2 h-2 rounded-full"
                style={{ backgroundColor: b.color, boxShadow: `0 0 12px ${b.color}` }}
              />
            ))}
          </div>
        ))}
      </AnimatePresence>
    </div>
  )
}
