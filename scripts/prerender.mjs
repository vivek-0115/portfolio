import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  DEFAULT_MODE_ID,
  MODE_LIST,
  MODE_MAP,
  getCanonicalPath,
  getStructuredData,
  render,
} from '../.prerender/entry-server.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const distDir = path.resolve(__dirname, '../dist')
const publicDir = path.resolve(__dirname, '../public')
const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8')
const siteUrl = (process.env.VITE_SITE_URL || 'https://vivek0115.vercel.app').replace(/\/+$/, '')
const canonicalPortfolioUrl = `${siteUrl}${getCanonicalPath()}`

function esc(value) {
  return String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
}

const ROUTES = [
  {
    path: '/',
    title: 'Vivek Kumar — Backend & AI Engineer | Exploring Intelligence',
    description: MODE_MAP[DEFAULT_MODE_ID].seoDescription,
    canonical: canonicalPortfolioUrl,
    robots: 'index, follow',
  },
  ...MODE_LIST.map((m) => ({
    path: m.path,
    title: m.seoTitle,
    description: m.seoDescription,
    // Primary canonical URL points to machine-learning-lab to avoid duplicate-content dilution across the 4 visual modes
    canonical: canonicalPortfolioUrl,
    robots: m.id === DEFAULT_MODE_ID ? 'index, follow' : 'index, follow',
  })),
  {
    path: '/tools/interest-calculator',
    title: 'Interest Calculator — Vivek Kumar',
    description:
      'Simple interest calculator with single or dual rates and downloadable PDF reports powered by FastAPI.',
    canonical: `${siteUrl}/tools/interest-calculator`,
    robots: 'index, follow',
  },
]

const jsonLdScript = JSON.stringify(getStructuredData(siteUrl))

function buildSeoHead(route) {
  return [
    `<title>${esc(route.title)}</title>`,
    `<meta name="description" content="${esc(route.description)}" />`,
    `<meta name="robots" content="${esc(route.robots)}" />`,
    `<link rel="canonical" href="${esc(route.canonical)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${esc(route.title)}" />`,
    `<meta property="og:description" content="${esc(route.description)}" />`,
    `<meta property="og:url" content="${esc(route.canonical)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(route.title)}" />`,
    `<meta name="twitter:description" content="${esc(route.description)}" />`,
    `<script type="application/ld+json">${jsonLdScript}</script>`,
  ].join('\n    ')
}

for (const route of ROUTES) {
  const appHtml = render(route.path)
  const html = template
    .replace('<!--seo-head-->', buildSeoHead(route))
    .replace('<!--app-html-->', appHtml)

  const outDir = route.path === '/' ? distDir : path.join(distDir, route.path.replace(/^\/+/, ''))
  fs.mkdirSync(outDir, { recursive: true })
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8')
  console.log(`prerendered: ${route.path} -> ${path.relative(distDir, path.join(outDir, 'index.html'))}`)
}

// Generate robots.txt & sitemap.xml in dist/ (and keep public/ in sync with canonical URLs)
const robotsTxt = `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${canonicalPortfolioUrl}</loc>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${siteUrl}/tools/interest-calculator</loc>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
</urlset>
`

fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf-8')
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8')
fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf-8')
fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf-8')
console.log(`SEO assets generated for SITE_URL=${siteUrl} (canonical=${canonicalPortfolioUrl})`)
