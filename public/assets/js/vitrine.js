// Páginas de projeto: os rótulos fixos dos cantos somem enquanto há imagem grande na tela, para não cruzar com ela.
(function () {
  var alvos = document.querySelectorAll('.cx-abre, .cx-corpo, .hv-mural, .hv-sites, .hv-paineis');
  if (!alvos.length || !('IntersectionObserver' in window)) return;
  var visiveis = new Set();
  var obs = new IntersectionObserver(function (es) {
    es.forEach(function (e) { visiveis[e.isIntersecting ? 'add' : 'delete'](e.target); });
    document.documentElement.classList.toggle('vt-topo', visiveis.size > 0);
  });
  alvos.forEach(function (a) { obs.observe(a); });
})();
