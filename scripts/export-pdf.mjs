import process from 'node:process'
import { access, mkdir, rm, stat, writeFile } from 'node:fs/promises'
import { resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'
import documentPublication from '../document-publication.json' with { type: 'json' }

const dist = fileURLToPath(new URL('../dist/', import.meta.url))
const pdfDirectory = resolve(dist, 'pdf')
const origin = 'http://pdf-build.invalid'
const documents = [
  { filename: 'resume-ko.pdf', route: 'resume', language: 'ko' },
  { filename: 'resume-en-software.pdf', route: 'resume', language: 'en', focus: 'software' },
  { filename: 'resume-en-ai.pdf', route: 'resume', language: 'en', focus: 'ai' },
  { filename: 'portfolio.pdf', route: 'portfolio' },
]

async function serveBuild(route) {
  const url = new URL(route.request().url())
  const pathname = decodeURIComponent(url.pathname)
  const file = resolve(dist, `.${pathname}${pathname.endsWith('/') ? 'index.html' : ''}`)

  if (url.origin !== origin || !file.startsWith(`${resolve(dist)}${sep}`)) {
    await route.abort()
    return
  }

  const info = await stat(file).catch((error) => {
    if (error.code === 'ENOENT') return undefined
    throw error
  })

  if (info?.isFile()) {
    await route.fulfill({ path: file })
  } else {
    await route.fulfill({ status: 404 })
  }
}

async function preflight(page, document) {
  const path = `/${document.route}/`
  const response = await page.goto(origin + path)
  if (!response?.ok()) throw new Error(`Could not load ${path}: HTTP ${response?.status() ?? 'no response'}`)

  if (document.language) {
    await page.locator(`input[type="radio"][value="${document.language}"]`).check()
    if (document.focus) await page.getByLabel('Focus').selectOption(document.focus)
  }

  await page.emulateMedia({ media: 'print' })
  await page.locator('.document-sheet > .a4-page').first().waitFor({ state: 'visible' })

  return page.evaluate(async ({ language, focus }) => {
    const sheets = [...document.querySelectorAll('.document-sheet > .a4-page')]
    const images = sheets.flatMap((sheet) => [...sheet.querySelectorAll('img')])
    for (const image of images) image.loading = 'eager'
    await Promise.all([document.fonts.ready, ...images.map((image) => image.decode())])

    const failedFonts = [...document.fonts].filter((font) => font.status === 'error')
    if (failedFonts.length) throw new Error(`Fonts failed to load: ${failedFonts.map((font) => font.family).join(', ')}`)

    for (const [index, sheet] of sheets.entries()) {
      const number = index + 1
      const bounds = sheet.querySelector('.a4-bounds')
      const content = sheet.querySelector('.a4-content')
      if (!bounds || !content || (!content.textContent.trim() && !content.querySelector('img, svg, canvas'))) {
        throw new Error(`Empty document page: ${number}`)
      }
      if (Number(sheet.dataset.pageNumber) !== number ||
        (language && sheet.lang !== language) || (focus && sheet.dataset.position !== focus)) {
        throw new Error(`Unexpected document page or Resume selection: ${number}`)
      }

      const size = sheet.getBoundingClientRect()
      if (Math.abs(size.width - 210 * 96 / 25.4) > 1 || Math.abs(size.height - 297 * 96 / 25.4) > 1) {
        throw new Error(`Page is not unscaled A4: ${number}`)
      }
      if (bounds.scrollHeight > bounds.clientHeight + 1 || bounds.scrollWidth > bounds.clientWidth + 1) {
        throw new Error(`Content overflows A4 page ${number} (${sheet.parentElement.id})`)
      }
    }

    return sheets.length
  }, document)
}

function verifyPdf(bytes, expected) {
  // Chromium emits one /Type /Page dictionary per sheet, with uncompressed page metadata.
  const pdf = bytes.toString('latin1')
  const pages = pdf.match(/\/Type\s*\/Page\b/g)?.length ?? 0
  const boxes = [...pdf.matchAll(/\/MediaBox\s*\[0 0 ([\d.]+) ([\d.]+)\]/g)]
  if (!pdf.startsWith('%PDF-') || pages !== expected) {
    throw new Error(`Expected ${expected} PDF pages, found ${pages}`)
  }
  if (boxes.length !== expected || boxes.some(([, width, height]) =>
    Math.abs(Number(width) - 210 * 72 / 25.4) > 1 ||
    Math.abs(Number(height) - 297 * 72 / 25.4) > 1)) {
    throw new Error('PDF contains an invalid A4 page size')
  }
}

async function exportDocuments() {
  const publicDocuments = documents.filter(({ route }) => documentPublication[route])

  for (const { filename, route } of documents) {
    if (!documentPublication[route]) await rm(resolve(pdfDirectory, filename), { force: true })
  }

  if (publicDocuments.length === 0) {
    console.log('No public documents. PDF generation skipped.')
    return
  }

  for (const route of new Set(publicDocuments.map(({ route }) => route))) {
    try {
      await access(resolve(dist, route, 'index.html'))
    } catch (error) {
      throw new Error(`Cannot read dist/${route}/index.html. Run npm run build:web first.`, { cause: error })
    }
  }
  const browser = await chromium.launch()
  try {
    const output = []
    for (const document of publicDocuments) {
      const page = await browser.newPage({ viewport: { width: 1440, height: 1200 } })
      const errors = []
      page.on('pageerror', (error) => errors.push(error.message))
      page.on('requestfailed', (request) => {
        // The toolbar may cancel its availability check when Resume selection changes.
        if (request.method() !== 'HEAD') errors.push(`Request failed: ${request.url()}`)
      })
      page.on('response', (response) => {
        if (!response.ok() && response.request().method() !== 'HEAD') {
          errors.push(`HTTP ${response.status()}: ${response.url()}`)
        }
      })
      await page.route('**/*', serveBuild)

      try {
        const count = await preflight(page, document)
        const bytes = await page.pdf({ preferCSSPageSize: true, printBackground: true, displayHeaderFooter: false, tagged: true })
        if (errors.length) throw new Error(errors.join('\n'))
        verifyPdf(bytes, count)
        output.push({ filename: document.filename, count, bytes })
      } catch (error) {
        throw new Error(`${document.filename}: ${error.message}`, { cause: error })
      } finally {
        await page.close()
      }
    }

    await mkdir(pdfDirectory, { recursive: true })
    for (const { filename, count, bytes } of output) {
      await writeFile(resolve(pdfDirectory, filename), bytes)
      console.log(`dist/pdf/${filename} — ${count} pages, ${bytes.length} bytes`)
    }
  } finally {
    await browser.close()
  }
}

exportDocuments().catch((error) => {
  console.error(`PDF export failed: ${error.message}`)
  process.exitCode = 1
})
