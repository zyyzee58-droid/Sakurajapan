import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [react(), VitePWA({
    registerType: 'autoUpdate',
    manifest: {
      name: 'JAPAN WORK ACADEMY', short_name: 'JWA', description: 'Belajar bahasa Jepang dengan cara yang terstruktur.',
      theme_color: '#f8f5ef', background_color: '#f8f5ef', display: 'standalone',
      orientation: 'portrait', start_url: '/',
      icons: [{ src: '/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any maskable' }]
    },
    workbox: { navigateFallback: '/index.html', globPatterns: ['**/*.{js,css,html,svg,woff2}'] }
  })]
})
