import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: './',
  // 本地开发与预览统一走 3900（线上由 nginx 在 80 提供）
  server: { port: 3900, strictPort: true },
  preview: { port: 3900, strictPort: true },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('lunar-javascript')) return 'lunar'
        },
      },
    },
  },
})
