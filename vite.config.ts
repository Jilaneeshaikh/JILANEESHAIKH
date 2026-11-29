import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Relative asset paths work on GitHub project Pages, Cloudflare Pages and Netlify.
  base: './',
  plugins: [react(), tailwindcss()],
})
