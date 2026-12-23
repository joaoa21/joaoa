/* Social Media: trilhos que passam sozinhos (stories e peças da OAB/PE), com setas e pausa. */
(function () {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const STEP = 3200;          // tempo de cada peça no card (ms)

  /* ---------- Trilho deslizando sozinho, com setas e pausa ---------- */
  // duplica os cards para o loop não ter emenda; a cópia fica escondida dos leitores de tela
  const RAIL_SPEED = 40;  // px por segundo
  const ARROW_MS = 650;   // duração do deslize das setas
  const trilho = (rail, nome) => {
    if (!rail) return;
    [...rail.children].forEach((li) => { const c = li.cloneNode(true); c.setAttribute('aria-hidden', 'true'); c.inert = true; rail.appendChild(c); });
    const win = rail.parentElement;
    let x = 0, half = rail.scrollWidth / 2, hover = false, parado = false, onScreen = true, tween = null, last = performance.now();
    const mod = (v) => ((v % half) + half) % half;
    const stepW = () => { const it = rail.firstElementChild; return it.getBoundingClientRect().width + parseFloat(getComputedStyle(it).marginRight); };
    const go = (dir) => { const from = tween ? tween.to : x; tween = { from: x, to: from + dir * stepW(), t0: performance.now() }; };
    document.querySelector(`[data-${nome}-prev]`)?.addEventListener('click', () => go(-1));
    document.querySelector(`[data-${nome}-next]`)?.addEventListener('click', () => go(1));
    const pausa = document.querySelector(`[data-${nome}-pausa]`);
    pausa?.addEventListener('click', () => {
      parado = !parado;
      pausa.setAttribute('aria-pressed', String(parado));
    });
    if (reduce) pausa?.remove();
    // foco do teclado numa peça: o trilho para e a peça entra na tela
    rail.addEventListener('focusin', (e) => {
      hover = true;
      win.scrollLeft = 0;
      const li = e.target.closest('li');
      if (li && e.target.matches(':focus-visible')) tween = { from: x, to: li.offsetLeft - rail.offsetLeft - 24, t0: performance.now() };
    });
    rail.addEventListener('focusout', () => { hover = false; });
    win.addEventListener('mouseenter', () => { hover = true; });   // mouse em cima: para
    win.addEventListener('mouseleave', () => { hover = false; });
    new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; }).observe(win);
    window.addEventListener('resize', () => { half = rail.scrollWidth / 2; });
    const frame = (now) => {
      const dt = Math.min(64, now - last); last = now;
      if (tween) {
        const p = reduce ? 1 : Math.min(1, (now - tween.t0) / ARROW_MS);
        x = tween.from + (tween.to - tween.from) * (1 - Math.pow(1 - p, 3));
        if (p >= 1) tween = null;
      } else if (!hover && !parado && onScreen && !reduce && !document.hidden) {
        x += RAIL_SPEED * dt / 1000;
      }
      rail.style.transform = `translate3d(${-mod(x)}px,0,0)`;
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  };
  trilho(document.querySelector('.sm-rail'), 'sm');
  document.querySelectorAll('[data-trilho]').forEach((el) => trilho(el, el.dataset.trilho));

  /* ---------- Cards que passam sozinhos ---------- */
  const cards = [...document.querySelectorAll('.sm-story-card')];
  const anim = (bar, ms) => {
    bar.style.transition = 'none'; bar.style.width = '0';
    void bar.offsetWidth;
    bar.style.transition = `width ${ms}ms linear`; bar.style.width = '100%';
  };
  cards.forEach((card, k) => {
    const list = JSON.parse(card.dataset.stories || '[]');
    const img = card.querySelector('img');
    const bars = [...card.querySelectorAll('.sm-story-bars i')];
    let i = 0, timer = null, visible = false;
    const show = (n) => {
      i = n % list.length;
      bars.forEach((b, j) => { b.classList.toggle('is-done', j < i); const f = b.querySelector('b'); if (j !== i) { f.style.transition = 'none'; f.style.width = j < i ? '100%' : '0'; } });
      if (img.getAttribute('src') !== list[i]) {
        const pre = new Image(); pre.src = list[i];
        pre.decode().catch(() => {}).then(() => { img.src = list[i]; });
      }
      if (!reduce) anim(bars[i].querySelector('b'), STEP);
    };
    const tick = () => { show(i + 1); timer = setTimeout(tick, STEP); };
    const start = () => { if (timer || reduce || list.length < 2) return; show(i); timer = setTimeout(tick, STEP); };
    const stop = () => { clearTimeout(timer); timer = null; };
    // começa em momentos diferentes para os cards não trocarem juntos
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      visible = e.isIntersecting;
      if (visible) setTimeout(() => visible && start(), (k % 4) * 700); else stop();
    }), { threshold: 0.3 });
    io.observe(card);
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : visible && start()));
  });

})();
