// Gera as páginas em inglês (/en/) a partir das páginas em português já renderizadas pelo Astro.
// Roda sozinho no fim do `astro build` (integrations/english.mjs) e, no `astro dev`, a cada
// endereço /en/... aberto. Os textos traduzidos ficam em scripts/i18n/pages/<página>.mjs;
// os repetidos, em common.mjs. Ao mudar um texto em português, acrescente a tradução no
// dicionário: o build lista o que ficou sem tradução.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { translate, absolutize, relink } from './lib.mjs';
import { URLS, COMMON, KEEP } from './common.mjs';
import { switchMarkup } from './switch.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SITE = 'https://joaoa.com.br';

function hreflangTags(ptUrl, enUrl) {
  return `<link rel="alternate" hreflang="pt-BR" href="${SITE}${ptUrl}"/><link rel="alternate" hreflang="en" href="${SITE}${enUrl}"/><link rel="alternate" hreflang="x-default" href="${SITE}${ptUrl}"/>`;
}

function addHreflang(html, ptUrl, enUrl) {
  if (html.includes('hreflang="x-default"')) return html;
  const tags = hreflangTags(ptUrl, enUrl);
  const canonical = html.match(/<link[^>]*rel="canonical"[^>]*\/?>/);
  if (canonical) return html.replace(canonical[0], canonical[0] + tags);
  return html.replace('</title>', '</title>' + tags);
}

/* ---------- Seletor de idioma ----------
   Botão com o idioma atual (bandeira + sigla) que abre a lista com os dois idiomas
   (<details>, estilos em assets/css/lang-menu.css, fechar fora/Esc em assets/js/lang-menu.js).
   O seletor fica entre <!--lang--> e <!--/lang--> para poder ser regravado. */
const LANG_CSS = '<link href="/assets/css/lang-menu.css" rel="stylesheet" media="print" onload="this.media=\'all\'"/><noscript><link href="/assets/css/lang-menu.css" rel="stylesheet"/></noscript>';
const LANG_JS = '<script src="/assets/js/lang-menu.js" defer></script>';

/* Tira o seletor que já existe e deixa o marcador <!--LANG-SWITCH--> no lugar. */
function removeSwitch(html) {
  return html
    .replace(/<!--lang-->[\s\S]*?<!--\/lang-->/, '<!--LANG-SWITCH-->')
    // o Astro tira os comentários do HTML: sem os marcadores, vale o próprio seletor
    .replace(/<details class="lang-menu lang-switch">[\s\S]*?<\/details>/, '<!--LANG-SWITCH-->')
    // formatos antigos (link simples com a bandeira do outro idioma)
    .replace(/<li class="nav-lang">[\s\S]*?<\/li>/, '<!--LANG-SWITCH-->')
    .replace(/<a class="toolbar-lang"[\s\S]*?<\/a>\n?/, '<!--LANG-SWITCH-->')
    .replace(/<a class="lang-switch[^"]*"[\s\S]*?<\/a>/, '<!--LANG-SWITCH-->');
}


/* Coloca o seletor: último item do menu, primeiro botão da barra do currículo
   ou no marcador <!--LANG-SWITCH--> (página de links e página em obras). */
function addSwitch(html, current, ptUrl, enUrl) {
  html = removeSwitch(html);
  const inNav = /<ul class="nav-links">[\s\S]*?<!--LANG-SWITCH-->[\s\S]*?<\/ul>/.test(html) || (!html.includes('<!--LANG-SWITCH-->') && /<ul class="nav-links">/.test(html));
  const inToolbar = !inNav && html.includes('<div class="toolbar-actions">');
  if (!html.includes('<!--LANG-SWITCH-->')) {
    if (inNav) html = html.replace(/(<ul class="nav-links">[\s\S]*?)<\/ul>/, '$1<!--LANG-SWITCH--></ul>');
    else if (inToolbar) html = html.replace('<div class="toolbar-actions">', '<div class="toolbar-actions">\n<!--LANG-SWITCH-->');
    else return html;
  }
  let markup;
  if (inNav) markup = `<li class="nav-lang">${switchMarkup(current, ptUrl, enUrl, '')}</li>`;
  else if (inToolbar) markup = switchMarkup(current, ptUrl, enUrl, '');
  else markup = switchMarkup(current, ptUrl, enUrl, html.includes('obras-tapes') ? ' lang-corner' : ' lang-switch');
  html = html.replace('<!--LANG-SWITCH-->', `<!--lang-->${markup}<!--/lang-->`);
  if (!html.includes('/assets/css/lang-menu.css')) html = html.replace('</head>', `${LANG_CSS}\n</head>`);
  if (!html.includes('/assets/js/lang-menu.js')) html = html.replace('</body>', `${LANG_JS}\n</body>`);
  return html;
}

/* O blog só existe em português: sai do menu, da home, da página de links e do FAQ em inglês.
   O currículo mantém, porque lá ele é um projeto. */
function removeBlog(html) {
  return html
    .replace(/\s*<li><a href="\/blog\/">[\s\S]*?<\/li>/g, '')
    .replace(/(?:<!-- =+ DO BLOG[^>]*-->\s*)?<section class="home-blog"[\s\S]*?<\/section>\s*/, '')
    .replace(/<link href="\/assets\/css\/home-blog\.css"[^>]*>\s*<noscript>[\s\S]*?<\/noscript>\s*/, '')
    .replace(/<script[^>]*src="\/assets\/js\/home-blog\.js"[^>]*><\/script>\s*/, '')
    .replace(/ <a href="\/blog\/[a-z0-9-]+\/">[^<]*<\/a>\.(?=<\/p>)/g, '');
}

/* Nomes dos breadcrumbs (BreadcrumbList) nos dados estruturados. */
const CRUMBS = { 'Início': 'Home', 'Projetos': 'Projects', 'Sites': 'Websites', 'Artes para shows e festas': 'Artwork for shows and parties' };

/* Dados estruturados: endereços da própria página e idioma. */
function jsonLd(html, dict) {
  return html.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g, (all, a, body, b) => {
    let out = body.replace(/"inLanguage":\s*"pt-BR"/g, '"inLanguage": "en"');
    out = out.replace(/("(?:url|item)":\s*")https:\/\/joaoa\.com\.br([^"#]*)(")/g, (m, k, p, q) => k + SITE + (URLS[p] || p) + q);
    for (const [pt, en] of Object.entries(dict)) out = out.split(`"${pt}"`).join(`"${en}"`);
    return a + out + b;
  });
}

/* Página em português (HTML pronto) → página em inglês.
   `assets` é a pasta onde estão os arquivos estáticos (public/ ou dist/), para achar og-nome-en.jpg. */
export function toEnglish(pt, cfg, assets) {
  let en = removeBlog(pt).replace(/<html lang="pt-BR"/, '<html lang="en"');
  for (const [a, b] of cfg.raw || []) {
    if (!en.includes(a)) throw new Error(`[${cfg.pt}] trecho bruto não encontrado: ${a.slice(0, 80)}`);
    en = en.split(a).join(b);
  }
  // imagens de compartilhamento em inglês, quando existem (og-nome-en.jpg)
  en = en.replace(/\/assets\/img\/(og-[a-z0-9-]+?)\.jpg/g, (m, n) => (!n.endsWith('-en') && fs.existsSync(path.join(assets, 'assets/img', n + '-en.jpg')) ? '/assets/img/' + n + '-en.jpg' : m));
  // mensagem pronta do WhatsApp
  en = en.replace(/\?text=(Oi%20Jo%C3%A3o(?:!|%21)%20Vi[^"]+)/g, (tudo, texto) => {
    const pt = decodeURIComponent(texto);
    const caso = pt.match(/Vi o case (.+) no site e quero falar sobre (.+)\./);
    const msg = caso ? `I saw the ${caso[1]} case on your website and want to talk about ${caso[2] === 'a minha marca' ? 'my brand' : 'my website'}.`
      : /suas marcas/.test(pt) ? 'I saw your brand work and want to create mine.'
      : /seus sites/.test(pt) ? 'I saw your websites and want one for my business.'
      : /seus projetos/.test(pt) ? 'I saw your projects and want to talk about mine.'
      : 'I saw your website and want to talk about a project.';
    return `?text=${encodeURIComponent('Hi João! ' + msg)}`;
  });
  en = en.split('?text=Oi%20Jo%C3%A3o!').join('?text=Hi%20Jo%C3%A3o!');
  en = removeSwitch(en);
  en = absolutize(en, cfg.ptUrl);
  en = relink(en, URLS);
  // o relink também troca os endereços das marcações hreflang: regrava o bloco certo
  en = en.replace(/<link rel="alternate" hreflang="pt-BR"[^>]*\/><link rel="alternate" hreflang="en"[^>]*\/><link rel="alternate" hreflang="x-default"[^>]*\/>/, hreflangTags(cfg.ptUrl, cfg.enUrl));
  en = en.replace(new RegExp(`content="${SITE}${cfg.ptUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`, 'g'), `content="${SITE}${cfg.enUrl}"`);
  en = en.replace(/<meta property="og:locale" content="pt_BR"\s*\/?>/, '<meta property="og:locale" content="en_US"/><meta property="og:locale:alternate" content="pt_BR"/>');
  en = jsonLd(en, { ...CRUMBS, ...(cfg.jsonDict || {}) });
  const { html, missing } = translate(en, { ...COMMON, ...cfg.dict });
  en = addSwitch(html, 'en', cfg.ptUrl, cfg.enUrl);
  const ignore = new Set([...KEEP, ...(cfg.keep || [])]);
  // tudo que não está no dicionário nem no KEEP é avisado; siglas de até 2 letras, não
  const left = missing.filter((t) => !ignore.has(t) && /\p{L}{3}/u.test(t));
  return { html: en, left };
}

/* Configuração de cada página (scripts/i18n/pages/*.mjs). */
export async function loadPages() {
  const files = fs.readdirSync(path.join(HERE, 'pages')).filter((f) => f.endsWith('.mjs'));
  return Promise.all(files.map(async (f) => (await import(`./pages/${f}?${fs.statSync(path.join(HERE, 'pages', f)).mtimeMs}`)).default));
}

/* Grava todas as páginas em inglês dentro de `root` (a pasta dist/ do build). */
export async function buildAll(root) {
  const report = [];
  for (const cfg of await loadPages()) {
    // Página oculta (pasta com "_" em src/pages) não é gerada: sem português, sem inglês.
    if (!fs.existsSync(path.join(root, cfg.pt))) continue;
    const pt = fs.readFileSync(path.join(root, cfg.pt), 'utf8');
    const { html, left } = toEnglish(pt, cfg, root);
    const enFile = path.join(root, cfg.en);
    fs.mkdirSync(path.dirname(enFile), { recursive: true });
    fs.writeFileSync(enFile, html);
    report.push({ en: cfg.en, left });
  }
  return report;
}
