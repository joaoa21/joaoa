// Versões em inglês (/en/) e espanhol (/es/): geradas a partir das páginas em português já
// renderizadas, com os dicionários de scripts/i18n/<idioma>/. No build, grava os arquivos em
// dist/en/ e dist/es/; no `astro dev`, traduz na hora quando um endereço desses é aberto.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadPages, toLang, buildAll } from '../scripts/i18n/make.mjs';
import { LANGS } from '../scripts/i18n/langs.mjs';

export default function idiomas() {
  let publicDir;
  return {
    name: 'joaoa-idiomas',
    hooks: {
      'astro:config:done': ({ config }) => { publicDir = fileURLToPath(config.publicDir); },
      'astro:server:setup': ({ server }) => {
        server.middlewares.use(async (req, res, next) => {
          const pathname = (req.url || '').split('?')[0];
          const lang = pathname.split('/')[1];
          if (!Object.hasOwn(LANGS, lang)) return next();
          try {
            const pages = await loadPages(lang);
            const cfg = pages.find((p) => p.url === pathname || p.url === pathname + '/' || '/' + p.out === pathname);
            if (!cfg) return next();
            const origin = `http://${req.headers.host}`;
            const pt = await fetch(origin + (cfg.ptUrl || '/' + cfg.pt)).then((r) => r.text());
            const { html } = toLang(pt, cfg, lang, publicDir);
            res.setHeader('Content-Type', 'text/html; charset=utf-8');
            res.end(html);
          } catch (err) { next(err); }
        });
      },
      'astro:build:done': async ({ dir, logger }) => {
        const dist = fileURLToPath(dir);
        // /403/index.html → /403.html (o _redirects aponta para o arquivo)
        const nested = path.join(dist, '403', 'index.html');
        if (fs.existsSync(nested)) { fs.renameSync(nested, path.join(dist, '403.html')); fs.rmdirSync(path.join(dist, '403')); }
        const report = await buildAll(dist);
        const pending = report.filter((r) => r.left.length);
        for (const [lang, { nome }] of Object.entries(LANGS)) logger.info(`${report.filter((r) => r.lang === lang).length} páginas em ${nome} geradas`);
        for (const r of pending) { logger.warn(`${r.file}: ${r.left.length} sem tradução`); r.left.forEach((t) => logger.warn('   · ' + t)); }
      },
    },
  };
}
