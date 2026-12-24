// Dicionário do corpo da página de iGaming: passa os textos dela pelo tradutor do idioma
// (src/igaming/ingles.js, espanhol.js), o mesmo que o navegador usa.
import { pagina } from '../../src/igaming/pagina.js';
import { segments } from './lib.mjs';

export function corpo(traduz) {
  const dict = {};
  for (const t of [...segments(pagina()).map((s) => s.text), 'Peça ampliada', 'Fechar', 'Anterior', 'Próxima']) { const v = traduz(t); if (v !== t) dict[t] = v; }
  return dict;
}
