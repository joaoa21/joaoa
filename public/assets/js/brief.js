/* "Começar meu projeto": modal em três etapas que monta a mensagem e abre o WhatsApp.
   Os botões .brief-open são links para o WhatsApp; com JavaScript, abrem o modal.
   Os textos vêm do próprio HTML (já traduzidos nas versões em inglês e espanhol). */
(() => {
  const dialog = document.getElementById('brief');
  if (!dialog || typeof dialog.showModal !== 'function') return;

  const PHONE = '5581988780144';
  const form = dialog.querySelector('form');
  const steps = [...dialog.querySelectorAll('.brief-step')];
  const labels = [...dialog.querySelectorAll('.brief-steps li')];
  const bar = dialog.querySelector('.brief-progress span');
  const error = dialog.querySelector('.brief-error');
  const back = dialog.querySelector('.brief-back');
  const next = dialog.querySelector('.brief-next');
  const nextLabel = next.querySelector('span');
  const done = dialog.querySelector('.brief-done');
  const doneLink = dialog.querySelector('.brief-done a');
  const foot = dialog.querySelector('.brief-foot');
  const TEXTS = {
    pt: { next: 'Próximo', send: 'Enviar pelo WhatsApp', pick: 'Escolha uma opção para continuar.', name: 'Diga o seu nome para continuar.', hello: (who) => `Oi, João! Sou ${who} e quero começar um projeto.`, service: 'Serviço', goal: 'Objetivo', time: 'Prazo', details: 'Detalhes' },
    en: { next: 'Next', send: 'Send on WhatsApp', pick: 'Choose an option to continue.', name: 'Tell me your name to continue.', hello: (who) => `Hi, João! I'm ${who} and I'd like to start a project.`, service: 'Service', goal: 'Main goal', time: 'Timeline', details: 'Details' },
    es: { next: 'Siguiente', send: 'Enviar por WhatsApp', pick: 'Elige una opción para continuar.', name: 'Dime tu nombre para continuar.', hello: (who) => `¡Hola, João! Soy ${who} y quiero empezar un proyecto.`, service: 'Servicio', goal: 'Objetivo', time: 'Plazo', details: 'Detalles' },
  };
  const T = TEXTS[document.documentElement.lang.slice(0, 2)] || TEXTS.pt;
  let current = 0;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Animações (receitas da transitions.dev: success check, text states swap e error state shake).
  // check da tela final, criado aqui para não repetir a marcação em cada página
  done.insertAdjacentHTML('afterbegin', '<span class="brief-check" aria-hidden="true"><span class="t-success-check" data-state="out"><svg viewBox="0 0 24 24" fill="none"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span></span>');
  const check = done.querySelector('.t-success-check');
  nextLabel.classList.add('t-text-swap');

  const ms = (el, name, fallback) => {
    const value = parseFloat(getComputedStyle(el).getPropertyValue(name));
    return Number.isFinite(value) ? value : fallback;
  };

  // troca o texto do botão: o antigo sai para cima e o novo entra por baixo
  function swapText(text) {
    if (nextLabel.textContent === text) return;
    clearTimeout(nextLabel._swap);
    if (reduced.matches || !dialog.open) { nextLabel.textContent = text; return; }
    nextLabel.classList.add('is-exit');
    nextLabel._swap = setTimeout(() => {
      nextLabel.textContent = text;
      nextLabel.classList.remove('is-exit');
      nextLabel.classList.add('is-enter-start');
      void nextLabel.offsetHeight; // reflow para a entrada animar
      nextLabel.classList.remove('is-enter-start');
    }, ms(nextLabel, '--text-swap-dur', 180));
  }

  // aviso de erro: o campo treme, a mensagem aparece e some sozinha
  let errorTarget = null;
  function clearError() {
    clearTimeout(error._revert);
    errorTarget?.classList.remove('is-error', 'is-shaking');
    errorTarget = null;
    error.classList.remove('is-shown');
  }
  function showError(text, target) {
    clearError();
    error.textContent = text;
    error.classList.add('is-shown');
    errorTarget = target;
    if (!target) return;
    target.classList.add('is-error');
    target.classList.remove('is-shaking');
    void target.offsetWidth; // reflow para o tremor recomeçar
    target.classList.add('is-shaking');
    const shake = ms(target, '--shake-dur-a', 80) * 2 + ms(target, '--shake-dur-b', 60) * 2;
    setTimeout(() => target.classList.remove('is-shaking'), shake + 20);
    error._revert = setTimeout(clearError, shake + ms(target, '--revert-hold', 3000));
  }

  function show(index) {
    current = index;
    steps.forEach((step, i) => { step.hidden = i !== index; });
    labels.forEach((label, i) => {
      label.classList.toggle('is-current', i === index);
      label.classList.toggle('is-done', i < index);
    });
    bar.style.width = `${((index + 1) / steps.length) * 100}%`;
    back.hidden = index === 0;
    swapText(index === steps.length - 1 ? T.send : T.next);
    clearError();
  }

  function reset() {
    form.reset();
    done.hidden = true;
    done.classList.remove('is-in');
    check.setAttribute('data-state', 'out');
    foot.hidden = false;
    dialog.querySelector('.brief-progress').hidden = false;
    dialog.querySelector('.brief-steps').hidden = false;
    show(0);
  }

  function checked(name) {
    const input = form.querySelector(`input[name="${name}"]:checked`);
    return input ? input.closest('label').textContent.trim() : '';
  }

  function valid() {
    if (current === 0 && !checked('servico')) { showError(T.pick, steps[0].querySelector('.brief-options')); return false; }
    if (current === steps.length - 1 && !form.elements.nome.value.trim()) {
      showError(T.name, form.elements.nome);
      form.elements.nome.focus();
      return false;
    }
    return true;
  }

  function message() {
    const v = (name) => form.elements[name]?.value.trim() || '';
    const who = `${v('nome')}${v('empresa') ? ` (${v('empresa')})` : ''}`;
    const lines = [T.hello(who), '', `• ${T.service}: ${checked('servico')}`];
    if (v('objetivo')) lines.push(`• ${T.goal}: ${v('objetivo')}`);
    if (checked('prazo')) lines.push(`• ${T.time}: ${checked('prazo')}`);
    if (v('detalhes')) lines.push(`• ${T.details}: ${v('detalhes')}`);
    return lines.join('\n');
  }

  function send() {
    const url = `https://wa.me/${PHONE}?text=${encodeURIComponent(message())}`;
    window.open(url, '_blank', 'noopener');
    // Trackik: o briefing foi concluído e o WhatsApp abriu com a mensagem pronta.
    window.trackik?.evento?.('enviou_briefing');
    doneLink.href = url;
    clearError();
    steps.forEach((step) => { step.hidden = true; });
    foot.hidden = true;
    dialog.querySelector('.brief-progress').hidden = true;
    dialog.querySelector('.brief-steps').hidden = true;
    done.hidden = false;
    check.setAttribute('data-state', 'out');
    void check.offsetWidth; // reflow para o check animar de novo
    check.setAttribute('data-state', 'in');
    done.classList.add('is-in');
    done.querySelector('h3').focus();
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!valid()) return;
    if (current < steps.length - 1) show(current + 1);
    else send();
  });

  back.addEventListener('click', () => show(Math.max(0, current - 1)));
  form.addEventListener('change', clearError);
  form.elements.nome?.addEventListener('input', () => { if (errorTarget === form.elements.nome) clearError(); });
  dialog.querySelector('.brief-close').addEventListener('click', () => dialog.close());
  // clique fora do cartão fecha
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });

  document.querySelectorAll('.brief-open').forEach((button) => {
    button.addEventListener('click', (event) => {
      event.preventDefault();
      reset();
      // o serviço pode vir pré-selecionado (data-servico com o valor da opção)
      const preset = button.dataset.servico && form.querySelector(`input[name="servico"][value="${button.dataset.servico}"]`);
      if (preset) preset.checked = true;
      dialog.showModal();
    });
  });
})();
