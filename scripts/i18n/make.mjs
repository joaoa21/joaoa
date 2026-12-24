// Gera as versões em outros idiomas (/en/, /es/) a partir das páginas em português já renderizadas
// pelo Astro. Roda sozinho no fim do `astro build` (integrations/idiomas.mjs) e, no `astro dev`, a
// cada endereço /en/... ou /es/... aberto. Os textos traduzidos ficam em
// scripts/i18n/<idioma>/pages/<página>.mjs; os repetidos, em <idioma>/common.mjs; os endereços, em
// urls.mjs. Ao mudar um texto em português, acrescente a tradução nos dois dicionários: o build
// lista o que ficou sem tradução.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { translate, absolutize, relink } from './lib.mjs';
import { LANGS } from './langs.mjs';
import { URLS, versoes, hreflangs } from './urls.mjs';
import { switchMarkup } from './switch.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SITE = 'https://joaoa.com.br';

/* ---------- Seletor de idioma ----------
   Botão com o idioma atual (bandeira + sigla) que abre a lista com os idiomas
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
function addSwitch(html, current, urls) {
  html = removeSwitch(html);
  const inNav = /<ul class="nav-links">[\s\S]*?<!--LANG-SWITCH-->[\s\S]*?<\/ul>/.test(html) || (!html.includes('<!--LANG-SWITCH-->') && /<ul class="nav-links">/.test(html));
  const inToolbar = !inNav && html.includes('<div class="toolbar-actions">');
  if (!html.includes('<!--LANG-SWITCH-->')) {
    if (inNav) html = html.replace(/(<ul class="nav-links">[\s\S]*?)<\/ul>/, '$1<!--LANG-SWITCH--></ul>');
    else if (inToolbar) html = html.replace('<div class="toolbar-actions">', '<div class="toolbar-actions">\n<!--LANG-SWITCH-->');
    else return html;
  }
  let markup;
  if (inNav) markup = `<li class="nav-lang">${switchMarkup(current, urls)}</li>`;
  else if (inToolbar) markup = switchMarkup(current, urls);
  else markup = switchMarkup(current, urls, html.includes('obras-tapes') ? ' lang-corner' : ' lang-switch');
  html = html.replace('<!--LANG-SWITCH-->', `<!--lang-->${markup}<!--/lang-->`);
  if (!html.includes('/assets/css/lang-menu.css')) html = html.replace('</head>', `${LANG_CSS}\n</head>`);
  if (!html.includes('/assets/js/lang-menu.js')) html = html.replace('</body>', `${LANG_JS}\n</body>`);
  return html;
}

/* O blog só existe em português: sai do menu, da home, da página de links e do FAQ nas outras versões.
   O currículo mantém, porque lá ele é um projeto. */
function removeBlog(html) {
  return html
    .replace(/\s*<li><a href="\/blog\/">[\s\S]*?<\/li>/g, '')
    .replace(/(?:<!-- =+ DO BLOG[^>]*-->\s*)?<section class="home-blog"[\s\S]*?<\/section>\s*/, '')
    .replace(/<link href="\/assets\/css\/home-blog\.css"[^>]*>\s*<noscript>[\s\S]*?<\/noscript>\s*/, '')
    .replace(/<script[^>]*src="\/assets\/js\/home-blog\.js"[^>]*><\/script>\s*/, '')
    .replace(/ <a href="\/blog\/[a-z0-9-]+\/">[^<]*<\/a>\.(?=<\/p>)/g, '');
}

/* Dados estruturados: endereços da própria página e idioma. */
function jsonLd(html, lang, dict) {
  return html.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g, (all, a, body, b) => {
    let out = body.replace(/"inLanguage":\s*"pt-BR"/g, `"inLanguage": "${lang}"`);
    out = out.replace(/("(?:url|item)":\s*")https:\/\/joaoa\.com\.br([^"#]*)(")/g, (m, k, p, q) => k + SITE + (URLS[lang][p] || p) + q);
    for (const [pt, texto] of Object.entries(dict)) out = out.split(`"${pt}"`).join(`"${texto}"`);
    return a + out + b;
  });
}

/* Mensagem pronta do WhatsApp, com as frases do idioma (WHATSAPP em <idioma>/common.mjs). */
function whatsapp(html, frases) {
  return html
    .replace(/\?text=(Oi%20Jo%C3%A3o(?:!|%21)%20Vi[^"]+)/g, (tudo, texto) => {
      const pt = decodeURIComponent(texto);
      const caso = pt.match(/Vi o case (.+) no site e quero falar sobre (.+)\./);
      const msg = caso ? frases.caso(caso[1], caso[2] === 'a minha marca')
        : /suas marcas/.test(pt) ? frases.marcas
        : /seus sites/.test(pt) ? frases.sites
        : /seus projetos/.test(pt) ? frases.projetos
        : frases.site;
      return `?text=${encodeURIComponent(`${frases.oi} ${msg}`)}`;
    })
    .split('?text=Oi%20Jo%C3%A3o!').join('?text=' + encodeURIComponent(frases.oi));
}

/* Página em português (HTML pronto) → página em `lang` (en, es).
   `assets` é a pasta onde estão os arquivos estáticos (public/ ou dist/), para achar og-nome-<lang>.jpg. */
export function toLang(pt, cfg, lang, assets) {
  const L = LANGS[lang];
  const urls = versoes(cfg.ptUrl) || { pt: cfg.ptUrl, [lang]: cfg.url };
  let out = removeBlog(pt).replace(/<html lang="pt-BR"/, `<html lang="${lang}"`);
  for (const [a, b] of cfg.raw || []) {
    if (!out.includes(a)) throw new Error(`[${lang}] [${cfg.pt}] trecho bruto não encontrado: ${a.slice(0, 80)}`);
    out = out.split(a).join(b);
  }
  // imagens de compartilhamento no idioma, quando existem (og-nome-en.jpg, og-nome-es.jpg)
  out = out.replace(/\/assets\/img\/(og-[a-z0-9-]+?)\.jpg/g, (m, n) => (!n.endsWith('-' + lang) && fs.existsSync(path.join(assets, 'assets/img', `${n}-${lang}.jpg`)) ? `/assets/img/${n}-${lang}.jpg` : m));
  out = whatsapp(out, L.WHATSAPP);
  out = removeSwitch(out);
  out = absolutize(out, cfg.ptUrl);
  out = relink(out, URLS[lang]);
  // o relink também troca os endereços das marcações hreflang: regrava o bloco certo
  if (versoes(cfg.ptUrl)) out = out.replace(/(?:<link rel="alternate" hreflang="[^"]*"[^>]*\/>)+/, hreflangs(urls, SITE));
  out = out.replace(new RegExp(`content="${SITE}${cfg.ptUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`, 'g'), `content="${SITE}${cfg.url}"`);
  out = out.replace(/<meta property="og:locale" content="pt_BR"\s*\/?>/, `<meta property="og:locale" content="${L.ogLocale}"/>` + L.ogAlternates.map((x) => `<meta property="og:locale:alternate" content="${x}"/>`).join(''));
  out = jsonLd(out, lang, { ...L.CRUMBS, ...(cfg.jsonDict || {}) });
  const { html, missing } = translate(out, { ...L.COMMON, ...cfg.dict }, L.ATRIBUTOS);
  out = addSwitch(html, lang, urls);
  const ignore = new Set([...L.KEEP, ...(cfg.keep || [])]);
  // tudo que não está no dicionário nem no KEEP é avisado; siglas de até 2 letras, não
  const left = missing.filter((t) => !ignore.has(t) && /\p{L}{3}/u.test(t));
  return { html: out, left };
}

/* Configuração de cada página (scripts/i18n/<idioma>/pages/*.mjs). */
export async function loadPages(lang) {
  const dir = path.join(HERE, lang, 'pages');
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.mjs'));
  return Promise.all(files.map(async (f) => (await import(`./${lang}/pages/${f}?${fs.statSync(path.join(dir, f)).mtimeMs}`)).default));
}

/* Grava todas as páginas dos outros idiomas dentro de `root` (a pasta dist/ do build). */
export async function buildAll(root) {
  const report = [];
  for (const lang of Object.keys(LANGS)) for (const cfg of await loadPages(lang)) {
    // Página oculta (pasta com "_" em src/pages) não é gerada: sem português, sem as outras versões.
    if (!fs.existsSync(path.join(root, cfg.pt))) continue;
    const pt = fs.readFileSync(path.join(root, cfg.pt), 'utf8');
    const { html, left } = toLang(pt, cfg, lang, root);
    const file = path.join(root, cfg.out);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, html);
    report.push({ lang, file: cfg.out, left });
  }
  return report;
}
