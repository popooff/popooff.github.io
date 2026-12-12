import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Relative base: works both on <user>.github.io and on <user>.github.io/portfolio/
  base: './',
  plugins: [vue(), tailwindcss()],
})
