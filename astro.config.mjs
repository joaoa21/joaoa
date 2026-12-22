import { defineConfig } from 'astro/config';
import english from './integrations/english.mjs';
import cssNaPagina from './integrations/css-na-pagina.mjs';

export default defineConfig({
  site: 'https://joaoa.com.br',
  // Mesmos endereços de antes: cada página numa pasta, com barra no fim.
  build: { format: 'directory' },
  // O HTML sai como foi escrito (o gerador do inglês compara textos).
  compressHTML: false,
  devToolbar: { enabled: false },
  integrations: [english(), cssNaPagina()],
});
