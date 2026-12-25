import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Static demo: no backend, so no /api proxy. Vite only serves the React app.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
  },
})
