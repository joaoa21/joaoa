const CHAVE = "plano-leitura-2027";
const HOJE = indice(new Date()); // < 0 antes de começar, > 364 depois de terminar
const FOCO = Math.min(Math.max(HOJE, 0), N - 1);

/* Progresso */
const validas = a => a.filter(n => Number.isInteger(n) && n >= 0 && n < N);
let lidas = new Set();
(() => {
  let salvo = null;
  try { salvo = JSON.parse(localStorage.getItem(CHAVE)); } catch (e) {}
  if (Array.isArray(salvo)) lidas = new Set(validas(salvo));
})();
const ordenadas = () => [...lidas].sort((a, b) => a - b);
const salvar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(ordenadas())); } catch (e) {} };
const marcar = (i, sim = !lidas.has(i)) => { sim ? lidas.add(i) : lidas.delete(i); salvar(); };
const feitasEntre = (a, b) => { let n = 0; for (let i = a; i <= b; i++) if (lidas.has(i)) n++; return n; };
const pendentes = () => { const p = []; for (let i = 0; i < Math.min(HOJE, N); i++) if (!lidas.has(i)) p.push(i); return p; };
const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
function situacao() {
  if (lidas.size === N) return "Bíblia inteira lida. Glória a Deus!";
  if (HOJE < 0) return "O plano começa em 1º de janeiro.";
  const p = pendentes().length;
  if (HOJE >= N) return `O ano terminou. ${plural(p, "leitura ficou", "leituras ficaram")} para trás.`;
  return p ? plural(p, "leitura pendente", "leituras pendentes") : "Você está em dia.";
}

const CHECK = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const SETA = d => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${{ e: "M15 5l-7 7 7 7", d: "M9 5l7 7-7 7", b: "M5 9l7 7 7-7" }[d]}"/></svg>`;
const barra = () => `<div class="barra" role="progressbar" aria-label="Leituras feitas" aria-valuemin="0" aria-valuemax="365" aria-valuenow="${lidas.size}"><i style="transform:scaleX(${lidas.size / N})"></i></div>`;
const DICA = '<p class="dica"><strong>Pra não desistir:</strong> 15 minutos de leitura, 5 para anotar um versículo e 5 de oração.</p>';
const rodape = () => `<footer class="rodape">
  ${DICA}
  <p>Seu progresso fica salvo só neste navegador, então abra sempre pelo mesmo. Para trocar de celular, exporte aqui e importe lá.</p>
  <div class="rodape-acoes">
    <button type="button" data-acao="exportar">Exportar</button>
    <button type="button" data-acao="importar">Importar</button>
    <button type="button" data-acao="zerar" aria-label="Zerar marcações">Zerar</button>
  </div></footer>`;

/* Ações comuns. Cada layout acrescenta as suas. Devolver false = não redesenhar. */
const calmo = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
let avisoT;
function aviso(t) {
  const el = document.getElementById("aviso");
  el.textContent = t; el.classList.add("on");
  clearTimeout(avisoT); avisoT = setTimeout(() => el.classList.remove("on"), 2400);
}
const ACOES = {
  alternar: b => marcar(+b.dataset.i),
  exportar: () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify({ plano: "plano-leitura-2027", lidas: ordenadas() })], { type: "application/json" }));
    a.download = "meu-progresso-leitura-2027.json"; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    aviso("Progresso exportado."); return false;
  },
  importar: () => { document.getElementById("arquivo").click(); return false; },
  zerar: () => {
    if (!confirm("Apagar todas as marcações deste aparelho?")) return false;
    lidas.clear(); salvar(); aviso("Marcações zeradas.");
  }
};

/* TRILHA + MÊS: semana que abre para o mês, trilha dos dias e trilha do ano */
const ui = { aba: "leitura", aberto: false, i: FOCO, etapas: new Set([etapaDe(FOCO)]) };
const LARGO = matchMedia("(min-width:760px)"); // duas colunas: o mês fica sempre aberto
const mesAberto = () => ui.aberto || LARGO.matches;
const palco = document.getElementById("stage");
const semanaDe = i => i - data(i).getDay();
const mesDe = i => { const m = data(i).getMonth(); return [indice(new Date(ANO, m, 1)), indice(new Date(ANO, m + 1, 0))]; };
const dentro = i => i >= 0 && i < N;
const porExtenso = i => `${data(i).getDate() === 1 ? "1º" : data(i).getDate()} de ${MESES[data(i).getMonth()].toLowerCase()}`;
const ICONES = {
  leitura: '<path d="M12 6.5C10 5 7 4.6 3.5 5v13c3.500-.4 6.500 0 8.500 1.500 2-1.500 5-1.900 8.500-1.500V5C17 4.600 14 5 12 6.500zM12 6.500v13"/>',
  trilha: '<circle cx="6" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><path d="M6 7v10M12 5h8M12 12h8M12 19h8"/>',
  progresso: '<path d="M5 20v-7M12 20V4M19 20v-11"/>'
};
const BAIXAR = '<em class="baixar"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10.500l5 5 5-5M5 20h14"/></svg>Baixar</em>';
const icone = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICONES[n]}</svg>`;

function diaBotao(i) {
  const ok = lidas.has(i);
  const cls = [ok ? "ok" : i < HOJE ? "perdeu" : "", i === HOJE ? "hoje" : "", i === ui.i ? "sel" : ""].join(" ");
  return `<button type="button" class="dia ${cls}" aria-pressed="${i === ui.i}" aria-label="${porExtenso(i)}, ${LEITURAS[i]}${ok ? ", lida" : ""}" data-acao="dia" data-i="${i}" data-foco="c${i}"><b>${data(i).getDate()}</b></button>`;
}

function calendario() {
  const cab = DIAS.map(d => `<span>${d.slice(0, 3)}</span>`).join("");
  let linhas = "";
  if (!mesAberto()) {
    const s = semanaDe(ui.i);
    linhas = `<div class="linha">${Array.from({ length: 7 }, (_, c) => dentro(s + c) ? diaBotao(s + c) : "<span></span>").join("")}</div>`;
  } else {
    const [a, b] = mesDe(ui.i);
    for (let s = semanaDe(a); s <= b; s += 7) {
      let faixas = "", dias = "";
      for (let c = 0; c < 7; c++) {
        const i = s + c;
        if (i < a || i > b) { dias += "<span></span>"; continue; }
        const g = GRUPOS[grupoDe(i)];
        if (c === 0 || i === a || i === g.ini) {
          const fim = Math.min(g.fim, b, s + 6), n = fim - i + 1;
          const nome = n === 1 ? CURTOS[g.livro] || g.livro : n === 2 && g.livro.length > 13 ? CURTOS[g.livro] : g.livro;
          faixas += `<span class="faixa" style="background:${tom(i)};grid-column:${c + 1}/span ${n}">${nome}</span>`;
        }
        dias += diaBotao(i);
      }
      linhas += `<div class="faixas">${faixas}</div><div class="linha">${dias}</div>`;
    }
  }
  const seta = (d, dir) => `<button type="button" data-acao="periodo" data-d="${d}" data-foco="p${d < 0 ? "-" : "+"}" aria-label="${mesAberto() ? (d < 0 ? "Mês anterior" : "Próximo mês") : (d < 0 ? "Semana anterior" : "Próxima semana")}">${SETA(dir)}</button>`;
  const [a, b] = mesDe(ui.i);
  const titulo = LARGO.matches ? `<div class="cal-titulo"><h2>${MESES[data(ui.i).getMonth()]}<small>${feitasEntre(a, b)} de ${b - a + 1} leituras feitas</small></h2>${seta(-1, "e")}${seta(1, "d")}</div>` : "";
  return `<section class="cal" aria-label="Calendário">${titulo}<div class="cal-cab" aria-hidden="true">${cab}</div>${linhas}
    ${LARGO.matches ? "" : `<div class="cal-pe">${seta(-1, "e")}
      <button type="button" class="abre" data-acao="abrir" data-foco="abrir" aria-expanded="${ui.aberto}">${ui.aberto ? "Ver só a semana" : "Ver o mês"}${SETA("b")}</button>
      ${seta(1, "d")}</div>`}</section>`;
}

function cartao(i) {
  const ok = lidas.has(i), sel = i === ui.i;
  const quando = i === HOJE ? "Hoje" : i === HOJE - 1 ? "Ontem" : i === HOJE + 1 ? "Amanhã" : DIAS[data(i).getDay()];
  return `<li class="cartao${ok ? " ok" : ""}${sel ? " sel" : ""}"><div class="cartao-linha">
      <button type="button" class="cartao-info" data-acao="dia" data-i="${i}" data-foco="k${i}"><span class="num" style="background:${tom(i)}">${data(i).getDate()}</span>
        <span><b>${LEITURAS[i]}</b><small>${quando}${!ok && i < HOJE ? ", pendente" : ""}</small></span></button>
      <button type="button" class="check" aria-pressed="${ok}" aria-label="Lida: ${LEITURAS[i]}" data-acao="alternar" data-i="${i}" data-foco="q${i}"><span>${CHECK}</span></button></div></li>`;
}

/* Leitura do dia escolhido: sempre visível, acima da trilha da semana */
function destaque(i) {
  const ok = lidas.has(i);
  return `<section class="destaque" style="background:${tom(i)}" aria-live="polite"><p>${i === HOJE ? "Leitura de hoje" : `Leitura de ${porExtenso(i)}`}</p><h2>${LEITURAS[i]}</h2>
    ${HOJE < 0 ? "<p>O plano começa em 1º de janeiro de 2027.</p>" : ""}
    <button type="button" class="marcar${ok ? " ok" : ""}" aria-pressed="${ok}" data-acao="alternar" data-i="${i}" data-foco="marcar">${ok ? CHECK + "Lida" : "Marcar como lida"}</button></section>`;
}

function abaLeitura() {
  const i = ui.i, s = semanaDe(i), p = pendentes(), grupos = [];
  for (let d = Math.max(s, 0); d <= Math.min(s + 6, N - 1); d++) {
    const k = grupoDe(d);
    if (grupos.at(-1)?.k !== k) grupos.push({ k, dias: [] });
    grupos.at(-1).dias.push(d);
  }
  const outra = p.find(d => d < s || d > s + 6);
  return `<header class="topo"><h1>${ui.aberto && !LARGO.matches ? MESES[data(i).getMonth()] : DIAS[data(i).getDay()]}</h1>
      <p>${ui.aberto && !LARGO.matches ? (() => { const [a, b] = mesDe(i); return `${feitasEntre(a, b)} de ${b - a + 1} leituras feitas`; })() : `${porExtenso(i)} de ${ANO}`}</p></header>
    <div class="corpo">${calendario()}<main class="dias">${destaque(i)}${DICA}
      ${grupos.map(({ k, dias }) => {
        const g = GRUPOS[k], n = g.fim - g.ini + 1;
        return `<section class="livro"><h2 style="background:${tom(g.ini)}">${g.nome}<span>${feitasEntre(g.ini, g.fim)}/${n}</span></h2><ol>${dias.map(cartao).join("")}</ol></section>`;
      }).join("")}
      ${outra !== undefined ? `<button type="button" class="recuperar" data-acao="dia" data-i="${outra}"><span>${plural(p.length, "leitura pendente", "leituras pendentes")}</span><span>Ir para ${ddmm(outra)}</span></button>` : ""}
    </main></div>`;
}

function abaTrilha() {
  return `<header class="topo"><h1>Trilha do ano</h1><p>Do Gênesis ao Apocalipse, em ordem cronológica</p></header>
    <main class="ano">${ETAPAS.map(([nome, a, b], e) => {
      const aberta = ui.etapas.has(e), n = feitasEntre(a, b), total = b - a + 1;
      const livros = !aberta ? "" : `<ol>${GRUPOS.map((g, k) => {
        if (g.ini < a || g.ini > b) return "";
        const t = g.fim - g.ini + 1, f = feitasEntre(g.ini, g.fim), atual = HOJE >= g.ini && HOJE <= g.fim;
        return `<li class="${f === t ? "ok" : ""}${atual ? " atual" : ""}"><button type="button" data-acao="livro" data-k="${k}" data-foco="l${k}">
          <span class="no">${f === t ? CHECK : ""}</span><span class="nome"><b>${g.nome}</b><small>${t === 1 ? ddmm(g.ini) : `${ddmm(g.ini)} a ${ddmm(g.fim)}`}${atual ? ", lendo agora" : ""}</small></span><span class="conta">${f}/${t}</span></button></li>`;
      }).join("")}</ol>`;
      return `<section class="etapa"><h2><button type="button" data-acao="etapa" data-e="${e}" data-foco="e${e}" aria-expanded="${aberta}"><span>${nome}<small>${ddmm(a)} a ${ddmm(b)}</small></span><em>${n}/${total}</em>${SETA("b")}</button></h2>${livros}</section>`;
    }).join("")}</main>`;
}

function abaProgresso() {
  const p = pendentes();
  return `<header class="topo"><h1>${lidas.size} de 365</h1><p>${situacao()}</p></header>
    <main class="prog">${barra()}
      <section class="caixa meses">${MESES.map((m, k) => {
        const a = indice(new Date(ANO, k, 1)), b = indice(new Date(ANO, k + 1, 0)), f = feitasEntre(a, b);
        return `<button type="button" data-acao="ver-mes" data-i="${a}" data-foco="m${k}"><span>${m}</span><i><u style="transform:scaleX(${f / (b - a + 1)})"></u></i><em>${f}/${b - a + 1}</em></button>`;
      }).join("")}</section>
      ${p.length ? `<section class="caixa"><h2>Para recuperar</h2><ol>${p.slice(0, 5).map(i => `<li><button type="button" data-acao="dia" data-i="${i}"><b>${LEITURAS[i]}</b><span>${ddmm(i)}</span></button></li>`).join("")}</ol>${p.length > 5 ? `<p>e mais ${p.length - 5}</p>` : ""}</section>` : ""}
      <section class="caixa imprimir"><h2>Para imprimir</h2><ol>
        <li><a href="plano-leitura-2027.pdf" download><b>PDF<small>Dois meses por folha, A4</small></b>${BAIXAR}</a></li>
        <li><a href="plano-leitura-2027.png" download><b>Imagem<small>O ano inteiro, A3</small></b>${BAIXAR}</a></li></ol></section>
      ${rodape()}</main>`;
}

function redesenhar() {
  const foco = document.activeElement?.dataset?.foco, y = scrollY;
  const aba = { leitura: abaLeitura, trilha: abaTrilha, progresso: abaProgresso }[ui.aba]();
  palco.innerHTML = `<div class="app"><div class="barra-topo"><button type="button" class="pilula" data-acao="aba" data-aba="progresso" aria-label="Ver progresso: ${lidas.size} de 365">
      <svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="14"/><circle cx="18" cy="18" r="14" pathLength="365" stroke-dasharray="${lidas.size} 365"/></svg>${lidas.size}/365</button>
      <span class="grupo">Amigos de Deus</span>
      <button type="button" class="pilula" data-acao="hoje" ${ui.aba === "leitura" && ui.i === FOCO ? "disabled" : ""}>${HOJE < 0 ? "Início" : HOJE >= N ? "Fim" : "Hoje"}</button></div>${aba}</div>
    <nav class="abas" aria-label="Seções">${[["leitura", "Leitura"], ["trilha", "Trilha"], ["progresso", "Progresso"]].map(([id, n]) => `<button type="button" data-acao="aba" data-aba="${id}" data-foco="aba-${id}" ${ui.aba === id ? 'aria-current="page"' : ""}>${icone(id)}${n}</button>`).join("")}</nav>`;
  if (foco) palco.querySelector(`[data-foco="${foco}"]`)?.focus({ preventScroll: true });
  window.scrollTo(0, y);
}

const abrirDia = i => { ui.i = i; ui.aba = "leitura"; };
const aoTopo = () => { redesenhar(); window.scrollTo(0, 0); return false; };
Object.assign(ACOES, {
  dia: b => { const fora = ui.aba !== "leitura" || b.matches(".recuperar"); abrirDia(+b.dataset.i); if (fora) return aoTopo(); },
  abrir: () => { ui.aberto = !ui.aberto; },
  periodo: b => {
    const d = +b.dataset.d;
    let alvo = mesAberto() ? indice(new Date(ANO, data(ui.i).getMonth() + d, 1)) : semanaDe(ui.i) + 7 * d;
    const fim = mesAberto() ? mesDe(Math.min(Math.max(alvo, 0), N - 1))[1] : alvo + 6;
    if (fim < 0 || alvo >= N) return false;
    ui.i = FOCO >= alvo && FOCO <= fim ? FOCO : Math.max(alvo, 0);
  },
  hoje: () => { abrirDia(FOCO); return aoTopo(); },
  aba: b => { ui.aba = b.dataset.aba; return aoTopo(); },
  etapa: b => { const e = +b.dataset.e; ui.etapas.has(e) ? ui.etapas.delete(e) : ui.etapas.add(e); },
  livro: b => { // abre o livro no primeiro dia ainda não lido
    const g = GRUPOS[+b.dataset.k]; let i = g.ini;
    while (i < g.fim && lidas.has(i)) i++;
    abrirDia(lidas.has(i) ? g.ini : i); return aoTopo();
  },
  "ver-mes": b => { const [a, f] = mesDe(+b.dataset.i); abrirDia(FOCO >= a && FOCO <= f ? FOCO : a); ui.aberto = true; return aoTopo(); }
});

palco.addEventListener("click", e => {
  const b = e.target.closest("[data-acao]");
  if (!b || ACOES[b.dataset.acao](b) === false) return;
  redesenhar();
  if (b.dataset.acao === "alternar" && lidas.has(+b.dataset.i)) palco.querySelector(`[data-foco="q${b.dataset.i}"] span`)?.classList.add("bate");
});
document.getElementById("arquivo").addEventListener("change", async e => {
  try {
    const d = JSON.parse(await e.target.files[0].text());
    if (d.plano !== "plano-leitura-2027" || !Array.isArray(d.lidas)) throw 0;
    lidas = new Set(validas(d.lidas)); salvar(); redesenhar();
    aviso(`Progresso importado: ${plural(lidas.size, "leitura", "leituras")}.`);
  } catch { aviso("Esse arquivo não é um progresso deste plano."); }
  e.target.value = "";
});

/* Deslizar o calendário troca a semana ou o mês */
let tx = null, ty = 0;
palco.addEventListener("touchstart", e => { tx = e.target.closest(".cal") ? e.touches[0].clientX : null; ty = e.touches[0].clientY; }, { passive: true });
palco.addEventListener("touchend", e => {
  if (tx === null) return;
  const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty; tx = null;
  if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.5) palco.querySelector(`[data-foco="p${dx < 0 ? "+" : "-"}"]`).click();
}, { passive: true });

LARGO.addEventListener("change", redesenhar);
redesenhar();

/* Virou o dia com a página aberta (ou ao voltar para ela): recarrega sozinha para acertar o "hoje" */
const conferirDia = () => { if (!document.hidden && indice(new Date()) !== HOJE) location.reload(); };
document.addEventListener("visibilitychange", conferirDia);
setInterval(conferirDia, 30000);
