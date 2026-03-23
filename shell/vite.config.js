import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'

export default defineConfig({
  plugins: [
    react(),
   federation({
  name: 'shell',
  remotes: {
    react_dashboard: 'http://localhost:5001/assets/remoteEntry.js', 
    vue_dashboard: 'http://localhost:5002/assets/remoteEntry.js',   
  },
  shared: ['react', 'react-dom', 'vue'],
})
  ],
  server: {
    port: 5000,
  },
})