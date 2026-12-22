import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.tsx'
import { links, profile, site } from './data/portfolio'

export function renderApp() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}

const escapeAttribute = (value: string) =>
  value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')

/** Metadatos para buscadores y redes, a partir de los mismos datos que usa la página. */
export function renderHead() {
  const image = `${site.url}/og-image.png`
  const meta = (key: 'name' | 'property', id: string, content: string) =>
    `<meta ${key}="${id}" content="${escapeAttribute(content)}" />`

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.fullName,
    jobTitle: 'Software Developer',
    url: site.url,
    image: `${site.url}${profile.photo}`,
    worksFor: { '@type': 'Organization', name: 'América Virtual' },
    sameAs: [links.linkedin, links.github],
    knowsAbout: ['C#', '.NET', 'ASP.NET Core', 'APIs REST', 'SQL Server', 'PostgreSQL', 'React Native'],
  }

  return [
    `<link rel="canonical" href="${site.url}/" />`,
    meta('name', 'author', profile.fullName),
    meta('property', 'og:type', 'website'),
    meta('property', 'og:locale', 'es_AR'),
    meta('property', 'og:site_name', profile.shortName),
    meta('property', 'og:title', site.title),
    meta('property', 'og:description', site.description),
    meta('property', 'og:url', `${site.url}/`),
    meta('property', 'og:image', image),
    meta('property', 'og:image:width', '1200'),
    meta('property', 'og:image:height', '630'),
    meta('property', 'og:image:alt', `${profile.fullName}, ${profile.title}`),
    meta('name', 'twitter:card', 'summary_large_image'),
    `<script type="application/ld+json">${JSON.stringify(jsonLd).replaceAll('<', '\\u003c')}</script>`,
  ].join('\n    ')
}

export { site }
