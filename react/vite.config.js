// 需要先審查 vite 與 @vitejs/plugin-react 再安裝（見 README）
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig({ plugins: [react()] })
