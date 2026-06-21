import { useEffect, useRef } from 'react'

/** Canvas confetti burst */
export default function Confetti({ active, onDone }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!active) return
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    canvas.width = innerWidth
    canvas.height = innerHeight
    const colors = ['#2dd4bf', '#a855f7', '#fbbf24', '#dc2626', '#10b981', '#f97316']
    const pieces = Array.from({ length: 120 }, () => ({
      x: canvas.width / 2, y: canvas.height / 2,
      vx: (Math.random() - 0.5) * 12, vy: -Math.random() * 14 - 4,
      w: 6 + Math.random() * 6, h: 4 + Math.random() * 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * 360, rotV: (Math.random() - 0.5) * 10, g: 0.25,
    }))
    let frame = 0
    let id
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      pieces.forEach((p) => {
        p.vy += p.g; p.x += p.vx; p.y += p.vy; p.rot += p.rotV
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate((p.rot * Math.PI) / 180)
        ctx.fillStyle = p.color; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore()
      })
      if (++frame < 100) id = requestAnimationFrame(draw)
      else onDone?.()
    }
    draw()
    return () => cancelAnimationFrame(id)
  }, [active, onDone])

  if (!active) return null
  return <canvas ref={ref} className="fixed inset-0 z-[200] pointer-events-none" aria-hidden="true" />
}
