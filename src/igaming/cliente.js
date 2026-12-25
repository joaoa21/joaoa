// Comportamento da página de iGaming: carrosséis, pop-ups, minijogos e mascotes.
import { B, im, ex, ic, est, pega, GAM, CASA2, jdo, ban, banX, NBAN, POPN, MASC, CLB, LADOS, LP, X } from './pecas.js';

const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

// em inglês e espanhol, tudo o que este script monta passa pelo dicionário antes de aparecer
let T = (t) => t;
const TRADUTORES = { en: () => import('./ingles.js').then((m) => m.en), es: () => import('./espanhol.js').then((m) => m.es) };
const traduz = TRADUTORES[document.documentElement.lang];
if (traduz) {
  T = await traduz();
  const ATR = ['alt', 'aria-label'];
  const troca = (n) => {
    if (n.nodeType === 3) { const t = n.data.trim(), v = t && T(t); if (v && v !== t) n.data = n.data.replace(t, () => v); return; }
    if (n.nodeType !== 1) return;
    ATR.forEach((a) => { const t = n.getAttribute(a), v = t && T(t); if (v && v !== t) n.setAttribute(a, v); });
    n.childNodes.forEach(troca);
  };
  const o = { subtree: true, childList: true, characterData: true, attributeFilter: ATR };
  const vigia = new MutationObserver((ms) => { ms.forEach((m) => (m.type === 'childList' ? m.addedNodes.forEach(troca) : troca(m.target))); vigia.takeRecords(); });
  $$('main,.lupa').forEach((x) => vigia.observe(x, o));
}

/* ---------- comportamento ---------- */
const ve = (el, f, o = {}) => { const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { io.disconnect(); f(el); } }), { threshold: .25, ...o }); io.observe(el); };
// monta só quando a pessoa chega perto
const perto = (el, f) => ve(el, f, { threshold: 0, rootMargin: '900px 0px' });
const icones = (b) => { b.innerHTML = ic('pausa') + ic('toca'); b.classList.add('ics'); };
// troca de texto do botao: sai para cima, entra por baixo
const texto = (b, t) => { let s = $('.tx', b); if (!s) { b.innerHTML = `<span class="tx">${b.textContent}</span>`; s = b.firstChild; } if (s.textContent === t && !b._t) return; clearTimeout(b._t); s.offsetWidth; s.classList.add('sai'); b._t = setTimeout(() => { b._t = 0; s.textContent = t; s.classList.replace('sai', 'vem'); s.offsetWidth; s.classList.remove('vem'); }, RM ? 0 : 150); };
$$('.cab>div:first-child,.fim .w,.clb').forEach((x) => { x.classList.add('rv'); ve(x, () => x.classList.add('on'), { threshold: 0, rootMargin: '99999px 0px -12% 0px' }); });
$$('.seg').forEach((s) => { const p = document.createElement('span'); p.className = 'pil'; s.prepend(p); const vai = () => { const b = $('[aria-pressed=true]', s); if (b) Object.assign(p.style, { transform: `translate(${b.offsetLeft}px,${b.offsetTop}px)`, width: b.offsetWidth + 'px', height: b.offsetHeight + 'px' }); }; new MutationObserver(vai).observe(s, { subtree: true, attributeFilter: ['aria-pressed'] }); new ResizeObserver(vai).observe(s); vai(); });
$$('.fq details').forEach((d, _, todos) => $('summary', d).addEventListener('click', (e) => { e.preventDefault(); const abrir = !d.classList.contains('ab'); todos.forEach((x) => { if (x !== d || !abrir) { if (!x.classList.contains('ab')) return; x.classList.remove('ab'); x._t = setTimeout(() => { x.open = false; }, RM ? 0 : 300); } }); if (abrir) { clearTimeout(d._t); d.open = true; d.offsetWidth; d.classList.add('ab'); } }));
// anda sozinho; para com mouse em cima, foco, toque, fora da tela ou no botao de pausa
const auto = (alvo, setasEl, passo, ms, muda = () => {}, paraNoMouse = true) => {
  const tempo = () => (typeof ms === 'function' ? ms() : ms);
  let parado = RM, vista = false, dedo = false, espera = 0, prox = 0;
  let bt = $('[data-e]', setasEl);
  if (!bt) { bt = document.createElement('button'); icones(bt); setasEl.prepend(bt); }
  const pinta = () => { bt.dataset.e = +parado; bt.setAttribute('aria-label', parado ? 'Passar automaticamente' : 'Pausar'); muda(parado); };
  pinta();
  bt.addEventListener('click', () => { parado = !parado; espera = 0; pinta(); });
  setasEl.addEventListener('click', (e) => { const b = e.target.closest('[data-d]'); if (b) { espera = Date.now() + 6000; passo(+b.dataset.d); } });
  new IntersectionObserver(([e]) => { vista = e.isIntersecting; if (vista) espera = Math.max(espera, Date.now() + tempo()); }, { threshold: .5 }).observe(alvo);
  alvo.addEventListener('pointerdown', () => { dedo = true; });
  ['pointerup', 'pointercancel'].forEach((v) => addEventListener(v, () => { if (dedo) { dedo = false; espera = Date.now() + 5000; } }));
  alvo.addEventListener('wheel', (e) => { if (Math.abs(e.deltaX) > 2) espera = Date.now() + 5000; }, { passive: true });
  setInterval(() => { if (!parado && vista && !dedo && !document.hidden && !$('.lupa').open && Date.now() > espera && !(paraNoMouse && alvo.matches(':hover')) && !alvo.matches(':focus-visible') && !alvo.querySelector(':focus-visible') && Date.now() >= prox) { passo(1); prox = Date.now() + tempo(); } }, 200);
  return () => dedo;
};
let arrastou = false;
$$('.t,.fila').forEach((t) => { let x = null, s0; t.addEventListener('pointerdown', (e) => { arrastou = false; if (e.pointerType === 'mouse') { x = e.clientX; s0 = t.scrollLeft; } }); addEventListener('pointermove', (e) => { if (x === null) return; if (Math.abs(e.clientX - x) > 5) { arrastou = true; t.classList.add('solto'); } if (arrastou) t.scrollLeft = s0 - (e.clientX - x); }); addEventListener('pointerup', () => { x = null; t.classList.remove('solto'); }); });
$$('.t a').forEach((a) => a.addEventListener('click', (e) => arrastou && e.preventDefault()));
ve($('.t-top'), (t) => { t.classList.remove('esp'); t.classList.add('mo'); setTimeout(() => t.classList.remove('mo'), 2600); });
// um por vez, em volta infinita
[['.t-top', 2600], ['.t-rec', 3400], ['.tp', 2800], ['.tms', 3000], ['.t-ad', 2800], ['.t-em', 3400], ['.t-wi', 3000]].forEach(([q, ms]) => {
  perto($(q), (t) => {
  const n = t.children.length;
  [...t.children].forEach((x) => { const y = x.cloneNode(true); y.setAttribute('aria-hidden', 'true'); y.tabIndex = -1; t.append(y); });
  const pos = (i) => t.children[i].offsetLeft - t.children[0].offsetLeft;
  const pula = (x) => { t.classList.add('solto'); t.scrollLeft = x; t.classList.remove('solto'); };
  const segura = auto(t, $(`[data-s="${q}"]`), (d) => {
    if (d > 0 && t.scrollLeft >= pos(n) - 4) pula(t.scrollLeft - pos(n));
    if (d < 0 && t.scrollLeft < 4) pula(t.scrollLeft + pos(n));
    let i = 0; while (i < 2 * n - 2 && Math.abs(pos(i + 1) - t.scrollLeft) < Math.abs(pos(i) - t.scrollLeft)) i++;
    t.scrollTo({ left: pos(Math.max(0, i + d)), behavior: RM ? 'auto' : 'smooth' });
  }, ms);
  t.addEventListener('scrollend', () => { if (t.scrollLeft >= pos(n) - 4 && !segura()) pula(t.scrollLeft - pos(n)); });
  });
});
ve($('.nv'), (t) => { t.classList.remove('esp'); t.classList.add('vai'); });
const heroi = $('.hero'), filas = $$('.fila'); let ys = scrollY;
const pn = $$('.pn-p'); let pq = 0;
const painel = (i) => { pq = (i + pn.length) % pn.length; pn.forEach((x, k) => x.classList.toggle('on', k === pq)); pn.forEach((x) => x._v?.()); };
let pnPara = RM, pnVista = true;
pn.forEach((x, k) => x.addEventListener('click', () => painel(k))); painel(0);
auto(heroi, $('.hr-p'), (d) => { if (scrollY <= innerHeight * .6) painel(pq + d); }, () => (pn[pq]._dur || (pn[pq].dataset.vivo ? 5600 : 3200)), (p) => { pnPara = p; pn.forEach((x) => x._v?.()); }, false);
// mascote animado: vídeo com transparência nativa; o Safari não a mostra em webm, então lá um mp4 traz a cor em cima
// e o recorte embaixo, e o canvas junta os dois
const SAFARI = /apple/i.test(navigator.vendor);
const vivo = (p) => {
  const v = document.createElement('video'), foto = $('.pn-m img', p);
  Object.assign(v, { muted: true, loop: true, playsInline: true, preload: 'auto', src: p.dataset.vivo + (SAFARI ? '.mp4' : '.webm') });
  let anda = false, t, quadro = () => {};
  const mostra = (x) => { if (!x.isConnected) { foto.closest('picture').after(x); p.classList.add('vivo-on'); } };
  v.addEventListener('loadedmetadata', () => { p._dur = v.duration * 1000; });
  // o vídeo entra por cima da foto, que só some depois do primeiro quadro pintado, para a troca não piscar
  if (!SAFARI) v.addEventListener('loadeddata', () => {
    foto.closest('picture').after(v);
    const pronto = () => p.classList.add('vivo-on');
    if (v.requestVideoFrameCallback) v.requestVideoFrameCallback(() => requestAnimationFrame(pronto)); else v.addEventListener('timeupdate', pronto, { once: true });
  }, { once: true });
  else {
  const c = document.createElement('canvas'), g = c.getContext('webgl', { premultipliedAlpha: true });
  if (!g) return;
  const pr = g.createProgram();
  [[g.VERTEX_SHADER, 'attribute vec2 p;varying vec2 u;void main(){u=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}'], [g.FRAGMENT_SHADER, 'precision mediump float;varying vec2 u;uniform sampler2D t;void main(){vec3 c=texture2D(t,vec2(u.x,min(u.y,.998)*.5)).rgb;float a=clamp((texture2D(t,vec2(u.x,max(u.y,.002)*.5+.5)).g-.04)/.92,0.,1.);gl_FragColor=vec4(c*a,a);}']].forEach(([k, s]) => { const h = g.createShader(k); g.shaderSource(h, s); g.compileShader(h); g.attachShader(pr, h); });
  g.linkProgram(pr); g.useProgram(pr);
  g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.bindAttribLocation(pr, 0, 'p'); g.linkProgram(pr); g.useProgram(pr); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
  g.bindTexture(g.TEXTURE_2D, g.createTexture()); [[g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE], [g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR]].forEach(([k, x]) => g.texParameteri(g.TEXTURE_2D, k, x));
  const pinta = () => { if (!anda) return; if (v.readyState > 1) { g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, v); g.drawArrays(g.TRIANGLE_STRIP, 0, 4); mostra(c); } quadro(); };
  quadro = () => (v.requestVideoFrameCallback ? v.requestVideoFrameCallback(pinta) : requestAnimationFrame(pinta));
  v.addEventListener('loadedmetadata', () => { c.width = v.videoWidth; c.height = v.videoHeight / 2; g.viewport(0, 0, c.width, c.height); });
  }
  p._v = () => {
    const on = p.classList.contains('on') && pnVista && !pnPara; clearTimeout(t);
    if (on && !anda) { anda = true; if (!p._visto) v.currentTime = 0; p._visto = true; v.play().then(() => quadro()).catch(() => { anda = false; }); }
    // fecha o painel antes de congelar, para o corte não aparecer
    else if (!on && anda) t = setTimeout(() => { anda = false; v.pause(); if (!p.classList.contains('on')) p._visto = false; }, p.classList.contains('on') ? 0 : 700);
  };
  p._v();
};
if (!RM && !navigator.connection?.saveData) {
  const liga = () => setTimeout(() => pn.forEach((p, k) => {
    if (!p.dataset.vivo) return;
    // baixa só o vídeo do painel aberto e o do próximo
    p._v = () => { if (!pnPara && pnVista && (k === pq || k === (pq + 1) % pn.length)) vivo(p); };
    p._v();
  }), 300);
  if (document.readyState === 'complete') liga(); else addEventListener('load', liga, { once: true });
  new IntersectionObserver(([e]) => { pnVista = e.isIntersecting; pn.forEach((x) => x._v?.()); }).observe($('.pn'));
}
if (!RM && matchMedia('(hover:hover)').matches) heroi.addEventListener('pointermove', (e) => { heroi.style.setProperty('--mx', (e.clientX / innerWidth - .5).toFixed(3)); heroi.style.setProperty('--my', (e.clientY / innerHeight - .5).toFixed(3)); });
let anda = !RM;
filas.forEach((f) => perto(f, () => {
  [...f.children].forEach((x) => { const y = x.cloneNode(true); y.setAttribute('aria-hidden', 'true'); y.tabIndex = -1; f.append(y); });
  f._x = f.dataset.v < 0 ? 500 : 0; f._d = false; f._v = false;
  f.addEventListener('pointerdown', () => { f._d = true; }); ['pointerup', 'pointercancel'].forEach((v) => addEventListener(v, () => { if (f._d) { f._d = false; f._espera = performance.now() + (cel.matches ? 4000 : 1500); } }));
  new IntersectionObserver(([e]) => { f._v = e.isIntersecting; }, { rootMargin: '100px' }).observe(f);
}));
// no celular cada fileira mostra um banner inteiro por vez, e uma fileira troca de cada vez
const cel = matchMedia('(max-width: 767px)'); let vez = 0;
setInterval(() => {
  if (!cel.matches || !anda || lu.open || document.hidden) return;
  const f = filas[vez++ % filas.length];
  if (!f._v || f._d || performance.now() < (f._espera || 0)) return;
  const passo = f.children[1].offsetLeft - f.children[0].offsetLeft, n = f.children.length / 2, d = +f.dataset.v;
  let i = Math.round(f.scrollLeft / passo);
  if (d > 0 && i >= n) i -= n; if (d < 0 && i < 1) i += n;
  f.scrollTo({ left: i * passo, behavior: 'instant' }); f.scrollTo({ left: (i + d) * passo, behavior: 'smooth' });
}, 1200);
let antes = performance.now();
const desliza = (t) => {
  const dt = Math.min(50, t - antes); antes = t;
  if (!lu.open && !cel.matches) filas.forEach((f) => {
    if (!f._v) return;
    if (f._d || t < (f._espera || 0) || f.matches(':hover') || f.querySelector(':focus-visible')) { f._x = f.scrollLeft; return; }
    if (anda) f._x += dt * .032 * f.dataset.v;
    const volta = f.children[f.children.length / 2].offsetLeft - f.children[0].offsetLeft;
    f._x = ((f._x % volta) + volta) % volta; f.scrollLeft = f._x;
  });
  requestAnimationFrame(desliza);
};
{ const bt = document.createElement('button'), s = $('.passa-b'), pinta = () => { bt.dataset.e = +!anda; bt.setAttribute('aria-label', anda ? 'Pausar banners' : 'Passar banners automaticamente'); }; icones(bt); pinta(); s.append(bt); bt.addEventListener('click', () => { anda = !anda; pinta(); }); }
const rola = () => {
  const y = scrollY, d = y - ys; ys = y; heroi.style.visibility = y > innerHeight * 1.3 ? 'hidden' : '';
  if (!RM && anda) filas.forEach((f) => { if (f._v) f._x += d * .45 * f.dataset.v; });
  if (!RM && y < innerHeight) heroi.style.setProperty('--y', (y / innerHeight).toFixed(3));
};
addEventListener('scroll', rola, { passive: true }); addEventListener('resize', rola); rola();
// carrossel 3D
const rd = $('.roda'), cs = $$('img', rd), rp = $('.roda-p');
// cada grupo abre na segunda peça, com vizinhas dos dois lados; as cartas de missão abrem na da NBA (terceira)
const abreEm = (g) => GAM.findIndex((x) => x[0] === g) + (g === 1 ? 2 : 1); let k = abreEm(1);
const gira = () => { const n = cs.length, m = innerWidth < 641; cs.forEach((c, i) => { let d = i - k; if (d > n / 2) d -= n; if (d < -n / 2) d += n; const a = Math.abs(d), s = Math.sign(d); c.style.transform = `translateX(calc(-50% + ${s * (a ? (m ? 62 : 66) + (a - 1) * 48 : 0)}%)) translateZ(${a ? -180 - a * 80 : 0}px) rotateY(${-s * Math.min(a, 1) * 34}deg)`; c.style.opacity = a > 3 ? 0 : 1; c.style.filter = a ? `brightness(${1 - a * .2})` : ''; c.style.zIndex = 10 - a; c.style.pointerEvents = a > 3 ? 'none' : ''; }); const g = GAM[k]; rp.innerHTML = `<b>${g[2]}</b><span class="soft">${g[3]}</span>`; $$('[data-g]').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.g === g[0])); };
const vai = (d) => { k = (k + d + cs.length) % cs.length; gira(); }; gira();
auto(rd, $('[data-roda]'), vai, 2600, (p) => rp.setAttribute('aria-live', p ? 'polite' : 'off'), false);
$('.seg').addEventListener('click', (e) => { const b = e.target.closest('[data-g]'); if (b) { k = abreEm(+b.dataset.g); gira(); } });
rd.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') vai(1); if (e.key === 'ArrowLeft') vai(-1); });
let x0 = null; rd.addEventListener('pointerdown', (e) => { x0 = e.clientX; }); addEventListener('pointerup', (e) => { if (x0 === null) return; const d = e.clientX - x0; x0 = null; if (Math.abs(d) > 40) vai(d < 0 ? 1 : -1); else { const c = cs.indexOf(document.elementFromPoint(e.clientX, e.clientY)); if (c >= 0) { k = c; gira(); } } });
// clube de ouro: telas passam sozinhas e a tela se endireita com a rolagem
const cl = $('.clb'), clp = $('.clb-p'); let ci = 0;
const tela = (i) => { ci = (i + CLB.length) % CLB.length; $$('.clb-t img').forEach((x, k) => x.classList.toggle('on', k === ci)); $$('[data-c]').forEach((x, k) => x.setAttribute('aria-pressed', k === ci)); };
auto(cl, $('.passa-c'), () => tela(ci + 1), 3200, undefined, false);
$('.clb-b .seg').addEventListener('click', (e) => { const b = e.target.closest('[data-c]'); if (b) tela(+b.dataset.c); });
const levanta = () => { const b = clp.getBoundingClientRect(); clp.style.setProperty('--s', RM ? 1 : Math.min(1, Math.max(0, (innerHeight - b.top) / (innerHeight * .72))).toFixed(3)); };
addEventListener('scroll', levanta, { passive: true }); addEventListener('resize', levanta); levanta();
// todos os banners: cada linha junta peças do mesmo formato (3 médias, 2 largas ou 4 altas), que ficam quase da mesma altura
const parede = () => {
  const largo = X.banners.map(([, w, h]) => w / h > 3.5), f = (n, l) => l.map((b) => b.replace('<button', `<button class="fmt${n}"`));
  const fila = { 3: f(3, CASA2.map(ban)), 2: f(2, [...jdo.map(ban), ...banX.filter((_, i) => largo[i])]), 4: f(4, banX.filter((_, i) => !largo[i])) };
  const ritmo = [[3, 6], [2, 6], [4, 4], [2, 4]]; let r = '';
  for (let i = 0; fila[3].length + fila[2].length + fila[4].length; i++) { const [n, q] = ritmo[i % 4]; r += fila[n].splice(0, q).join(''); }
  return r;
};
$('[data-todos]').addEventListener('click', (e) => { const b = e.currentTarget, t = $('.todos'), c = $('.parede', t); if (!c.childElementCount) c.innerHTML = parede(); const a = t.classList.toggle('ab'), uf = filas[filas.length - 1]; if (!a && uf.getBoundingClientRect().bottom < 0) uf.scrollIntoView({ block: 'center', behavior: 'instant' }); b.setAttribute('aria-expanded', a); b.firstChild.textContent = a ? 'Recolher' : `Ver os ${NBAN} banners`; });
// lupa
const lu = $('.lupa'); let grupo = [], gi = 0; $('.lupa-x').innerHTML = ic('x'); $$('.lupa-n').forEach((b) => { b.innerHTML = ic(b.dataset.d < 0 ? 'esq' : 'dir'); });
const poe = () => { const i = $('img', grupo[gi]); $('.lupa-im').innerHTML = `<img src="${i.src}" alt="${i.alt}">`; };
requestAnimationFrame(desliza);
document.addEventListener('click', (e) => { const b = e.target.closest('[data-lupa]'); if (!b || arrastou) return; const irmaos = $$('[data-lupa]', b.parentElement); grupo = irmaos.filter((x) => !x.hasAttribute('aria-hidden')); gi = irmaos.indexOf(b) % grupo.length; poe(); lu.showModal(); });
lu.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b?.dataset.d) { gi = (gi + +b.dataset.d + grupo.length) % grupo.length; poe(); } else if (b || !e.target.closest('img')) some(); });
const some = () => { lu.classList.add('sai'); setTimeout(() => { lu.close(); lu.classList.remove('sai'); }, RM ? 0 : 150); };
lu.addEventListener('cancel', (e) => { e.preventDefault(); some(); });
lu.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { gi = (gi + d + grupo.length) % grupo.length; poe(); } });
// mascotes: arraste para girar
const pa = $('.palco'), fg = $('.fig'), vo = $('.voltas'); let mi = 0, fi = 0;
const lado = (i) => { fi = (i + 4) % 4; $$('img', fg).forEach((x, j) => x.classList.toggle('on', j === fi)); $$('button', vo).forEach((x, j) => x.setAttribute('aria-pressed', j === fi)); };
const quem = (i) => { mi = i; const [n, c, cor, f] = MASC[i], [c1, c2] = c.split('. '); pa.style.setProperty('--c', cor); $('.nome').innerHTML = `<b>${n}</b><small>${c1}${c2 ? '. ' + c2 : ''}</small>`; fg.innerHTML = f.map((x, j) => im(x, `${n === 'Mascote' ? n : n + ', mascote'} da ${c1}, ${LADOS[i][j]}`)).join(''); vo.innerHTML = f.map((x, j) => `<button data-f="${j}" aria-label="Ver ${LADOS[i][j]}">${im(x, '', '', '36px')}</button>`).join(''); $$('.quem button').forEach((b, j) => b.setAttribute('aria-pressed', j === i)); fg.classList.remove('entra'); fg.offsetWidth; fg.classList.add('entra'); setTimeout(() => fg.classList.remove('entra'), 560); lado(0); };
$('.quem').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) quem(+b.dataset.m); }); vo.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) lado(+b.dataset.f); });
let px = null, pf = 0; pa.addEventListener('pointerdown', (e) => { if (!e.target.closest('button')) { px = e.clientX; pf = fi; fg.classList.add('mao'); } }); addEventListener('pointermove', (e) => { if (px !== null) { const n = pf + Math.round((px - e.clientX) / 90); lado(((n % 4) + 4) % 4); } }); addEventListener('pointerup', () => { px = null; fg.classList.remove('mao'); });
quem(0); auto(pa, $('.passa'), () => lado(fi + 1), 2800, undefined, false);
const vio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting && !e.target.poster) e.target.poster = e.target.dataset.poster; if (e.isIntersecting && !RM) e.target.play().catch(() => {}); else e.target.pause(); }), { rootMargin: '200px 0px' }); $$('.vivo video').forEach((v) => vio.observe(v));

/* ---------- pop-ups interativos ---------- */
const leg = '<div class="pp-l"><b>18+</b>Jogue com responsabilidade</div>', fx = `<button class="pp-x" aria-label="Fechar pop-up">${ic('x')}</button>`;
const jog = (n) => ex('game', pega(n));
// minijogos da gamificacao
const MG = [
  { n: 'Roleta diária', fd: 'roleta', cs: '#12613c', st: '--pb:#07331f;--o1:0%;--o2:10%;--o3:70%;--pd:#ffd90f', h: () => `<h4><i>Roleta</i><em>de Ouro</em></h4><div class="rl">${im('roda2', 'Roleta de prêmios')}</div><div class="ac"><button class="pb" data-a="gira">Girar a roleta</button></div>${leg}`,
    a: { gira(p, b) { b.disabled = true; const g = [50, 100, 20, 30, 30, 25], s = Math.random() * 6 | 0, i = $('.rl img', p); p._g = (p._g || 0) + 1800 + (360 - s * 60) - ((p._g || 0) % 360); i.style.transform = `rotate(${p._g}deg)`; setTimeout(() => { if (p.isConnected) $('.ac', p).innerHTML = `<p class="troca" style="font-weight:700;font-size:1.2rem;margin:8px 0 2px">Você ganhou ${g[s]} giros!</p><div class="dupla troca"><button class="pb" data-a="ok">Usar agora</button><button class="pb b2" data-a="gira">Girar de novo</button></div>`; }, RM ? 50 : 4700); }, ok(p, b) { texto(b, 'Giros liberados'); b.disabled = true; } } },
  { n: 'Baú do tesouro', fd: 'bau', cs: '#4a2a14', st: '--pb:#1c0d05;--o1:0%;--o2:15%;--o3:82%;--pd:#ffc23d', h: () => `${im('emblema-tesouro-t', 'Tesouro do Rei de Bronze', 'class="emb"')}<div class="ts" style="margin-top:4px">${'<button data-a="abre" aria-label="Abrir baú">IMG</button>'.repeat(6).replaceAll('IMG', im('bau-fechado'))}</div><div class="ac"><p style="font-weight:600">Escolha um baú</p></div>${leg}`,
    a: { abre(p, b) { const t = $('.ts', p); if (t.classList.contains('foi')) return; t.classList.add('foi'); b.classList.add('ab'); b.innerHTML = im('bau-aberto-t'); $('.ac', p).innerHTML = `<p class="troca" style="font-weight:700;font-size:1.15rem">Achou ${[10, 20, 30][Math.random() * 3 | 0]} giros!</p><div class="dupla troca"><button class="pb" data-a="ok">Resgatar</button><button class="pb b2" data-a="denovo">Jogar de novo</button></div>`; }, ok(p, b) { texto(b, 'Resgatado'); b.disabled = true; }, denovo(p) { p._re(); } } },
  { n: 'Raspadinha do Tigre', fd: 'rasp', cs: '#9a2410', st: '--pb:#6b1109;--o1:62%;--o2:35%;--o3:90%;--pd:#ffd23f', h: () => `<h4><i>Raspadinha</i><em>do Tigre</em></h4><div class="rs">${im('jogo-tigre')}<div class="premio"><small>Você ganhou</small><strong><span class="lt">10</span><span class="lt">giros</span></strong></div><canvas aria-label="Área para raspar"></canvas></div><div class="ac"><button class="pb" data-a="tudo">Raspar tudo</button></div>${leg}`,
    ini(p) { const c = $('canvas', p), q = c.getContext('2d'), w = c.width = c.offsetWidth * 2, h = c.height = c.offsetHeight * 2; q.fillStyle = '#d9a52c'; q.fillRect(0, 0, w, h); q.fillStyle = '#f0c350'; for (let i = -h; i < w; i += 56) { q.beginPath(); q.moveTo(i, h); q.lineTo(i + 28, h); q.lineTo(i + 28 + h, 0); q.lineTo(i + h, 0); q.fill(); } q.fillStyle = '#7a3c05'; q.textAlign = 'center'; q.font = 'italic 900 110px Letreiro'; q.fillText(T('RASPE AQUI'), w / 2, h / 2 + 36); q.globalCompositeOperation = 'destination-out'; q.lineWidth = 86; q.lineCap = q.lineJoin = 'round'; let on = false, n = 0; const pt = (e) => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * w, (e.clientY - r.top) / r.height * h]; }; c.onpointerdown = (e) => { on = true; c.setPointerCapture(e.pointerId); q.beginPath(); q.moveTo(...pt(e)); }; c.onpointermove = (e) => { if (!on) return; q.lineTo(...pt(e)); q.stroke(); if (++n % 12 === 0) { const d = q.getImageData(0, 0, w, h).data; let v = 0, t = 0; for (let i = 3; i < d.length; i += 1600) { t++; if (!d[i]) v++; } if (v / t > .5) MG[2].a.tudo(p); } }; c.onpointerup = () => { on = false; }; },
    a: { tudo(p) { const c = $('canvas', p); if (c.style.opacity === '0') return; $(".premio", p).classList.add("ganhou"); c.style.opacity = 0; c.style.pointerEvents = 'none'; $('.ac', p).innerHTML = '<div class="dupla troca"><button class="pb" data-a="ok">Usar 10 giros</button><button class="pb b2" data-a="denovo">Raspar outra</button></div>'; }, ok(p, b) { texto(b, 'Giros liberados'); b.disabled = true; }, denovo(p) { p._re(); } } },
];
const PU = [
  { n: 'Missão com progresso', fd: 'missao', cs: '#8f2f0c', st: '--pb:#0c1430;--o1:10%;--o2:40%;--o3:88%;--pd:#ff5a1f;--pt:#fff', h: () => `${fx}<h4 style="text-align:left;max-width:58%"><i>Missão</i><em>da Raposa</em></h4>${im('casa-raposa-2', '', 'style="position:absolute;right:46px;top:-62px;height:212px;width:auto;-webkit-mask:linear-gradient(#000 58%,transparent 80%);mask:linear-gradient(#000 58%,transparent 80%)"')}<p style="text-align:left;max-width:56%">Três passos para liberar o pacote</p><ul class="ms" style="margin-top:22px">${['Entre três dias seguidos', 'Jogue 20 rodadas no Aviator', 'Complete seu perfil'].map((t) => `<li><span class="ck">${ic('ok')}</span>${t}<small>0%</small><span class="br"><i></i></span></li>`).join('')}</ul><div class="ac"><button class="pb" data-a="ativa">Ativar missão</button><button class="pb b3" data-a="fecha">Agora não</button></div>${leg}`,
    a: { ativa(p, b) { b.disabled = true; texto(b, 'Em andamento'); $$('.ms li', p).forEach((l, i) => { setTimeout(() => $('i', l).style.setProperty('--v', 1), 300 + i * 850); setTimeout(() => { l.classList.add('ok'); $('small', l).textContent = '100%'; if (i === 2 && p.isConnected) $('.ac', p).innerHTML = '<div class="dupla troca"><button class="pb" data-a="ok">Resgatar</button><button class="pb b2" data-a="ativaOutra">Outra missão</button></div>'; }, 1000 + i * 850); }); }, ok(p, b) { texto(b, 'Resgatado'); b.disabled = true; }, ativaOutra() { abre(at); } } },
  { n: 'Escolha de pacote', fd: 'pacote', cs: '#3f0d6b', st: '--pb:#240645;--o1:35%;--o2:25%;--o3:88%;--pd:#f0bd4a', h: () => `${fx}<h4><i>Escolha seu</i><em>pacote</em></h4><div class="pk">${[['tiger-10', 10, 'Tiger'], ['dragon-50', 50, 'Dragon'], ['rabbit-100', 100, 'Rabbit']].map(([s, q, t], i) => `<button data-a="esc" data-q="${q}" aria-pressed="${i === 1}">${jog(s)}${t}</button>`).join('')}</div><div class="ac"><button class="pb" data-a="quero">Quero 50 giros</button><div class="dupla"><button class="pb b2" data-a="regras">Ver regras</button><button class="pb b2" data-a="fecha">Depois</button></div><div class="bn"><ul><li>Válido por 24 horas</li><li>Um pacote por conta</li></ul></div></div>${leg}`,
    a: { esc(p, b) { $$('[data-a=esc]', p).forEach((x) => x.setAttribute('aria-pressed', x === b)); const q = $('[data-a=quero]', p); q.disabled = false; texto(q, `Quero ${b.dataset.q} giros`); }, quero(p, b) { texto(b, 'Pacote ativado'); b.disabled = true; }, regras(p) { $('.bn', p).classList.toggle('ab'); } } },
  { n: 'Carta que vira', fd: 'roleta', cs: '#0d4a31', c: 'ct', h: () => `${fx}<div class="ct-f"><div class="ct-c"><img src="${B}pop-up-animado/assets/1.webp" alt="Frente do pop-up Noite Dourada"><img src="${B}pop-up-animado/assets/2.webp" alt="Verso do pop-up, com as regras"></div></div><button class="pb b2" data-a="vira" style="margin-top:22px">Virar a carta</button>`,
    ini(p) { p._r = 0; if (!RM) p._t = setInterval(() => { if (p.isConnected) this.vira(p); else clearInterval(p._t); }, 3000); }, vira(p) { p._r += 180; $('.ct-c', p).style.transform = `rotateY(${p._r}deg)`; }, a: { vira(p) { clearInterval(p._t); PU.find((x) => x.c === 'ct').vira(p); } } },
  { n: 'Palpite do jogo', fd: 'jackpot', cs: '#0c2433', st: '--pb:#071620;--o1:0%;--o2:45%;--o3:94%;--pd:#ffd90f', h: () => `${fx}${im('pop-jackpot-c02', 'Jackpot de Ouro', 'class="jk"')}<div class="pl">${[['flamengo', 'Flamengo', 2], ['palmeiras', 'Palmeiras', 1]].map(([k, n, g]) => `<div>${im('time-' + k, 'Mascote do ' + n)}<div class="pl-n"><button data-a="menos" aria-label="Menos um gol para ${n}"><i></i></button><output aria-label="Gols do ${n}">${g}</output><button data-a="soma" aria-label="Mais um gol para ${n}">${ic('mais')}</button></div></div>`).join('<b>x</b>')}</div><div class="ac"><button class="pb" data-a="envia">Enviar palpite 2 x 1</button><button class="pb b3" data-a="fecha">Agora não</button></div>${leg}`,
    muda(b, d) { const o = $('output', b.parentElement); o.textContent = Math.min(9, Math.max(0, +o.textContent + d)); o.classList.remove('troca'); o.offsetWidth; o.classList.add('troca'); const p = b.closest('.pp'), e = $('[data-a=envia]', p); e.disabled = false; texto(e, 'Enviar palpite ' + $$('output', p).map((x) => x.textContent).join(' x ')); },
    a: { soma(p, b) { PU.find((x) => x.fd === 'jackpot').muda(b, 1); }, menos(p, b) { PU.find((x) => x.fd === 'jackpot').muda(b, -1); }, envia(p, b) { texto(b, 'Palpite enviado'); b.disabled = true; } } },
  { n: 'Oferta relâmpago', fd: 'touro', cs: '#7a0f18', st: '--pb:#3a0509;--o1:0%;--o2:20%;--o3:92%;--pd:#ffd23f', h: () => `${fx}${im('jogo-touro', '', 'class="rg-i"')}<h4><i>Rodada</i><em>relâmpago</em></h4><div class="rg" role="timer" aria-label="Tempo para a oferta acabar"><span><b>09</b>min</span><span><b>59</b>seg</span></div><div class="ac"><button class="pb" data-a="quero">Quero meus 30 giros</button><button class="pb b3" data-a="fecha">Agora não</button></div>${leg}`,
    ini(p) { let s = 599; const i = setInterval(() => { if (!p.isConnected || p._ok) return clearInterval(i); s = s ? s - 1 : 599; const [m, g] = $$('.rg b', p); m.textContent = String(s / 60 | 0).padStart(2, '0'); g.textContent = String(s % 60).padStart(2, '0'); g.classList.remove('troca'); g.offsetWidth; g.classList.add('troca'); }, 1000); },
    a: { quero(p, b) { p._ok = true; texto(b, 'Giros garantidos'); b.disabled = true; $('.rg-i', p).classList.add('pulo'); } } },
  { n: 'Sequência de sete dias', fd: 'dias', cs: '#16285a', st: '--pb:#0a1538;--o1:45%;--o2:72%;--o3:96%;--pd:#ffc93c', h: () => `${fx}${im('casa-big', '', 'class="sd-i"')}<h4 class="sd-t" style="text-align:left"><i>Sete dias</i><em>com o Big</em></h4><p style="text-align:left;max-width:52%">Entre todo dia e leve o pacote no fim</p><div class="sd">${[5, 5, 10, 10, 15, 20, 50].map((g, i) => `<div class="${i < 3 ? 'ok' : i === 3 ? 'hj' : ''}"><small>Dia ${i + 1}</small>${i === 6 ? jog('dragon-50') : ''}<b>${g}</b><span>${ic('ok')}</span></div>`).join('')}</div><div class="ac"><button class="pb" data-a="pega">Resgatar o dia 4</button><button class="pb b3" data-a="fecha">Agora não</button></div>${leg}`,
    a: { pega(p) { $('.hj', p).className = 'ok novo'; $('.ac', p).innerHTML = '<p class="troca" style="font-weight:700;font-size:1.15rem">10 giros na conta. Amanhã tem mais!</p><button class="pb b2 troca" data-a="denovo">Ver de novo</button>'; }, denovo() { abre(at); } } },
  { n: 'Convite VIP', fd: 'trono', cs: '#141a30', st: '--pb:#070b1a;--o1:0%;--o2:0%;--o3:0%;--pd:#ffd90f', h: () => `${fx}<h4 class="vip-t">Agora você é <em>VIP</em></h4><p>Seu atendente já está à disposição</p><button class="pb" data-a="fala">Falar com atendente</button><button class="pb b2" data-a="ben" aria-expanded="false">Ver benefícios</button><div class="bn"><ul><li>Atendimento personalizado</li><li>Missões exclusivas</li><li>Condições por nível</li></ul></div><button class="pb b3" data-a="fecha">Agora não</button>${leg}`,
    a: { fala(p, b) { texto(b, 'Chamando o atendente'); b.disabled = true; }, ben(p, b) { const a = $('.bn', p).classList.toggle('ab'); b.setAttribute('aria-expanded', a); texto(b, a ? 'Esconder benefícios' : 'Ver benefícios'); } } },
];
const casa = $('.casa'), vaga = $('.vaga'), lis = $('.pu-l ul'); let at = 0;
lis.innerHTML = PU.map((p, i) => `<li><button data-p="${i}">${p.n}${ic('dir')}</button></li>`).join('');
$('.casa-f').innerHTML = [...Object.keys(POPN).slice(0, 18)].map((n) => im(n, '', '', '50px')).join('');
function abre(i) { at = i; const d = PU[i]; casa.style.setProperty('--cs', d.cs); casa.style.setProperty('--fd', `url(${LP}fundo-${d.fd}.webp)`); casa.dataset.fd = d.fd; $$('button', lis).forEach((b, j) => b.setAttribute('aria-pressed', j === i)); const v = vaga.firstElementChild; const novo = () => { vaga.innerHTML = `<div class="pp ${d.c || ''}" role="group" aria-label="${d.n}" style="${d.st || ''}">${d.h().replace('<h4', '<h4 role="heading" aria-level="3"')}</div>`; d.ini?.(vaga.firstElementChild); }; if (v?.classList.contains('pp') && !RM) { v.classList.add('sai'); setTimeout(novo, 150); } else novo(); }
function fecha() { const v = vaga.firstElementChild; v.classList.add('sai'); setTimeout(() => { vaga.innerHTML = `<button class="mais cl reabre" data-re><span>Abrir de novo</span><span class="sw" aria-hidden="true">${ic('dir')}</span></button>`; }, 150); }
lis.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) abre(+b.dataset.p); });
casa.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if (b.matches('[data-re]')) return abre(at); if (b.matches('.pp-x') || b.dataset.a === 'fecha') return fecha(); PU[at].a[b.dataset.a]?.(vaga.firstElementChild, b); });
const mgs = $('.mgs');
const joga = (i) => { const d = MG[i], v = mgs.children[i]; v.innerHTML = `<div class="pp" role="group" aria-label="${d.n}" style="${d.st}">${d.h()}</div>`; const p = v.firstElementChild; p._re = () => joga(i); d.ini?.(p); };
mgs.innerHTML = MG.map((d) => `<div class="jg" data-fd="${d.fd}" style="--fd:url(${LP}fundo-${d.fd}.webp)"></div>`).join('');
mgs.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; const v = b.closest('.jg'); $('.passa-j [data-e="0"]')?.click(); MG[[...mgs.children].indexOf(v)].a[b.dataset.a]?.(v.firstElementChild, b); });
auto(mgs, $('.passa-j'), () => { const f = [...mgs.children], x = mgs.scrollLeft; if (mgs.scrollWidth <= mgs.clientWidth + 4) return; const n = f.findIndex((k) => k.offsetLeft - f[0].offsetLeft > x + 8); mgs.scrollTo({ left: n < 0 || x + mgs.clientWidth >= mgs.scrollWidth - 8 ? 0 : f[n].offsetLeft - f[0].offsetLeft, behavior: 'smooth' }); }, 4200);
perto(casa, () => abre(0));
perto(mgs, () => document.fonts.load('italic 900 20px Letreiro').then(() => MG.forEach((_, i) => joga(i))));
