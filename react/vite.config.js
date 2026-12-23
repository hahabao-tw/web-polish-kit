import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // three.js（R3F 場景）已用 lazy() 拆成獨立 chunk，約 930 kB；放寬警告門檻
  build: { chunkSizeWarningLimit: 1000 },
})
