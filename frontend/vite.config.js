import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // While developing, React runs on http://localhost:5173 and Django runs
    // on http://localhost:8000. This "proxy" tells the Vite dev server:
    // "any request starting with /api, pass it along to Django".
    // So React can just call fetch('/api/todos/') and it reaches Django.
    proxy: {
      '/api': 'http://localhost:8000',
    },
  },
})
