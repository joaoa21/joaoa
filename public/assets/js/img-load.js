/* Imagens dos cases e galerias: enquanto carregam, o espaço pulsa de leve;
   quando chegam, aparecem clareando (receita "skeleton loader and reveal" da transitions.dev).
   Imagens que já estão prontas (cache) não animam. Sem JavaScript, nada muda. */
(() => {
  const SELECTOR = '.bc-board img, .gallery-item img, .ed-thumb img';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function watch(img) {
    if (img.dataset.imgLoad || img.complete || img.closest('[data-generate]')) return;
    img.dataset.imgLoad = '1';
    const box = img.parentElement;
    box.classList.add('img-skel');
    img.classList.add('img-wait');
    const done = () => {
      box.classList.remove('img-skel');
      if (reduce) { img.classList.remove('img-wait'); return; }
      requestAnimationFrame(() => img.classList.remove('img-wait'));
    };
    img.addEventListener('load', done, { once: true });
    img.addEventListener('error', done, { once: true });
  }

  const run = () => document.querySelectorAll(SELECTOR).forEach(watch);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run, { once: true });
  else run();
})();
