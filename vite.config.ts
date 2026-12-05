/// <reference types="vitest/config" />
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    // jsdom fakes a browser (document, window) so React components can render in tests.
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
  },
})
