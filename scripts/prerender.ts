import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { render } from '../dist-ssr/entry-server.js';

const template = await readFile('dist/index.html', 'utf8');
const escape = (value: string) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
for (const language of ['en', 'pt'] as const) {
  const result = render(language);
  const { title, description, image, url, jsonLd } = result.metadata;
  let html = template.replace(/lang="[^"]*"/, `lang="${language === 'pt' ? 'pt-BR' : 'en'}"`)
    .replace(/<title>.*?<\/title>/, `<title>${escape(title)}</title>`)
    .replace('<div id="root"></div>', `<div id="root">${result.html}</div>`);
  const meta: Record<string, string> = { description, 'og:title': title, 'og:description': description, 'og:image': image, 'og:locale': language === 'pt' ? 'pt_BR' : 'en_US', 'twitter:title': title, 'twitter:description': description, 'twitter:image': image };
  for (const [key, value] of Object.entries(meta)) {
    html = html.replace(new RegExp(`(<meta (?:name|property)="${key}" content=")[^"]*("[^>]*>)`), `$1${escape(value)}$2`);
  }
  let extra = `<script id="profile-jsonld" type="application/ld+json">${JSON.stringify(jsonLd).replaceAll('<', '\\u003c')}</script>`;
  if (url) {
    const origin = new URL(url).origin;
    extra += `<link rel="canonical" href="${url}"/><meta property="og:url" content="${url}"/>`;
    for (const lang of ['pt', 'en', 'x-default']) extra += `<link rel="alternate" hreflang="${lang}" href="${origin}/${lang === 'x-default' ? '' : lang}"/>`;
  }
  html = html.replace('</head>', `${extra}</head>`);
  await mkdir(`dist/${language}`, { recursive: true });
  await writeFile(`dist/${language}/index.html`, html);
  // Support hosts that resolve clean URLs as .html as well as directory indexes.
  await writeFile(`dist/${language}.html`, html);
  if (language === 'en') await writeFile('dist/index.html', html);
}
const origin = render('en').metadata.url ? new URL(render('en').metadata.url!).origin : undefined;
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n${origin ? `Sitemap: ${origin}/sitemap.xml\n` : ''}`);
if (origin) await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['', '/pt', '/en'].map(path => `<url><loc>${origin}${path}</loc></url>`).join('')}</urlset>`);
else console.warn('VITE_SITE_URL not configured: canonical, hreflang and sitemap omitted.');
