import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// `base` is set so the production build works when served from
// https://<user>.github.io/learn-code/ (a GitHub Pages project site).
// In dev it stays at "/" so `npm run dev` is unaffected.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/learn-code/' : '/',
  plugins: [react()],
}))
