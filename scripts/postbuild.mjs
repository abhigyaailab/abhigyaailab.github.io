/**
 * Post-build step for GitHub Pages.
 *
 * 1. Writes dist/<route>/index.html for every route with route-specific
 *    <title>, description, canonical and Open Graph tags. Deep links and
 *    refreshes then return a real page (HTTP 200) instead of a 404.
 * 2. Writes dist/404.html so unknown URLs render the in-app Not Found page.
 * 3. Generates dist/sitemap.xml from the same route list.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { routes, notFoundRoute } from '../src/data/routes.js'
import { site, trainingProgrammes } from '../src/data/siteData.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')

const escapeAttr = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function replaceTag(html, pattern, replacement, label) {
  if (!pattern.test(html)) throw new Error(`postbuild: could not find ${label} in index.html`)
  return html.replace(pattern, replacement)
}

function extraJsonLd(route) {
  if (route.path === '/training/') {
    return {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      itemListElement: trainingProgrammes.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Course',
          name: p.title,
          description: p.summary,
          url: `${site.url}/training/#${p.id}`,
          provider: { '@id': `${site.url}/#organization` },
        },
      })),
    }
  }
  const cs = route.path.match(/^\/case-studies\/([^/]+)\/$/)
  if (cs) {
    return {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${site.url}/` },
        { '@type': 'ListItem', position: 2, name: 'Case Studies', item: `${site.url}/case-studies/` },
        { '@type': 'ListItem', position: 3, name: route.title.split(' | ')[0], item: site.url + route.path },
      ],
    }
  }
  return null
}

function render(template, route, { noindex = false } = {}) {
  const url = site.url + route.path
  const title = escapeAttr(route.title)
  const desc = escapeAttr(route.description)
  let html = template
  html = replaceTag(html, /<title>[^<]*<\/title>/, `<title>${title}</title>`, '<title>')
  html = replaceTag(html, /(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${desc}$2`, 'meta description')
  html = replaceTag(html, /(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`, 'canonical')
  html = replaceTag(html, /(<meta property="og:title" content=")[^"]*(")/, `$1${title}$2`, 'og:title')
  html = replaceTag(html, /(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${desc}$2`, 'og:description')
  html = replaceTag(html, /(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`, 'og:url')
  html = replaceTag(html, /(<meta name="twitter:title" content=")[^"]*(")/, `$1${title}$2`, 'twitter:title')
  html = replaceTag(html, /(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, `$1${desc}$2`, 'twitter:description')
  if (noindex) {
    html = replaceTag(html, /<meta name="robots" content="[^"]*" \/>/, '<meta name="robots" content="noindex" />', 'robots')
    html = html.replace(/\s*<link rel="canonical"[^>]*>/, '')
  }
  const ld = extraJsonLd(route)
  if (ld) {
    html = html.replace('</head>', `  <script type="application/ld+json">${JSON.stringify(ld)}</script>\n  </head>`)
  }
  return html
}

const template = await readFile(join(dist, 'index.html'), 'utf8')

for (const route of routes) {
  const out = route.path === '/' ? join(dist, 'index.html') : join(dist, route.path, 'index.html')
  await mkdir(dirname(out), { recursive: true })
  await writeFile(out, render(template, route))
}

await writeFile(join(dist, '404.html'), render(template, notFoundRoute, { noindex: true }))

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((r) => `  <url><loc>${site.url}${r.path}</loc><priority>${r.priority}</priority></url>`).join('\n')}
</urlset>
`
await writeFile(join(dist, 'sitemap.xml'), sitemap)

console.log(`postbuild: wrote ${routes.length} route pages, 404.html and sitemap.xml`)
