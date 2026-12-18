/* Perguntas frequentes: a resposta desliza e clareia ao abrir, e recolhe ao fechar.
   Receita "accordion expand" da transitions.dev, adaptada para <details>:
   sem JavaScript (ou com "reduzir movimento"), o <details> abre e fecha normalmente. */
(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const DUR = 300; // --dur-base
  const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)'; // --ease-out

  document.querySelectorAll('.svc-faq-list details, details.ig-faq-item').forEach((item) => {
    const summary = item.querySelector('summary');
    const body = summary?.nextElementSibling;
    if (!body || typeof body.animate !== 'function') return;
    let anim = null;

    summary.addEventListener('click', (event) => {
      if (reduced.matches) return;
      event.preventDefault();
      const closing = item.open && !item.classList.contains('is-closing');
      const start = item.open ? body.getBoundingClientRect().height : 0;
      const startPad = item.open ? getComputedStyle(body).paddingBottom : '0px';
      anim?.cancel();

      if (closing) {
        item.classList.add('is-closing');
        anim = body.animate(
          [{ height: `${start}px`, paddingBottom: startPad, opacity: 1, filter: 'blur(0)' }, { height: '0px', paddingBottom: '0px', opacity: 0, filter: 'blur(2px)' }],
          { duration: DUR, easing: EASE }
        );
        anim.onfinish = () => { item.open = false; item.classList.remove('is-closing'); anim = null; };
      } else {
        item.classList.remove('is-closing');
        item.open = true;
        const end = body.getBoundingClientRect().height;
        const endPad = getComputedStyle(body).paddingBottom;
        anim = body.animate(
          [{ height: `${start}px`, paddingBottom: startPad, opacity: start ? 1 : 0, filter: 'blur(2px)' }, { height: `${end}px`, paddingBottom: endPad, opacity: 1, filter: 'blur(0)' }],
          { duration: DUR, easing: EASE }
        );
        anim.onfinish = () => { anim = null; };
      }
    });
  });
})();
