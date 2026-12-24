// Sitemap gerado no build a partir das próprias páginas: entra toda página indexável
// (com endereço canônico e sem "noindex"), com as versões em inglês e espanhol quando existem.
// A data vem do campo `updated` de cada página: troque só quando o conteúdo mudar de verdade.
import { SITE } from '../data/site.mjs';
import { versoes, hreflangs } from '../../scripts/i18n/urls.mjs';

const modules = import.meta.glob('./**/*.astro', { eager: true });

export function GET() {
  const entries = [];
  // Ordem estável: por arquivo da página em português, com as outras versões logo depois.
  for (const [file, mod] of Object.entries(modules).sort(([a], [b]) => a.localeCompare(b))) {
    if (file.includes('/_')) continue; // pasta com "_" = página oculta, o Astro não publica
    const page = mod.page;
    if (!page || page.canonical === false || /noindex/.test(page.robots || '')) continue;
    const pt = file.slice(1).replace(/index\.astro$/, '').replace(/\.astro$/, '/');
    const urls = versoes(pt);
    const lastmod = page.updated ? `<lastmod>${page.updated}</lastmod>` : '';
    const links = urls ? `\n    ${hreflangs(urls, SITE, 'xhtml:link')}` : '';
    for (const url of urls ? Object.values(urls) : [pt]) entries.push({ url, xml: `  <url><loc>${SITE}${url}</loc>${lastmod}${links}</url>` });
  }
  const body = entries.map((e) => e.xml).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${body}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
