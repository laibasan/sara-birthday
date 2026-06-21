import { useEffect, useState } from 'react'

/** Glowing action button with hover effects */
export default function GlowingButton({ children, onClick, variant = 'primary', className = '', disabled = false }) {
  const handleClick = () => {
    if (!disabled && onClick) onClick()
  }

  return (
    <button
      className={`glow-btn glow-btn--${variant} ${className} ${disabled ? 'glow-btn--disabled' : ''}`}
      onClick={handleClick}
      disabled={disabled}
    >
      <span className="glow-btn__shine" />
      <span className="glow-btn__text">{children}</span>
    </button>
  )
}
