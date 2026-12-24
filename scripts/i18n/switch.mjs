/* Seletor de idioma: botão com o idioma atual (bandeira + sigla) que abre a lista com os três idiomas
   (<details>, estilos em assets/css/lang-menu.css, fechar fora/Esc em assets/js/lang-menu.js).
   Usado pelo menu (src/components/SiteNav.astro), pelo currículo, pela página de links e pelo
   gerador das outras versões. `urls` = { pt, en, es } (versoes() em urls.mjs). */
const IDIOMAS = {
  pt: { code: 'PT', name: 'Português', flag: 'br', hreflang: 'pt-BR', label: 'PT, idioma: Português' },
  en: { code: 'EN', name: 'English', flag: 'us', hreflang: 'en', label: 'EN, language: English' },
  es: { code: 'ES', name: 'Español', flag: 'latam', hreflang: 'es', label: 'ES, idioma: Español' },
};

export function switchMarkup(current, urls, extraClass = '') {
  const cur = IDIOMAS[current];
  const items = Object.entries(IDIOMAS).map(([key, l]) => {
    const currentAttr = key === current ? ' aria-current="true"' : '';
    return `<li><a href="${urls[key]}" hreflang="${l.hreflang}" lang="${l.hreflang}"${currentAttr}><span aria-hidden="true" class="flag flag-${l.flag}"></span>${l.name}</a></li>`;
  }).join('');
  return `<details class="lang-menu${extraClass}"><summary aria-label="${cur.label}"><span aria-hidden="true" class="flag flag-${cur.flag}"></span>${cur.code}</summary><ul class="lang-list">${items}</ul></details>`;
}
