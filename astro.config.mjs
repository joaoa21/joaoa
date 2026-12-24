import { defineConfig } from 'astro/config';
import idiomas from './integrations/idiomas.mjs';
import cssNaPagina from './integrations/css-na-pagina.mjs';

export default defineConfig({
  site: 'https://joaoa.com.br',
  // Mesmos endereços de antes: cada página numa pasta, com barra no fim.
  build: { format: 'directory' },
  // O HTML sai como foi escrito (o gerador das traduções compara textos).
  compressHTML: false,
  devToolbar: { enabled: false },
  integrations: [idiomas(), cssNaPagina()],
});
