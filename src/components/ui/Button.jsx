import { motion } from 'framer-motion'

export default function Button({ children, onClick, variant = 'primary', className = '', disabled = false, type = 'button' }) {
  return (
    <motion.button
      type={type}
      whileTap={{ scale: 0.95 }}
      whileHover={{ scale: disabled ? 1 : 1.03 }}
      className={`${variant === 'gold' ? 'btn-gold' : variant === 'crimson' ? 'btn-crimson' : variant === 'ghost' ? 'btn-glow glass text-white' : 'btn-primary'} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </motion.button>
  )
}
