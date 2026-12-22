/* Seletor de idioma: botão com o idioma atual (bandeira + sigla) que abre a lista com os dois idiomas
   (<details>, estilos em assets/css/lang-menu.css, fechar fora/Esc em assets/js/lang-menu.js).
   Usado pelo menu (src/components/SiteNav.astro) e pelo gerador das páginas em inglês. */
export function switchMarkup(current, ptUrl, enUrl, extraClass) {
  const langs = {
    pt: { code: 'PT', name: 'Português', flag: 'br', href: ptUrl, hreflang: 'pt-BR' },
    en: { code: 'EN', name: 'English', flag: 'us', href: enUrl, hreflang: 'en' },
  };
  const cur = langs[current];
  const label = current === 'pt' ? 'PT, idioma: Português' : 'EN, language: English';
  const items = ['pt', 'en'].map((key) => {
    const l = langs[key];
    const currentAttr = key === current ? ' aria-current="true"' : '';
    return `<li><a href="${l.href}" hreflang="${l.hreflang}" lang="${l.hreflang}"${currentAttr}><span aria-hidden="true" class="flag flag-${l.flag}"></span>${l.name}</a></li>`;
  }).join('');
  return `<details class="lang-menu${extraClass}"><summary aria-label="${label}"><span aria-hidden="true" class="flag flag-${cur.flag}"></span>${cur.code}</summary><ul class="lang-list">${items}</ul></details>`;
}
