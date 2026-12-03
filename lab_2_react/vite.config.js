import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  build: {
    rolldownOptions: {
      // Зберігає назви функцій у зібраному коді, щоб React Developer Tools
      // показували справжні назви компонентів і на опублікованому сайті.
      output: { keepNames: true },
    },
  },
})
