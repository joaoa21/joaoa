// Faixa de projetos: para no botão de pausa e quando sai da tela.
(() => {
  const fita = document.querySelector('[data-fita]');
  if (!fita) return;
  const botao = fita.querySelector('.vt-pausa');
  let parada = false, fora = false;
  const aplica = () => fita.classList.toggle('parada', parada || fora);
  botao.addEventListener('click', () => {
    parada = !parada;
    botao.setAttribute('aria-pressed', String(parada));
    botao.setAttribute('aria-label', parada ? botao.dataset.continuar : botao.dataset.pausar);
    aplica();
  });
  new IntersectionObserver(([e]) => {
    fora = !e.isIntersecting; aplica();
    document.documentElement.classList.toggle('vt-topo', e.isIntersecting);
  }).observe(fita);
})();
