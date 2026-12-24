// Endereços de cada página nos outros idiomas (português → en, es).
// Página nova: acrescente uma linha. Quem usa: menu, layout, sitemap e o gerador (make.mjs).
const PARES = {
  '/': ['/en/', '/es/'],
  '/cv/': ['/en/cv/', '/es/cv/'],
  '/links/': ['/en/links/', '/es/enlaces/'],
  '/projetos/': ['/en/projects/', '/es/proyectos/'],
  '/projetos/igaming/': ['/en/projects/igaming/', '/es/proyectos/igaming/'],
  '/artes-para-shows-e-festas/': ['/en/event-artwork/', '/es/diseno-para-conciertos-y-fiestas/'],
  '/projetos/sites/': ['/en/projects/websites/', '/es/proyectos/sitios-web/'],
  '/projetos/sites/kompres/': ['/en/projects/websites/kompres/', '/es/proyectos/sitios-web/kompres/'],
  '/projetos/sites/ms-corretora/': ['/en/projects/websites/ms-corretora/', '/es/proyectos/sitios-web/ms-corretora/'],
  '/projetos/sites/clube-de-ouro/': ['/en/projects/websites/clube-de-ouro/', '/es/proyectos/sitios-web/clube-de-ouro/'],
  '/projetos/sites/novo-save/': ['/en/projects/websites/novo-save/', '/es/proyectos/sitios-web/novo-save/'],
  '/projetos/identidade-visual/': ['/en/projects/brand-identity/', '/es/proyectos/identidad-visual/'],
  '/projetos/email-design/': ['/en/projects/email-design/', '/es/proyectos/email-design/'],
  '/projetos/social-media/': ['/en/projects/social-media/', '/es/proyectos/redes-sociales/'],
  '/criacao-de-sites/': ['/en/web-design/', '/es/diseno-web/'],
};
for (const marca of ['ms-corretora', 'ziga-agency', 'novo-save', 'mind', 'weld-inox', 'luna-advocacia', 'albuquerque-advogados', 'braco-forte', 'supermercado-cestao', 'venda-bar-arretado', 'duoplay'])
  PARES[`/projetos/identidade-visual/${marca}/`] = [`/en/projects/brand-identity/${marca}/`, `/es/proyectos/identidad-visual/${marca}/`];

const coluna = (i) => Object.fromEntries(Object.entries(PARES).map(([pt, x]) => [pt, x[i]]));
export const URLS = { en: coluna(0), es: coluna(1) };

/* Endereços da página em todos os idiomas: { pt, en, es }, ou null se ela só existe em português. */
export function versoes(pt) {
  return PARES[pt] ? { pt, en: PARES[pt][0], es: PARES[pt][1] } : null;
}

/* Marcações hreflang da página (iguais em todas as versões dela). `site` = https://joaoa.com.br */
export function hreflangs(urls, site, tag = 'link') {
  const linha = (hreflang, url) => `<${tag} rel="alternate" hreflang="${hreflang}" href="${site}${url}"/>`;
  return linha('pt-BR', urls.pt) + linha('en', urls.en) + linha('es', urls.es) + linha('x-default', urls.pt);
}
