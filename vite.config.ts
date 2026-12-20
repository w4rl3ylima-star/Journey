import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

// Set GH_PAGES=true only in the GitHub Pages deploy workflow — the site is served from a
// /<repo>/ subpath there, while every other target (local dev, Vercel, Netlify...) serves from '/'.
const base = process.env.GH_PAGES ? '/Journey/' : '/'

// https://vite.dev/config/
export default defineConfig({
  base,
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      // Registered manually in main.tsx via virtual:pwa-register so an update can force an
      // immediate reload instead of just swapping the service worker in the background.
      injectRegister: null,
      includeAssets: ['icons/favicon.svg'],
      manifest: {
        name: 'Journey — Controle de Gastos',
        short_name: 'Journey',
        description: 'Anote seus gastos por voz ou texto, acompanhe categorias, projeções e metas.',
        theme_color: '#0f172a',
        background_color: '#0f172a',
        display: 'standalone',
        orientation: 'portrait',
        start_url: base,
        scope: base,
        lang: 'pt-BR',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/icon-maskable-192.png', sizes: '192x192', type: 'image/png', purpose: 'maskable' },
          { src: 'icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,ico,woff2}'],
        // The word-search game (public/caca-palavras/) and the movie guide (public/cineguia/) are
        // separate PWAs with their own service workers — keep Journey's worker from precaching
        // them or answering their navigations.
        globIgnores: ['caca-palavras/**', 'cineguia/**'],
        navigateFallbackDenylist: [/\/caca-palavras\//, /\/cineguia\//],
      },
    }),
  ],
})
