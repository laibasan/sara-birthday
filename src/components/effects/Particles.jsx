import { useEffect, useRef } from 'react'

export default function Particles({ count = 50 }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const c = canvas.getContext('2d')
    let id
    const colors = ['#2dd4bf', '#a855f7', '#fbbf24', '#f87171', '#34d399', '#f97316']
    const resize = () => { canvas.width = innerWidth; canvas.height = innerHeight }
    resize()
    addEventListener('resize', resize)
    const pts = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width, y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4,
      r: 1 + Math.random() * 2, color: colors[Math.floor(Math.random() * colors.length)],
      a: 0.2 + Math.random() * 0.5,
    }))
    const draw = () => {
      c.clearRect(0, 0, canvas.width, canvas.height)
      pts.forEach((p) => {
        p.x += p.vx; p.y += p.vy
        if (p.x < 0) p.x = canvas.width; if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height; if (p.y > canvas.height) p.y = 0
        c.beginPath(); c.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        c.fillStyle = p.color; c.globalAlpha = p.a; c.fill()
      })
      c.globalAlpha = 1
      id = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(id); removeEventListener('resize', resize) }
  }, [count])

  return <canvas ref={ref} className="fixed inset-0 z-[1] pointer-events-none" aria-hidden="true" />
}
