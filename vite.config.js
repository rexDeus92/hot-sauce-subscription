import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Set base path for GitHub Pages deployment
  // Replace '/hot-sauce-subscription/' with your actual repository name
  base: process.env.NODE_ENV === 'production' ? '/hot-sauce-subscription/' : '/',
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    port: 3000,
    open: true
  }
})
