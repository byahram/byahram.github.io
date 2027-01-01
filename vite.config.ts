import { resolve } from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import documentPublication from './document-publication.json' with { type: 'json' }

const documents = Object.entries(documentPublication)
const publicEntries = documents.filter(([, published]) => published).map(([route]) => `${route}/index.html`)
const privateRoutes = documents.filter(([, published]) => !published).map(([route]) => route)

const homeRedirect = `<!doctype html>
<html lang="ko">
  <head>
    <meta charset="UTF-8" />
    <meta name="robots" content="noindex" />
    <meta http-equiv="refresh" content="0; url=/" />
    <title>Ahram Kim — Personal Website</title>
  </head>
  <body><a href="/">메인으로 돌아가기</a></body>
</html>
`

export default defineConfig({
  appType: 'mpa',
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'unpublished-document-redirects',
      apply: 'build',
      generateBundle() {
        for (const route of privateRoutes) {
          this.emitFile({ type: 'asset', fileName: `${route}/index.html`, source: homeRedirect })
        }
      },
    },
  ],
  build: {
    emptyOutDir: true,
    rolldownOptions: {
      input: ['index.html', ...publicEntries].map((entry) => resolve(import.meta.dirname, entry)),
    },
  },
})
