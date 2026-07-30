import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages는 하위 경로에서 서비스되므로 에셋을 상대 경로로 빌드한다
  base: './',
  plugins: [react()],
})
