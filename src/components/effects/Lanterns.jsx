import { motion } from 'framer-motion'

export default function Lanterns() {
  const lanterns = Array.from({ length: 8 }, (_, i) => ({
    id: i, left: 5 + i * 12, delay: i * 0.4, size: 12 + (i % 3) * 4,
  }))

  return (
    <div className="fixed top-0 inset-x-0 h-16 pointer-events-none z-[3] overflow-hidden" aria-hidden="true">
      {lanterns.map((l) => (
        <motion.div
          key={l.id}
          className="absolute top-2"
          style={{ left: `${l.left}%` }}
          animate={{ y: [0, -6, 0], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 3 + l.delay, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div
            className="rounded-full bg-gradient-to-b from-orange-glow to-orange-dark shadow-lg shadow-orange/40"
            style={{ width: l.size, height: l.size * 1.4 }}
          />
          <div className="w-px h-4 bg-gold/50 mx-auto" />
        </motion.div>
      ))}
    </div>
  )
}
