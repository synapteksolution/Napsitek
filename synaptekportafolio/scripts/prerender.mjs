/**
 * Prerender estático (SSG) que corre después de `vite build`.
 *
 * Por qué: el sitio es una SPA y sin esto el HTML que reciben Google, LinkedIn,
 * WhatsApp o ChatGPT es un <div id="root"></div> vacío con un solo título.
 * Aquí se genera un index.html completo por cada página e idioma, con su título,
 * descripción, canonical, hreflang y datos estructurados. React luego lo hidrata.
 *
 * También genera sitemap.xml (con alternates por idioma) y 404.html.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const ssrEntry = path.join(root, 'dist-ssr', 'entry-server.js')
const SITE_URL = 'https://napsitek.com'

const { render, buildHeadTags, ROUTES, PAGE_KEYS, LANGS } = await import(pathToFileURL(ssrEntry).href)
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')

if (!/<!--seo:start-->[\s\S]*<!--seo:end-->/.test(template) || !template.includes('<div id="root"></div>')) {
  throw new Error('index.html no tiene los marcadores esperados (<!--seo:start--> ... <!--seo:end--> y <div id="root"></div>)')
}

function page(html, head, lang) {
  return template
    .replace(/<html lang="[^"]*"/, `<html lang="${lang}"`)
    .replace(/<!--seo:start-->[\s\S]*<!--seo:end-->/, head)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`)
}

function write(urlPath, content) {
  const file = urlPath === '/' ? path.join(dist, 'index.html') : path.join(dist, urlPath, 'index.html')
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, content)
  return path.relative(dist, file)
}

let count = 0
for (const key of PAGE_KEYS) {
  for (const lang of LANGS) {
    const url = ROUTES[key][lang]
    const html = await render(url)
    if (!html.includes('<h1')) console.warn(`  aviso: ${url} no tiene <h1>`)
    if (html.includes('PENDIENTE')) console.warn(`  aviso: ${url} todavía tiene datos marcados como PENDIENTE`)
    console.log(`  ${url.padEnd(20)} -> ${write(url, page(html, buildHeadTags(key, lang), lang))}`)
    count++
  }
}

// 404 (el servidor la devuelve con status 404 para rutas inexistentes)
const notFoundHtml = await render('/__404__')
fs.writeFileSync(path.join(dist, '404.html'), page(notFoundHtml, buildHeadTags('notFound', 'es'), 'es'))

// sitemap.xml con hreflang
const today = new Date().toISOString().slice(0, 10)
const urls = PAGE_KEYS.flatMap((key) =>
  LANGS.map((lang) => {
    const alternates = [
      ...LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE_URL}${ROUTES[key][l]}"/>`),
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}${ROUTES[key].es}"/>`,
    ].join('\n')
    return `  <url>\n    <loc>${SITE_URL}${ROUTES[key][lang]}</loc>\n    <lastmod>${today}</lastmod>\n${alternates}\n  </url>`
  }),
)
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`,
)

console.log(`Prerender listo: ${count} páginas + 404.html + sitemap.xml`)
