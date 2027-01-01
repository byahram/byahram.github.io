import { resolve } from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  appType: 'mpa',
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      input: ['index.html', 'resume/index.html', 'portfolio/index.html'].map(
        (entry) => resolve(import.meta.dirname, entry),
      ),
    },
  },
})
