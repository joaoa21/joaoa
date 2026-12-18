// Cases com vídeo: cada par (computador + celular) toca junto quando aparece na tela.
// O vídeo do computador conduz; o do celular acompanha o tempo dele.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const groups = [...document.querySelectorAll('[data-cv]')];
  if (!groups.length) return;

  if (reduce) {
    // Sem reprodução automática: os vídeos ficam no primeiro quadro, com controles
    groups.forEach((g) => g.querySelectorAll('video').forEach((v) => { v.controls = true; v.loop = false; }));
    return;
  }

  const pair = (g) => {
    const [lead, follow] = g.querySelectorAll('video');
    const load = () => [lead, follow].forEach((v) => { if (v && v.preload === 'none') v.preload = 'auto'; });
    let raf = 0;
    const sync = () => {
      if (follow && !lead.paused) {
        if (follow.paused) follow.play().catch(() => {});
        if (Math.abs(follow.currentTime - lead.currentTime) > 0.04) follow.currentTime = lead.currentTime;
      }
      raf = requestAnimationFrame(sync);
    };
    return {
      play() { load(); lead.play().catch(() => {}); cancelAnimationFrame(raf); raf = requestAnimationFrame(sync); },
      pause() { cancelAnimationFrame(raf); lead.pause(); follow?.pause(); },
    };
  };

  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    const p = e.target.__cv;
    if (e.isIntersecting) p.play(); else p.pause();
  }), { threshold: 0.35 });

  groups.forEach((g) => { g.__cv = pair(g); io.observe(g); });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) groups.forEach((g) => g.__cv.pause());
  });
})();
