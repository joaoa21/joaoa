// Dicionário dos cards da página Email Design (grupos, assuntos, tipos, alt) em cada idioma.
// Sai do mesmo catálogo que escreve a página em português: scripts/emails/catalog.mjs.
import { catalog, cardText, FILTERS } from '../emails/catalog.mjs';

export async function cards(lang) {
  const dict = {};
  for (const group of await catalog()) {
    dict[group.pt.title] = group[lang].title;
    dict[group.pt.text] = group[lang].text;
    if (group.badge) dict[group.badge.pt] = group.badge[lang];
    for (const item of group.items) {
      const pt = cardText(item, 'pt');
      const to = cardText(item, lang);
      dict[item.subject.pt] = item.subject[lang];
      dict[pt.type] = to.type;
      dict[pt.alt] = to.alt;
      dict[pt.open] = to.open;
    }
  }
  for (const f of FILTERS) dict[f.pt] = f[lang];
  // nos atributos (alt, aria-label) as aspas aparecem como &quot;
  for (const [pt, to] of Object.entries(dict)) if (pt.includes('"')) dict[pt.replace(/"/g, '&quot;')] = to.replace(/"/g, '&quot;');
  return dict;
}

/** Emails e prévias no idioma da página (os reais de CRM só existem em português). */
export const emailsNoIdioma = (lang, pasta) => [
  ['/projetos/email-design/emails/', `${pasta}emails/`],
  ...['claro', 'escuro', 'celular'].map((v) => [`-pt-${v}.webp`, `-${lang}-${v}.webp`]),
];
