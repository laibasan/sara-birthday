import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

const base = process.env.VITE_BASE || '/'

export default defineConfig({
  base,
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      strategies: 'injectManifest',
      srcDir: 'src',
      filename: 'sw.js',
      includeAssets: ['assets/*.png'],
      manifest: {
        name: 'Demon Slayer Birthday Trials',
        short_name: 'Birthday Trials',
        description: 'An interactive anime birthday adventure for Sara',
        theme_color: '#0a0f1a',
        background_color: '#0a0f1a',
        display: 'standalone',
        icons: [
          { src: `${base}assets/icon-192.png`, sizes: '192x192', type: 'image/png' },
          { src: `${base}assets/icon-512.png`, sizes: '512x512', type: 'image/png' },
        ],
      },
      injectManifest: {
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
      },
    }),
  ],
})
