import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// On GitHub Pages the site is served from /michaelcornell/.
// In dev (`npm run dev`) we keep base = '/' so localhost works normally.
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? '/michaelcornell/' : '/',
}))
