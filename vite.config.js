import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [react(), VitePWA({
    registerType: 'autoUpdate',
    manifest: {
      name: 'Sakurajapan',
      short_name: 'Sakurajapan',
      description: 'Belajar bahasa Jepang dengan Sakurajapan.',
      theme_color: '#f4b27c',
      background_color: '#f4b27c',
      display: 'standalone',
      orientation: 'portrait',
      start_url: '/',
      icons: [{ src: '/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any maskable' }]
    },
    workbox: { navigateFallback: '/index.html', globPatterns: ['**/*.{js,css,html,svg,woff2}'] }
  })]
})
