import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { render, ROUTES, getPersonJsonLd } from '../.prerender/entry-server.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const distDir = path.resolve(__dirname, '../dist')
const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8')
const personJsonLd = JSON.stringify(getPersonJsonLd())

function escapeAttr(value) {
  return String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
}

function buildSeoHead(route) {
  return [
    `<title>${escapeAttr(route.title)}</title>`,
    `<meta name="description" content="${escapeAttr(route.description)}" />`,
    `<meta name="robots" content="noindex, nofollow" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${escapeAttr(route.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(route.description)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeAttr(route.title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(route.description)}" />`,
    `<script type="application/ld+json">${personJsonLd}</script>`,
  ].join('\n    ')
}

for (const route of ROUTES) {
  const appHtml = render(route.path)
  const html = template
    .replace('<!--seo-head-->', buildSeoHead(route))
    .replace('<!--app-html-->', appHtml)

  const targetDir =
    route.path === '/' ? distDir : path.join(distDir, route.path.replace(/^\/+/, ''))
  fs.mkdirSync(targetDir, { recursive: true })
  fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf-8')
  console.log(
    `prerendered: ${route.path} -> ${path.relative(distDir, path.join(targetDir, 'index.html'))}`,
  )
}
