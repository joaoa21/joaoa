/* Aviso de cookies do Trackik (portfólio e blog, que dividem o endereço joaoa.com.br:
   a escolha feita em um vale no outro). O blog carrega este mesmo arquivo.

   - Sem escolha: mostra o aviso. O Trackik conta cada pessoa 1 vez por dia, sem guardar nada.
   - "Aceitar": trackik.consentir() guarda um código anônimo no navegador e a mesma pessoa
     passa a contar 1 vez no período, mesmo voltando em outros dias.
   - "Recusar": trackik.revogar() apaga o código.
   - "Preferências de cookies" no rodapé reabre o aviso (mudar de ideia tem que ser fácil).
   Guia: trackik/docs/contagem-precisa-nos-sites.md */
(() => {
  const KEY = 'joaoa-cookies';
  // Texto curto de propósito: no celular ele precisa ocupar menos área que a frase do hero,
  // senão o aviso (que entra por JavaScript) vira o LCP e derruba a nota de desempenho.
  const TEXTS = {
    pt: {
      label: 'Preferência de cookies',
      title: 'Sua privacidade',
      body: 'Conto as visitas sem guardar seu IP. Se aceitar, seu navegador guarda um código anônimo que me diz quando você volta.',
      accept: 'Aceitar',
      decline: 'Recusar',
      prefs: 'Preferências de cookies',
    },
    en: {
      label: 'Cookie preferences',
      title: 'Your privacy',
      body: 'I count visits without storing your IP. If you accept, your browser keeps an anonymous code that tells me when you return.',
      accept: 'Accept',
      decline: 'Decline',
      prefs: 'Cookie preferences',
    },
    es: {
      label: 'Preferencias de cookies',
      title: 'Tu privacidad',
      body: 'Cuento las visitas sin guardar tu IP. Si aceptas, tu navegador guarda un código anónimo que me dice cuándo vuelves.',
      accept: 'Aceptar',
      decline: 'Rechazar',
      prefs: 'Preferencias de cookies',
    },
  };
  const TEXT = TEXTS[document.documentElement.lang.slice(0, 2)] || TEXTS.pt;

  const read = () => {
    try {
      return localStorage.getItem(KEY);
    } catch {
      return null;
    }
  };

  // O Trackik é carregado por outro script (só em joaoa.com.br): se ainda não existir,
  // espera a página terminar de carregar. Em teste local ele não existe e nada acontece.
  function trackik(action) {
    const run = () => window.trackik?.[action]?.();
    if (window.trackik || document.readyState === 'complete') run();
    else window.addEventListener('load', run, { once: true });
  }

  // Eventos de contato no Trackik: "de onde vieram as pessoas que me chamaram?".
  // Qualquer link de WhatsApp do site (inclusive os que forem criados depois) avisa o
  // Trackik no clique. Só o nome do evento é enviado, nada da pessoa nem da mensagem.
  // Os botões "Começar meu projeto" também são links de WhatsApp, mas onde o briefing existe
  // eles abrem o formulário em vez do WhatsApp (o clique é cancelado): esses não contam aqui.
  // O briefing avisa por conta própria quando é concluído (brief.js).
  // Guia: trackik/docs/instalar-em-um-site.md, "Eventos personalizados".
  document.addEventListener(
    'click',
    (event) => {
      const link = event.target instanceof Element ? event.target.closest('a[href*="wa.me/"], a[href*="api.whatsapp.com"]') : null;
      if (link && !event.defaultPrevented) window.trackik?.evento?.('chamou_no_whatsapp');
    },
    // Sem "captura": roda depois dos outros cliques da página, para saber se foi cancelado.
    false,
  );

  const CSS = `
.cookie-banner{position:fixed;left:50%;bottom:1rem;z-index:2147483000;display:grid;grid-template-columns:1fr auto;align-items:center;gap:0 var(--space-6);width:min(var(--container),calc(100vw - 2 * var(--gutter)));padding:var(--space-3) var(--space-3) var(--space-3) var(--space-5);border:1px solid color-mix(in oklch, var(--paper) 14%, transparent);border-radius:var(--radius-lg);background:color-mix(in oklch, var(--ink) 97%, transparent);box-shadow:var(--shadow-lg);color:var(--paper);font-size:var(--fs-small);line-height:var(--lh-body);opacity:0;transform:translate(-50%,16px) scale(.97);filter:blur(2px);transition:opacity 250ms var(--ease-out), transform 250ms var(--ease-out), filter 250ms var(--ease-out)}
.cookie-banner.is-in{opacity:1;transform:translate(-50%,0);filter:blur(0);transition-duration:350ms}
.cookie-banner[hidden]{display:none}
.cookie-banner strong{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.cookie-banner p{margin:0;color:color-mix(in oklch, var(--paper) 82%, transparent)}
.cookie-banner p{grid-column:1}
.cookie-actions{display:flex;grid-column:2;grid-row:1;gap:var(--space-2)}
.cookie-actions button{width:7.5rem;min-height:44px;padding:0 var(--space-4);border:1px solid var(--paper);border-radius:var(--radius-sm);font:inherit;font-size:var(--fs-small);font-weight:var(--fw-semibold);letter-spacing:var(--ls-label);text-transform:uppercase;cursor:pointer;transition:background-color var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out), border-color var(--dur-fast) var(--ease-out)}
.cookie-accept{background:var(--paper);color:var(--ink)}
.cookie-decline{background:transparent;color:var(--paper);border-color:color-mix(in oklch, var(--paper) 30%, transparent)!important}
.cookie-actions button:focus-visible,.cookie-prefs:focus-visible{outline:2px solid var(--paper);outline-offset:3px}
.cookie-prefs-line{margin-top:var(--space-4)!important}
.cookie-prefs{padding:0;border:0;background:none;color:inherit;font:inherit;font-size:var(--fs-small);text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:1px;text-decoration-color:color-mix(in oklch, currentColor 50%, transparent);opacity:.7;cursor:pointer;transition:opacity var(--dur-fast) var(--ease-out), text-decoration-color var(--dur-fast) var(--ease-out)}
@media (max-width: 767px){.cookie-banner{left:.75rem;right:.75rem;bottom:.75rem;width:auto;display:block;transform:translateY(16px) scale(.97)}.cookie-banner.is-in{transform:none}.cookie-banner{padding:var(--space-3) var(--space-4) var(--space-4);line-height:1.4}.cookie-actions{margin-top:var(--space-3)}.cookie-actions button{flex:1;width:auto}}
@media (prefers-reduced-motion: reduce){.cookie-banner{transition:none}}
@media (hover:hover) and (pointer:fine){.cookie-accept:hover{background:transparent;color:var(--paper)}.cookie-decline:hover{border-color:var(--paper)!important}.cookie-prefs:hover{opacity:1;text-decoration-color:currentColor}}
`;

  let banner = null;

  function build() {
    const style = document.createElement('style');
    style.textContent = CSS;
    document.head.append(style);

    banner = document.createElement('div');
    banner.className = 'cookie-banner';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', TEXT.label);
    banner.hidden = true;
    banner.innerHTML = `<strong>${TEXT.title}</strong><p>${TEXT.body}</p><div class="cookie-actions"><button type="button" class="cookie-accept">${TEXT.accept}</button><button type="button" class="cookie-decline">${TEXT.decline}</button></div>`;
    banner.querySelector('.cookie-accept').addEventListener('click', () => choose('aceito'));
    banner.querySelector('.cookie-decline').addEventListener('click', () => choose('recusado'));
    document.body.append(banner);
  }

  function show() {
    if (!banner) build();
    clearTimeout(banner._hide);
    banner.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => banner.classList.add('is-in')));
  }

  // sai mais rápido do que entra (receita "toast" da transitions.dev): 250ms, depois some de vez
  function hide() {
    if (!banner) return;
    banner.classList.remove('is-in');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    clearTimeout(banner._hide);
    banner._hide = setTimeout(() => { if (!banner.classList.contains('is-in')) banner.hidden = true; }, reduce ? 0 : 260);
  }

  function choose(value) {
    try {
      localStorage.setItem(KEY, value);
    } catch {}
    hide();
    trackik(value === 'aceito' ? 'consentir' : 'revogar');
  }

  // "Preferências de cookies" no rodapé (portfólio, currículo e blog)
  function addFooterLink() {
    const footer = document.querySelector('footer .footer-info, footer.cv-footer, footer.site-footer > div');
    if (!footer || footer.querySelector('.cookie-prefs')) return;
    if (!banner) build();
    const line = document.createElement('p');
    line.className = 'cookie-prefs-line';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'cookie-prefs';
    button.textContent = TEXT.prefs;
    button.addEventListener('click', () => {
      show();
      banner.querySelector('.cookie-accept').focus({ preventScroll: true });
    });
    line.append(button);
    footer.append(line);
  }

  function start() {
    const choice = read();
    if (choice === 'aceito') trackik('consentir');
    addFooterLink();
    if (!choice) show();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
