import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages serves from /repo-name/ — set VITE_BASE in CI
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE || '/',
})
