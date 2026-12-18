/* Redes sociais: um balão só, que desliza de um ícone para o outro
   (receita "tooltip" da transitions.dev). Só com mouse; sem JavaScript,
   no toque ou com "reduzir movimento", cada ícone mantém o próprio balão. */
(() => {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const groups = document.querySelectorAll('.contact-networks, .socials');
  if (!groups.length) return;

  const style = document.createElement('style');
  style.textContent = `
.has-shared-tip{position:relative}
.has-shared-tip .contact-social-tooltip,.has-shared-tip .social-tooltip{display:none!important}
.social-tip{position:absolute;top:0;left:0;z-index:5;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;width:0;overflow:hidden;padding:var(--space-2) var(--space-3);border-radius:var(--radius-sm);background:var(--fg);color:var(--bg);font-family:var(--font-sans);font-size:var(--fs-label);font-weight:var(--fw-semibold);line-height:1;white-space:nowrap;pointer-events:none;opacity:0;translate:var(--tt-x,0px) var(--tt-y,0px);scale:.98;transform-origin:50% 0;transition:opacity 50ms ease-out,scale 50ms ease-out,translate 160ms var(--ease-out),width 160ms var(--ease-out)}
.social-tip[data-show="true"]{opacity:1;scale:1;transition:opacity 150ms ease-out var(--dur-intent,80ms),scale 150ms ease-out var(--dur-intent,80ms),translate 160ms var(--ease-out),width 160ms var(--ease-out)}`;
  document.head.append(style);

  groups.forEach((group) => {
    const items = [...group.querySelectorAll('.contact-social-item, .social-item')];
    if (!items.length) return;
    const tip = document.createElement('span');
    tip.className = 'social-tip';
    tip.setAttribute('aria-hidden', 'true');
    tip.dataset.show = 'false';
    const text = document.createElement('span');
    tip.append(text);
    group.append(tip);
    group.classList.add('has-shared-tip');

    const hide = () => { tip.dataset.show = 'false'; };
    const place = (item) => {
      const link = item.querySelector('a');
      if (!link) return;
      const showing = tip.dataset.show === 'true';
      text.textContent = link.getAttribute('aria-label') || '';
      const cs = getComputedStyle(tip);
      const width = Math.ceil(text.scrollWidth + parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight));
      const g = group.getBoundingClientRect();
      const r = link.getBoundingClientRect();
      const x = r.left - g.left + r.width / 2 - width / 2;
      const y = r.bottom - g.top + 11; // mesmo espaço do balão original (0.7rem abaixo do ícone)
      if (!showing) tip.style.transition = 'none';
      tip.style.width = `${width}px`;
      tip.style.setProperty('--tt-x', `${x}px`);
      tip.style.setProperty('--tt-y', `${y}px`);
      if (!showing) { void tip.offsetWidth; tip.style.transition = ''; }
      tip.dataset.show = 'true';
    };

    items.forEach((item) => {
      item.addEventListener('pointerenter', () => place(item));
      const link = item.querySelector('a');
      link?.addEventListener('focus', () => { if (link.matches(':focus-visible')) place(item); });
      link?.addEventListener('blur', hide);
    });
    group.addEventListener('pointerleave', hide);
  });
})();
