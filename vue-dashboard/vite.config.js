import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import federation from '@originjs/vite-plugin-federation'

export default defineConfig({
  plugins: [
    vue(),
    federation({
      name: 'vue_dashboard',
      filename: 'remoteEntry.js',
      exposes: {
        './VueDash': './src/components/Dashboard.vue',
      },
      shared: ['vue'],
    }),
  ],
  server: {
    port: 5002,
  },
  build: {
    target: 'esnext'
  }
})