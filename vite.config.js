import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        // Cache the Three.js core independently of the renderer and custom shader.
        manualChunks(id) {
          if (id.includes('/three/build/three.core.js')) return 'three-core'
        },
      },
    },
  },
})
