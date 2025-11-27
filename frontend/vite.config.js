import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 3001, // frontend runs here
    proxy: {
      '/api': {
        target: 'http://localhost:4001', // 👈 must match backend port
        changeOrigin: true,
        secure: false,
      }
    }
  }
})
