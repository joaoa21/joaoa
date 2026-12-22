// Coloca o CSS dentro do HTML das páginas listadas: a primeira pintura não espera por 8 arquivos.
// Precisa rodar depois do gerador do inglês.
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const PAGINAS = ['projetos/igaming/index.html', 'en/projects/igaming/index.html'];

export default () => ({
  name: 'css-na-pagina',
  hooks: {
    'astro:build:done': ({ dir }) => {
      const raiz = fileURLToPath(dir);
      for (const p of PAGINAS) {
        const html = fs.readFileSync(raiz + p, 'utf8');
        const novo = html.replace(/<noscript>[\s\S]*?<\/noscript>|<link\b[^>]*>/g, (tag) => {
          const url = /href="(\/assets\/css\/[^"?]+)/.exec(tag)?.[1];
          if (tag.startsWith('<noscript') || !url || !/rel="stylesheet"/.test(tag) || /media=/.test(tag)) return tag;
          return `<style>${fs.readFileSync(raiz + url.slice(1), 'utf8')}</style>`;
        });
        fs.writeFileSync(raiz + p, novo);
      }
    },
  },
});
