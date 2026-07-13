import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// GitHub Pages 项目站点：https://<user>.github.io/tourist/
export default defineConfig({
  base: '/tourist/',
  plugins: [vue()],
  server: {
    port: 5173,
    open: true,
  },
})
