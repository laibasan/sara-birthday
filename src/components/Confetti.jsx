import { useEffect, useRef } from 'react'

/** Canvas confetti burst on game completion */
export default function Confetti({ active, onDone }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (!active) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const colors = ['#2dd4bf', '#a855f7', '#fbbf24', '#dc2626', '#10b981', '#f472b6']
    const pieces = Array.from({ length: 150 }, () => ({
      x: canvas.width / 2 + (Math.random() - 0.5) * 200,
      y: canvas.height / 2,
      vx: (Math.random() - 0.5) * 12,
      vy: -Math.random() * 14 - 4,
      w: 6 + Math.random() * 6,
      h: 4 + Math.random() * 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * 360,
      rotV: (Math.random() - 0.5) * 10,
      gravity: 0.25,
    }))

    let frame = 0
    const maxFrames = 120
    let animId

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      pieces.forEach((p) => {
        p.vy += p.gravity
        p.x += p.vx
        p.y += p.vy
        p.rot += p.rotV
        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate((p.rot * Math.PI) / 180)
        ctx.fillStyle = p.color
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h)
        ctx.restore()
      })
      frame++
      if (frame < maxFrames) {
        animId = requestAnimationFrame(draw)
      } else {
        onDone?.()
      }
    }
    draw()

    return () => cancelAnimationFrame(animId)
  }, [active, onDone])

  if (!active) return null
  return <canvas ref={canvasRef} className="confetti-canvas" aria-hidden="true" />
}
