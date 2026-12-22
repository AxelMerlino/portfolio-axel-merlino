// Convierte la página en HTML estático después de `vite build`, para que el
// contenido y los metadatos existan sin ejecutar JavaScript.
import { existsSync } from 'node:fs'
import { readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'
import path from 'node:path'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const ssrDir = path.join(root, 'dist-ssr')

const { renderApp, renderHead, site } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href)

const fontFile = (await readdir(path.join(dist, 'assets'))).find((name) => /^archivo-latin-wdth-normal.*\.woff2$/.test(name))
if (!fontFile) throw new Error('No se encontró la tipografía en dist/assets.')

const replaceOnce = (html, marker, value) => {
  if (!html.includes(marker)) throw new Error(`Falta ${marker} en index.html.`)
  return html.replace(marker, () => value)
}

const file = path.join(dist, 'index.html')
let html = await readFile(file, 'utf8')
if (!html.includes(`<title>${site.title.replaceAll('&', '&amp;')}</title>`) || !html.includes(site.description)) {
  throw new Error('El título o la descripción de index.html no coinciden con src/data/portfolio.ts.')
}
html = replaceOnce(
  html,
  '<!--app-head-->',
  `<link rel="preload" href="/assets/${fontFile}" as="font" type="font/woff2" crossorigin />\n    ${renderHead()}`,
)
html = replaceOnce(html, '<!--app-html-->', renderApp())

// Corta el build si la página apunta a un archivo local o a una sección que no existe.
const missing = new Set()
for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"#?]+)"/g)) {
  if (!existsSync(path.join(dist, url))) missing.add(url)
}
for (const [, set] of html.matchAll(/srcset="([^"]+)"/gi)) {
  for (const url of set.split(',').map((entry) => entry.trim().split(' ')[0])) {
    if (url.startsWith('/') && !existsSync(path.join(dist, url))) missing.add(url)
  }
}
for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) {
  if (!html.includes(`id="${id}"`)) missing.add(`#${id}`)
}
if (missing.size > 0) throw new Error(`Enlaces rotos: ${[...missing].join(', ')}`)

await writeFile(file, html)
await rm(ssrDir, { recursive: true, force: true })
console.log('index.html generado y enlaces locales verificados.')
