// Home: troca das cenas do hero e vídeos dos projetos (só tocam à vista; a pausa vale para todos).
(() => {
  const hero = document.querySelector('.vt-hero');
  if (!hero) return;
  const parado0 = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const emPe = matchMedia('(max-width: 767px), (max-aspect-ratio: 1/1)');
  const cenas = [...hero.querySelectorAll('.vt-cena')];
  const botoes = [...hero.querySelectorAll('.vt-nomes button')];
  const pausa = hero.querySelector('.vt-pausa');
  const DURA = 7000;
  let atual = 0, passou = 0, antes = 0, parado = parado0, visivel = true, saida;

  const tocar = (v) => {
    if (!v || parado) return;
    v.addEventListener('playing', () => v.classList.add('tocou'), { once: true });
    v.play().catch(() => {});
  };
  const preparar = (i) => {
    const v = cenas[i].querySelector('video');
    cenas[i].hidden = false;
    if (v && !v.src && !parado) { v.src = emPe.matches ? v.dataset.emPe : v.dataset.deitada; v.preload = 'auto'; }
    return v;
  };
  const ir = (i) => {
    if (i === atual) return;
    const velha = cenas[atual];
    clearTimeout(saida);
    cenas.forEach((c) => c.classList.remove('sai'));
    velha.classList.replace('ativa', 'sai');
    const v = preparar(i);
    if (v && v.currentTime) v.currentTime = 0;
    void cenas[i].offsetWidth;
    cenas[i].classList.add('ativa');
    atual = i; passou = 0;
    botoes.forEach((b, j) => { b.setAttribute('aria-pressed', String(j === i)); b.firstElementChild.style.setProperty('--p', 0); });
    tocar(v);
    saida = setTimeout(() => { velha.classList.remove('sai'); velha.querySelector('video')?.pause(); }, 960);
    preparar((i + 1) % cenas.length);
  };
  const quadro = (t) => {
    const passo = Math.min(t - antes, 100); antes = t;
    if (parado || !visivel) return;
    passou += passo;
    botoes[atual].firstElementChild.style.setProperty('--p', Math.min(1, passou / DURA).toFixed(3));
    if (passou >= DURA) ir((atual + 1) % cenas.length);
    requestAnimationFrame(quadro);
  };
  const rodar = () => { antes = performance.now(); requestAnimationFrame(quadro); tocar(cenas[atual].querySelector('video')); };

  botoes.forEach((b, i) => b.addEventListener('click', () => ir(i)));
  emPe.addEventListener('change', () => {
    cenas.forEach((c) => { const v = c.querySelector('video'); if (v) { v.removeAttribute('src'); v.classList.remove('tocou'); v.load(); } });
    if (!parado) tocar(preparar(atual));
  });

  const aVista = new Set();
  const olho = new IntersectionObserver((itens) => itens.forEach(({ target, isIntersecting }) => {
    if (isIntersecting) { aVista.add(target); tocar(target); } else { aVista.delete(target); target.pause(); }
  }), { threshold: 0.3 });
  document.querySelectorAll('.vt-tela video').forEach((v) => olho.observe(v));

  const marcar = () => {
    pausa.setAttribute('aria-pressed', String(parado));
    pausa.setAttribute('aria-label', parado ? pausa.dataset.continuar : pausa.dataset.pausar);
  };
  pausa.addEventListener('click', () => {
    parado = !parado; marcar();
    if (parado) { cenas[atual].querySelector('video')?.pause(); aVista.forEach((v) => v.pause()); }
    else { preparar(atual); rodar(); aVista.forEach(tocar); }
  });
  marcar();

  new IntersectionObserver(([e]) => {
    if (e.isIntersecting === visivel) return;
    visivel = e.isIntersecting;
    if (visivel && !parado) rodar(); else cenas[atual].querySelector('video')?.pause();
  }, { threshold: 0.12 }).observe(hero);

  // os dados fixos nos cantos somem enquanto há imagem na tela, para não ficar texto sobre o trabalho
  const comImagem = new Set();
  const cantos = new IntersectionObserver((itens) => {
    itens.forEach((e) => (e.isIntersecting ? comImagem.add(e.target) : comImagem.delete(e.target)));
    document.documentElement.classList.toggle('vt-topo', comImagem.size > 0);
  });
  document.querySelectorAll('.vt-hero, .vt-grade').forEach((el) => cantos.observe(el));

  // o vídeo só baixa depois da página pronta: a primeira pintura é a imagem
  const comecar = () => { if (parado) return; preparar(0); rodar(); setTimeout(() => preparar(1), 2500); };
  if (document.readyState === 'complete') comecar(); else addEventListener('load', comecar, { once: true });
})();
