---
name: joaoa.com.br
source: public/assets/css/tokens.css
style_guide: /style-guide/
colors:
  ink: "oklch(0.168 0 0)"         # #0f0f0f
  ink-2: "oklch(0.182 0 0)"       # #121212
  ink-3: "oklch(0.200 0.002 107)" # #161615
  stone-1: "oklch(0.479 0.008 89)" # #5f5d58
  stone-2: "oklch(0.641 0.011 88)" # #8f8c85
  stone-3: "oklch(0.910 0.010 88)" # #e4e1da
  paper: "oklch(0.955 0.007 89)"  # #f2f0eb
  paper-2: "oklch(0.967 0.007 89)" # #f6f4ef
  white: "oklch(1 0 0)"
  ink-4: "oklch(0.269 0 0)"       # #262626 moldura de celular nos mockups
  black: "oklch(0 0 0)"           # só sombras e véus
  illus-stone: "oklch(0.789 0.014 93)"    # #bdbab0 ilustração
  illus-graphite: "oklch(0.562 0.011 94)" # #77756e ilustração
  success: "oklch(0.468 0.108 152)"
  caution: "oklch(0.791 0.134 80)"
  caution-ink: "oklch(0.508 0.108 73)"
  error: "oklch(0.500 0.182 30)"
  roles:
    dark:  { bg: ink, fg: paper, soft: "fg 72%", muted: "fg 50%", line: "fg 14%", chip: "fg 7%" }
    light: { bg: paper, fg: ink-2, soft: "fg 70%", muted: "fg 60%", line: "fg 14%", chip: "fg 6%" }
typography:
  families: { sans: "Instrument Sans", mono: "DM Mono" }
  sizes:            # celular 360px -> desktop 1440px
    display: "51 -> 128px"
    h1: "40 -> 72px"
    h2: "36 -> 60px"
    h3: "20 -> 26px"
    h4: "18 -> 20px"
    lead: "18 -> 22px"
    body: "17 -> 19px"
    small: "14 -> 15px"
    label: "12 -> 13px"
  weights: [400, 500, 600]
  line_height: { display: 0.95, heading: 1.08, snug: 1.3, body: 1.6 }
  tracking: { display: "-0.045em", heading: "-0.025em", snug: "-0.01em", label: "0.08em" }
rounded: { xs: 4px, sm: 8px, md: 12px, lg: 16px, xl: 22px, pill: 999px }
spacing:
  scale: [4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128]
  inline: 8px
  tight: 12px
  stack: 16px
  group: "24 -> 32px"
  block: "40 -> 64px"
  section: "64 -> 96px"
  section-sm: "48 -> 80px"
  page-top: 144px
  gutter: "24 -> 64px"
  pad-card: "20 -> 32px"
  control-height: 48px
layout:
  containers: { text: 680px, default: 1216px }
  grid: { desktop: 12, tablet: 8, mobile: 4, column: 72px, gap: "16 -> 32px" }
  breakpoints: [480, 768, 1024, 1280, 1536, 1920, 2560]
shadows:
  sm: "0 14px 30px / 14%"
  md: "0 18px 40px / 45%"
  lg: "0 40px 120px / 35%"
  hard: "12px 12px 0 / 35%"
  hard-sm: "8px 8px 0 / 35%"
motion:
  ease: "cubic-bezier(0.22, 1, 0.36, 1)"
  durations: { fast: 180ms, base: 300ms, slow: 600ms, intent: 80ms }
  stagger: 50ms
components: [btn, btn-sweep, link, hub-label, pcard, brief-field, brief-option, site-nav, site-footer]
---

# DESIGN.md

## Overview

Portfólio de João Alberto, web designer e desenvolvedor front-end. Identidade em preto e off-white: o contraste entre os dois é o destaque, sem cor de marca. Superfícies quietas, tipografia grande nos títulos e um tom quente e discreto nos neutros, vindo do papel.

Os valores vivem só em `public/assets/css/tokens.css`. Este arquivo descreve os mesmos valores para quem for trabalhar no site; a página `/style-guide/` mostra tudo renderizado. Mudou um token, muda este arquivo junto.

## Colors

- Rampa de neutros no matiz 88 (o tom do papel), com croma quase zero nos escuros.
- O tema escuro é o padrão. Seções e páginas claras usam `data-theme="light"`.
- Três papéis de texto: `--fg` (primário), `--soft` (secundário) e `--muted` (discreto), todos derivados de `--fg` com `color-mix`. Contraste conferido: no escuro 16,8 / 9,0 / 4,8:1; no claro 16,4 / 6,6 / 4,7:1.
- `--line` para fios e bordas, `--chip` para superfícies sutis.
- Status só onde significa algo: `--success`, `--caution` (páginas em obras), `--error` (formulário).

## Typography

- Instrument Sans em tudo. DM Mono só em rótulos curtos, dados e medidas.
- Nove tamanhos fluidos (360 a 1440px). Nenhum componente define `font-size` fora deles.
- `--fs-display` é o título de abertura: hero da home, hubs e cases.
- `--fs-label` só para o que é rótulo; texto corrido nunca fica abaixo de `--fs-small` (14px).
- Pesos 400, 500 e 600. Hierarquia por tamanho e cor.
- Rótulos mono a 12px no mínimo, em caixa alta com `--ls-label`.

## Layout

- Espaço por `gap`, nos níveis `inline < tight < stack < group < block < section`.
- Toda seção usa `--space-section` em cima e embaixo, ou `--space-section-sm` em seções de transição.
- O topo das páginas internas usa `--space-page-top`, que já desconta o menu fixo.
- Breakpoints fixos: 480, 768, 1024, 1280, 1536, 1920 e 2560px, escritos como `max-width: 767px` / `min-width: 768px`.
- O menu vira o menu de celular abaixo de 1024px (`nav.js` usa a mesma media query). Entre 1024 e 1279px ele fica compacto.

### Grid (regra do site inteiro)

Um grid só, igual em todas as páginas: 1216px de conteúdo, 12 colunas de 72px e 32px entre elas. São 8 colunas no tablet (768px) e 4 no celular, com 16px entre elas.

1. **Uma linha de cada lado.** Todo título, texto, card, imagem e o rodapé começam e terminam no limite do `--container`. Página nenhuma tem container próprio. Em tela maior que 1440px, o que cresce é a margem.
2. **Margem mínima `--gutter`:** 24px no celular, 64px no desktop.
3. **Vão entre colunas e entre cards é sempre `--grid-gap`.** Com ele, 2, 3, 4 ou 6 cards iguais já caem nas colunas.
4. **Divisão desigual usa `--span-N`** (largura de N colunas): `grid-template-columns: var(--span-7) var(--span-4); justify-content: space-between`. Nada de `1.25fr .75fr`, `18rem 1fr` ou `max-width: 46rem`.
5. **Cabeçalho de seção:** título em até 8 colunas. O texto de apoio usa a largura toda quando não há nada ao lado, de preferência numa linha só no desktop (até cerca de 100 caracteres). Com imagem ao lado, fica em 7 colunas. Alinha com o título, nunca com o número antes dele. `text-wrap: balance` só em títulos e texto centralizado. Perguntas frequentes, 9 colunas; texto corrido, `--container-text`.
6. **Abaixo de 1024px `--span-N` vale 100%:** a divisão desigual empilha, ou ganha uma própria (4 + 4 no tablet).
7. **Página nova** usa `.wrap` (largura) e `.cols` (12, 8 ou 4 colunas), que estão no `base.css`.

Fora do grid, de propósito:
- fundos, faixas de cor e o que rola de ponta a ponta (parede do Social Media, carrosséis);
- pranchas dos cases de marca (`.cx--junto`): dentro do container e sem vão entre elas;
- o menu depois de rolar, que vira uma cápsula no centro (no topo da página ele começa e termina no grid), e os rótulos fixos dos cantos da tela;
- currículo, que é uma coluna central, e as páginas de erro, que são ilustração;
- página de links: no computador, painel fixo à esquerda e só o lado direito rola; no celular, uma coluna;
- o que está dentro de um card, janela ou mockup.

`npm run check` acusa container antigo, fração quebrada (`1.25fr`) e largura solta. Exceção de verdade leva o comentário `/* fora do grid: motivo */` na mesma linha.

## Elevation & Depth

- Borda para estrutura, sombra para elevação.
- `--shadow-sm` em cards sobre o claro, `--shadow-md` em menus sobre o escuro, `--shadow-lg` em modais.
- `--shadow-hard` e `--shadow-hard-sm`: sombra dura deslocada do card de projeto no hover.
- As ilustrações das páginas de erro e em obras (TV e placas) têm sombras duras próprias.
- Anéis de foco e de borda (`0 0 0 Npx`) não são elevação e ficam fora dessa escala.

## Shapes

- Raios `--radius-xs` a `--radius-xl` e `--radius-pill`. Raio interno = externo menos o padding, nunca abaixo de 4px.

## Components

- `.btn`: botão principal, sólido, com ícone de seta.
- `.btn-sweep`: botão secundário com o ícone num quadrado.
- Links no texto: sublinhado de 1,5px com `text-underline-offset: 0.2em`.
- `.hub-label`: rótulo mono com fio antes do texto.
- `.pcard`: card de projeto com prévia, título, descrição e link.
- `.brief-field` e `.brief-option`: campos e opções do formulário de briefing, em superfície branca.
- `SiteNav`, `SiteFooter` e `Hud`: componentes Astro em `src/components/`.

### Peças prontas: reaproveitar antes de criar

| Peça | Onde fica | Para quê |
| --- | --- | --- |
| `Base` | `src/layouts/Base.astro` | `<head>` de todas as páginas |
| `Case` | `src/layouts/Case.astro` | todo case de site e de marca |
| `Service` | `src/layouts/Service.astro` | páginas de serviço |
| `SiteNav`, `SiteFooter`, `Hud`, `Socials`, `Zap` | `src/components/` | menu, rodapé, cantos, redes e botão do WhatsApp |
| `MenuCss`, `MotionLibs` | `src/components/` | estilos do menu e bibliotecas de animação |
| `.hv-*` | `hub-vitrine.css` | abertura e grade das páginas de projetos |
| `.vt-*` | `home-vitrine.css` | seções de vitrine da home |
| `.cx-*` | `case-vitrine.css` | aberturas e blocos dos cases |

Case novo: copiar um case do mesmo tipo em `src/pages/projetos/`, trocar os dados passados ao `Case` (lista no topo do arquivo) e montar o conteúdo só com blocos `.cx-*`. Depois, pôr o card no hub, as traduções em `scripts/i18n/en/pages/` e `es/pages/` e rodar `node scripts/check-site.mjs`.

Grade de cards nunca termina com um card sozinho e vazio ao lado, em nenhuma largura.

## Exceções

Ficam fora dos tokens, de propósito:
- ilustrações: os números grandes da TV da 404/403 e as placas das páginas em obras, com tamanhos e cores próprias;
- conteúdo de cliente: a miniatura de style guide no case de sites (`.sg-*`) e a cor da marca no case da OAB;
- ajustes ópticos de 1 a 2px (fios, alinhamento de ícone);
- `env(safe-area-inset-*)`, sempre dentro de `max()` com um token;
- a folha de impressão do currículo, em `pt`;
- `0.01ms` nas regras de "reduzir movimento".
- no blog: os textos das capas geradas (em `cqi`, escalam com o card) e os dois vermelhos de exclusão do painel.

## Blog

O blog (`joaoa-blog`, servido em `/blog`) carrega este mesmo `tokens.css` de `https://joaoa.com.br/assets/css/tokens.css`, como já faz com o `cookies.js`. Mudou um token aqui, o blog acompanha no próximo carregamento; não existe cópia para manter em dia. O tema claro do blog usa `html.light`, que o `tokens.css` já cobre.

## Do's and Don'ts

- Usar só os tokens. Nada de `font-size`, cor, espaço ou raio solto.
- Hover só dentro de `(hover: hover) and (pointer: fine)`; foco de teclado sempre visível.
- Sem travessão nem meia-risca em nenhum texto. Separadores: `-`, `|` ou `·`.
- Sem gradiente entre cores, brilho, blob ou sombra colorida.
- Sem `scale` em cards no hover; a capa fica parada.
- Movimento com `--ease-out` e as três durações, respeitando "reduzir movimento".
- Tooltip espera `--dur-intent` (80ms) antes de aparecer, para não piscar quando o mouse só passa; some sem espera.
- Animações de momento (receitas da transitions.dev, nos tempos do site):
  - briefing: check que gira e se desenha na tela final; o texto do botão troca saindo para cima ("Próximo" / "Enviar pelo WhatsApp"); no erro, o campo treme de leve, a borda fica vermelha e o aviso some sozinho depois de 3s (`brief.css`, `brief.js`);
  - perguntas frequentes: a resposta desliza e clareia ao abrir e recolhe ao fechar, em `--dur-base` (`faq.js`; sem JavaScript o `<details>` funciona normal);
  - abertura das páginas de serviço: o texto sobe com um leve desfoque de 3px que clareia, nos tempos de sempre.
  - filtros do Email Design: um fundo claro só desliza até o filtro escolhido, em `--dur-base` (`email-design.js`; sem JavaScript, o botão escolhido pinta o próprio fundo);
  - aviso de cookies: entra subindo 16px com desfoque de 2px em 350ms e sai mais rápido, em 250ms (`cookies.js`);
  - redes sociais: um balão só desliza de um ícone para o outro, com a espera de `--dur-intent` (`social-tip.js`; no toque, com "reduzir movimento" ou sem JavaScript, cada ícone mantém o próprio balão);
  - imagens dos cases e galerias: enquanto carregam, o espaço pulsa de leve; ao chegar, a imagem clareia em 400ms; as que já estão no cache não animam (`img-load.js`);
  - case do Email Generator: o quadro da tela inicial (`data-generate`) é desenhado em pontos, como se a IA estivesse gerando, só no desktop (runtime em `assets/vendor/ui-generation/`, chamado pelo `case.js`). Usar só nesse case: é um momento, não um padrão.
