# João Alberto — portfólio

Meu site pessoal: portfólio, cases, currículo e página de links, desenhado e desenvolvido por mim, em **Astro**: páginas estáticas, com um layout e componentes compartilhados.

**[joaoa.com.br](https://joaoa.com.br)** · [Blog](https://joaoa.com.br/blog/) · [LinkedIn](https://www.linkedin.com/in/joaoa210/)

![joaoa.com.br](https://joaoa.com.br/assets/img/og-cover.jpg)

## Destaques

- **Nuvem de pontos leve:** uma imagem WebP girando só com CSS (`assets/img/nuvem.webp` e `nuvem-sm.webp`), sem 3D e sem depender de aceleração de vídeo.
- **Animações com GSAP** (ScrollTrigger e SplitText) e rolagem suave com Lenis, respeitando "reduzir movimento" do sistema e com *fallback* caso o script não carregue.
- **Performance:** Lighthouse **100 no desktop**. A entrada da home é feita em CSS (não espera o JavaScript), as fontes são hospedadas no próprio site, os ícones são SVG no lugar de uma fonte de ícones e as galerias carregam miniaturas, baixando o original só ao ampliar.
- **Acessibilidade:** Lighthouse **100**. Link para pular ao conteúdo, galeria em `<dialog>` acessível, textos animados que continuam legíveis para leitores de tela e navegação por teclado.
- **SEO e compartilhamento:** títulos e descrições por página, Open Graph e X/Twitter com imagens próprias, dados estruturados (`Person`, `WebSite`), sitemap e Search Console.
- **Blog no mesmo domínio:** o blog é um projeto Astro separado ([joaoa-blog](https://github.com/joaoa21/joaoa-blog)), servido em `/blog` por proxy do Netlify, no mesmo domínio do portfólio.
- **Currículo** com versão para impressão/PDF otimizada para sistemas de recrutamento (ATS), em uma página.

## Stack

Astro · HTML · CSS · JavaScript (ES modules) · GSAP · Lenis · Netlify

---

## Como o projeto é organizado

- `src/pages/`: uma página `.astro` por endereço, em português (`src/pages/projetos/sites/kompres/index.astro` vira `/projetos/sites/kompres/`).
- `src/layouts/Base.astro`: o `<head>` de todas as páginas (título, descrição, endereço canônico, idiomas, Open Graph, fontes, ícones e estatísticas). Cada página passa só os seus dados; estilos e dados estruturados próprios entram pelo slot `head`.
- `src/components/`: menu (`SiteNav`), cantos da tela (`Hud`), redes sociais (`Socials`) e rodapé (`SiteFooter`).
- `public/`: tudo o que é servido como está: estilos, scripts, imagens, fontes, emails em HTML, demos (Clube de Ouro, pop-up), `_headers`, `_redirects`, `robots.txt` e `llms.txt`.
- `integrations/english.mjs`: gera a versão em inglês no fim do build (veja abaixo).
- `dist/`: o site montado (não vai para o git).

## Páginas

| Rota | Arquivos | O que é |
| --- | --- | --- |
| `/` | `src/pages/index.astro`, `public/style.css`, `public/main.js` | Home, com cores fixas por seção (`data-theme`) e as animações de entrada (`assets/js/home-motion.js`) |
| `/criacao-de-sites/` | `criacao-de-sites/`, `assets/css/servicos.css`, `assets/js/servicos-motion.js` | Página de serviço (SEO): tipos de projeto, processo animado na rolagem, o que todo site inclui, projetos e perguntas frequentes |
| `/projetos/` | `projetos/index.html` | Hub com todas as categorias |
| `/projetos/igaming/` | `projetos/igaming/` | Peças de CRM e gamificação, emails em HTML e o Clube de Ouro |
| `/projetos/oab/` | `projetos/oab/` | Case da campanha OAB/PE 2024 |
| `/projetos/sites/` | `projetos/sites/` | Índice e cases da MS Corretora, da Propostaria, do Clube de Ouro, do Kompres e do Email Generator; as telas de cada site ficam em `assets/projetos/sites/<site>/` (`cover.webp` é a capa composta, `hero.webp` a tela inicial) |
| `/projetos/identidade-visual/` | `projetos/identidade-visual/` | Página "em obras" (`noindex`) até os cases ficarem prontos |
| `/links/` | `links/` | Página de links para a bio (`noindex`) |
| `/cv/` | `cv/` | Currículo, com versão ATS para impressão/PDF em uma página (`noindex, nofollow`) |
| 404 / 403 | `404.html`, `403.html`, `error.*` | Páginas de erro com a TV animada |

## Estrutura compartilhada

Os caminhos de estilos, scripts e imagens abaixo ficam dentro de `public/`.

- **Estilos** em `assets/css/`:
  - `hub.css`: base das páginas internas (navegação, HUD, cards, botões).
  - `case.css`: cases e galerias.
  - `portfolio.css`: visualizador de peças.
  - `contact-socials.css`: bloco de redes sociais.
  - `igaming.css`, `sites.css` e `obras.css`: estilos das páginas específicas.
  - `mobile-home.css`: ajustes da home no celular.
- **Scripts** em `assets/js/`:
  - `hub.js`: navegação, Lenis e animações do hub.
  - `case.js`: animações dos cases (OAB e sites).
  - `igaming-motion.js` e `club-preview.js`: página de iGaming e modal do Clube de Ouro.
  - `gallery.js`: ampliação das peças num `<dialog>` acessível.
  - `nav.js`: menu.
- **Imagens**: cada projeto guarda os originais em `assets/` e as miniaturas em `assets/thumbs/`. As galerias carregam as miniaturas, e o original só baixa quando a peça é ampliada.
- **Rotas antigas** ficam em `_redirects`: `/portfolio/*` vai para `/projetos/igaming/*`, e o HTML antigo da OAB, para o case novo.

## Versão em inglês (`/en/`)

Todas as páginas têm versão em inglês em `/en/`, com endereços próprios (`/en/projects/`, `/en/projects/websites/`, `/en/web-design/`, `/en/cv/`…). As peças do portfólio em si (emails de campanha, demo do Clube de Ouro, pop-up) continuam em português, porque são o trabalho real.

- **Não existem arquivos de `/en/` no projeto.** Eles são gerados no fim de cada build (`integrations/english.mjs` + `scripts/i18n/make.mjs`), a partir das páginas em português já montadas, com as traduções em `scripts/i18n/pages/<página>.mjs` (textos repetidos, como menu e rodapé, em `common.mjs`). No `npm run dev`, a página em inglês é traduzida na hora em que é aberta.
- **Mudou um texto em português?** Acrescente a tradução no dicionário da página. O build avisa o que ficou sem tradução; `node scripts/i18n/scan.mjs` faz uma varredura extra depois do build.
- **Página nova?** Crie o `.astro` em português, acrescente o par de endereços em `URLS` (`scripts/i18n/common.mjs`) e um dicionário em `scripts/i18n/pages/`.
- O menu (`SiteNav`) e o gerador mantêm em todas as páginas o **seletor de idioma** (bandeira + sigla do idioma atual, que abre a lista com Português e English; `assets/css/lang-menu.css` e `assets/js/lang-menu.js`) e as marcações `hreflang`; nas páginas em inglês, links internos para `/en/`, `og:locale` e imagens de compartilhamento `og-*-en.jpg`.
- Textos dentro dos scripts (menu, galeria, tema) escolhem o idioma pelo `lang` da página.
- `_redirects` serve `en/404.html` para endereços inexistentes dentro de `/en/`. O `sitemap.xml` é gerado no build (`src/pages/sitemap.xml.js`) com as duas versões de cada página indexável; a data de cada uma vem do campo `updated` da página.

## Animações

Todas as páginas usam GSAP 3 (ScrollTrigger e SplitText) e Lenis, carregados do jsDelivr.

O conteúdo animado começa escondido por CSS só quando o JavaScript está ativo: `html.js:not(.reduce-motion):not(.motion-fallback)`. Cada página agenda um *fallback* no `<head>` que mostra tudo se o script não assumir a tempo. Com "reduzir movimento" ativado no sistema, nada é animado. As peças das galerias só aparecem depois que a imagem carregou.

## Rodar localmente

```bash
npm install
npm run dev
```

Abra http://localhost:4321. As páginas recarregam sozinhas a cada mudança.

```bash
npm run build      # monta o site em dist/ (português e inglês)
npm run preview    # serve dist/ em http://127.0.0.1:4173, com os _redirects e a 404, como a Netlify
npm run check      # confere dist/: referências locais, âncoras, maiúsculas e minúsculas em caminhos e sintaxe JavaScript
```

## Publicação

O Netlify publica a branch `main` automaticamente a cada push: roda `npm run build` e serve a pasta `dist/` (configuração em `netlify.toml`). Para testar mudanças maiores, trabalhe numa branch e abra um deploy preview antes de levar para a `main`.

O analytics só carrega no domínio publicado (`joaoa.com.br`), então testes locais e deploy previews não entram na contagem.
