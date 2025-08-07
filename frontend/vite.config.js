import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'


// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss()],
  server: {
    proxy: {
      '/films': {
        target: 'http://localhost:8080',
        changeOrigin: true
      },
      '/create': {
        target: 'http://localhost:8080',
        changeOrigin: true
      },
      '/film': {
        target: 'http://localhost:8080',
        changeOrigin: true
      }
    }
  }
})
