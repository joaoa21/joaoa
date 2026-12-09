// Versão em inglês (/en/): gerada a partir das páginas em português já renderizadas,
// com os dicionários de scripts/i18n/pages/. No build, grava os arquivos em dist/en/;
// no `astro dev`, traduz na hora quando um endereço /en/... é aberto.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadPages, toEnglish, buildAll } from '../scripts/i18n/make.mjs';

export default function english() {
  let publicDir;
  return {
    name: 'joaoa-english',
    hooks: {
      'astro:config:done': ({ config }) => { publicDir = fileURLToPath(config.publicDir); },
      'astro:server:setup': ({ server }) => {
        server.middlewares.use(async (req, res, next) => {
          const pathname = (req.url || '').split('?')[0];
          if (!pathname.startsWith('/en/') && pathname !== '/en') return next();
          try {
            const pages = await loadPages();
            const cfg = pages.find((p) => p.enUrl === pathname || p.enUrl === pathname + '/' || '/' + p.en === pathname);
            if (!cfg) return next();
            const origin = `http://${req.headers.host}`;
            const pt = await fetch(origin + (cfg.ptUrl || '/' + cfg.pt)).then((r) => r.text());
            const { html } = toEnglish(pt, cfg, publicDir);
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
        logger.info(`${report.length} páginas em inglês geradas`);
        for (const r of pending) { logger.warn(`${r.en}: ${r.left.length} sem tradução`); r.left.forEach((t) => logger.warn('   · ' + t)); }
      },
    },
  };
}
