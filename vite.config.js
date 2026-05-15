import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages 배포 시 repository 이름에 맞게 수정하세요
  // 예: base: '/sidetalk/'
  base: '/sidetalk/',
})
