import { reactRouter } from '@react-router/dev/vite'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const { VITE_API_URL } = loadEnv(mode, process.cwd())
  const laravel = VITE_API_URL && new URL(VITE_API_URL).origin
  return {
    plugins: [tailwindcss(), reactRouter()],
    // The API and the uploaded photos are on the website's own address. On the web host,
    // public/.htaccess does what this does here.
    server: { proxy: laravel && { '/api': laravel, '/storage': laravel } },
  }
})
