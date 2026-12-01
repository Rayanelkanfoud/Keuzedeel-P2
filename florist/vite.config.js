import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { createAnimalsApp } from './server/animals-app.js'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, import.meta.dirname, 'API_NINJAS_')
  const attachAnimalsApi = (server) => {
    server.middlewares.use(createAnimalsApp(env.API_NINJAS_KEY))
  }

  return {
    plugins: [
      react(),
      {
        name: 'animals-api',
        configureServer: attachAnimalsApi,
        configurePreviewServer: attachAnimalsApi,
      },
    ],
  }
})
