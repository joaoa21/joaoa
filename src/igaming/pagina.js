// HTML da página de iGaming, montado no build.
import { B, im, ex, ic, setas, ALT, JOGOS, voa, card, rec, CATS, GAM, CASA2, jdo, lp, ban, NBAN, POPN, MASC, PNL, POSES, TIMES, CLB, NIV, ALTE, FAQ, ZAP, LP, X } from './pecas.js';

// imagem da abertura: versão -p em telas pequenas; as dos outros painéis só baixam depois que o primeiro mascote chega
const abre = (n, i) => `<picture><source media="(max-width: 1000px)" ${i ? 'data-' : ''}srcset="${LP}${n}-p.webp">${i ? im(n, '', 'eager').replace(' src=', ' data-src=') : im(n, '', 'eager fetchpriority="high"')}</picture>`;
let nsec = 0;
const cabeca = (h, p, s = '') => `<div class="s-head"><div class="s-head-left"><span class="s-num">// ${String(++nsec).padStart(2, '0')}</span><h2 class="s-title">${h}<span class="dot">.</span></h2></div>${p ? `<p class="s-desc">${p}</p>` : ''}${s}</div>`;
const cab = (h, p, s = '') => `<div class="cab w"><div>${cabeca(h, p, s)}</div></div>`;
export const pagina = () => {
 nsec = 0;
 return `
<section class="hero">
 <div class="pn" aria-hidden="true">${PNL.map(([f, m, n, h, v], i) => `<div class="pn-p${i ? '' : ' on'}"${v ? ` data-vivo="${LP}${m}"` : ''} style="--h:${h}"><div class="pn-c">${abre(f.startsWith('cena') ? f : 'fundo-' + f, i)}</div><div class="pn-m">${abre(m, i)}</div></div>`).join('')}</div>
 <div class="hero-tx"><h1>Criativos <span>para&nbsp;iGaming</span></h1><p class="soft">Mascotes, cards de jogos, banners, pop-ups e&nbsp;gamificação para bets e cassinos&nbsp;online</p><div class="hr-c"><a class="mais cl" href="${ZAP}" target="_blank" rel="noopener"><span>Pedir uma peça</span><span class="sw" aria-hidden="true">${ic('dir')}</span></a><div class="setas hr-p"><button class="ics" data-e="0" aria-label="Pausar">${ic('pausa')}${ic('toca')}</button><button data-d="-1" aria-label="Mascote anterior">${ic('esq')}</button><button data-d="1" aria-label="Próximo mascote">${ic('dir')}</button></div></div></div></section>
<div class="folha" data-theme="light">
 <section id="cards" class="s">${cab('Cards de jogos para cassino&nbsp;online', 'Cenário próprio, personagem saindo da moldura e letreiro que se lê no celular, em três formatos de card.')}
  <div class="bl"><div class="sub w"><h3>Mais jogados</h3>${setas('.t-top')}</div><div class="t t-top esp" style="--g:28px">${JOGOS.map((j, i) => `<div class="top"><em aria-hidden="true">${i + 1}</em>${card(j, i)}</div>`).join('')}</div></div>
  <div class="bl"><div class="sub w" style="margin-bottom:0"><h3>Recomendados</h3>${setas('.t-rec')}</div><div class="t t-rec">${[6, 8, 3, 0, 5, 7, 1, 4, 2].map((i) => rec(JOGOS[i])).join('')}</div></div>
  <div class="bl w"><div class="sub" style="margin-bottom:0"><h3>Categorias</h3></div><div class="cats">${CATS.map(([n, f, b, l1, l2]) => `<figure class="cat" style="--b:${b};--l1:${l1};--l2:${l2}"><div class="gc-c">${im('cena-' + f)}</div>${im('jogo-' + f, `Card da categoria ${n}`, `class="gc-p${voa(f)}"`)}<figcaption class="gc-n"><span class="lt">${n}</span></figcaption></figure>`).join('')}</div></div>
 </section>

 <section id="gamificacao" class="preto s" data-theme="dark">${cab('Gamificação para&nbsp;bets e&nbsp;cassinos', 'Missões, emblemas, loja de giros e níveis: recompensas que dão ao jogador um motivo para voltar.')}
  <div class="roda" tabindex="0" role="group" aria-label="Elementos de gamificação, use as setas do teclado">${GAM.map(([, g, t, d]) => ex('game', g, `${t}: ${d}`)).join('')}</div>
  <div class="w"><p class="roda-p" aria-live="polite"></p><div class="roda-c"><div class="seg" role="group" aria-label="Tipo de peça">${['Pacotes de giros', 'Cartas de missão', 'Emblemas'].map((n, i) => `<button data-g="${i}">${n}</button>`).join('')}</div><div class="setas" data-roda><button data-d="-1" aria-label="Anterior">${ic('esq')}</button><button data-d="1" aria-label="Próximo">${ic('dir')}</button></div></div>
  <div class="jgs"><div class="sub"><h3>Roleta, baú do tesouro e raspadinha</h3><div class="setas passa-j"></div></div><div class="mgs"></div></div>
  <div class="clb"><h3>Clube de Ouro</h3><p>Programa de fidelidade com dez níveis, pontuação, leaderboard e loja de recompensas. Dá para abrir e navegar.</p><a class="mais cl" href="${B}clube-de-ouro/index.html" target="_blank" rel="noopener"><span>Abrir o Clube de Ouro</span><span class="sw" aria-hidden="true">${ic('dir')}</span></a>
   <div class="clb-p"><div class="clb-t">${CLB.map(([k, n], i) => im('clube-' + k, `Clube de Ouro, tela ${n}`, i ? '' : 'class="on"')).join('')}</div>${im('rei-bronze', '', 'class="clb-r"')}${im('rei-imperador', '', 'class="clb-r dir"')}</div>
   <div class="clb-b"><div class="seg" role="group" aria-label="Telas do Clube de Ouro">${CLB.map(([, n], i) => `<button data-c="${i}" aria-pressed="${!i}">${n}</button>`).join('')}</div><div class="setas passa-c"></div></div></div></div>
 </section>

 <section class="s w"><div class="cab"><div>${cabeca('Níveis de fidelidade para clube&nbsp;VIP', 'O mesmo personagem sobe de papel a imperador. Cada nível tem cor, armadura e presença próprias.')}</div></div><div class="nv esp">${NIV.map(([k, n, c], i) => `<figure style="--c:${c};--i:${i}"><div>${im('rei-' + k, `Mascote no nível ${n} do programa de fidelidade`)}</div><figcaption>${n}</figcaption></figure>`).join('')}</div></section>

 <section id="banners" class="s s-0">${cab('Banners para bet e cassino&nbsp;online', 'Torneio, cashback, lançamento de jogo e rodada de futebol, com 18+ e jogo responsável já no&nbsp;desenho.')}
  <div class="fila" data-v="1" style="--al:clamp(150px,17vw,250px)">${CASA2.slice(0, 9).map(ban).join('')}</div>
  <div class="fila" data-v="-1" style="--al:clamp(104px,12.4vw,184px)">${jdo.slice(0, 12).map(ban).join('')}</div>
  <div class="fila" data-v="1" style="--al:clamp(150px,17vw,250px)">${CASA2.slice(9).map(ban).join('')}</div>
  <div class="fila" data-v="-1" style="--al:clamp(104px,12.4vw,184px)">${jdo.slice(12).map(ban).join('')}</div>
  <div class="w" style="margin-top:32px"><div class="sub" style="margin:0"><button class="mais" aria-expanded="false" data-todos><span>Ver os ${NBAN} banners</span><span class="sw" aria-hidden="true">${ic('mais')}</span></button><div class="setas passa-b"></div></div><div class="todos"><div><div class="parede"></div></div></div></div>
 </section>

 <section id="popups" class="preto s" data-theme="dark">${cab('Pop-ups para cassino&nbsp;online', 'Sete pop-ups interativos com peças das campanhas, para o jogador participar em vez de só fechar.')}<div class="w pu"><div class="pu-l"><ul></ul></div><div class="casa"><div class="casa-f" aria-hidden="true"></div><div class="vaga" style="display:contents"></div></div></div>
  <div class="bl2"><div class="sub w"><h3>Pop-ups de campanha</h3>${setas('.tp')}</div><div class="t tp" style="--g:20px">${Object.entries(POPN).map(([k, n]) => lp(im(k, `Pop-up de cassino: ${n}`))).join('')}${X['pop-up'].map((p) => lp(ex('pop-up', p, ALT[p[0]]))).join('')}</div></div></section>

 <section id="mascotes" class="s"><div class="w"><div class="cab"><div>${cabeca('Mascotes para iGaming e&nbsp;bets', 'Um personagem para o ano inteiro: de frente, de lado, de costas, com outra roupa, comemorando e em&nbsp;movimento.')}</div></div>
  <div class="mc"><div class="palco" style="--c:${MASC[0][2]}"><div class="quem">${MASC.map(([n, c, , f, z], i) => `<button data-m="${i}" aria-label="${n}, ${c}">${im(z, '', '', '60px')}</button>`).join('')}<div class="nome" aria-live="polite"></div></div><div class="fig"></div><div class="voltas"></div><div class="setas passa"></div></div>
  <div class="vivo">${[['raposa', '#c43d0d', 'Raposa acenando'], ['sorte', '#0a5a54', 'Comemoração da Sorte Demais']].map(([v, c, t]) => `<figure style="background:${c}"><video src="${LP}${v}-720.mp4" data-poster="${LP}${v}.webp" muted loop playsinline preload="none" aria-label="Mascote animado: ${t}"></video><figcaption>${t}</figcaption></figure>`).join('')}</div></div>
  <div class="poses">${POSES.map(([f, t]) => `<figure><div>${im(f, `Pose de mascote para iGaming: ${t}`)}</div><figcaption>${t}</figcaption></figure>`).join('')}</div></div></section>

 <section class="preto s" data-theme="dark">${cab('Mascotes de&nbsp;times de&nbsp;futebol', 'Os mascotes de 13 clubes do Brasileirão em 3D, no mesmo estilo, para a casa falar com cada&nbsp;torcida.', setas('.tms'))}<div class="t tms">${TIMES.map(([k, n]) => `<figure class="tm">${im('time-' + k, `Mascote do ${n} em 3D`)}<figcaption>${n}</figcaption></figure>`).join('')}</div></section>

 <section class="s"><div class="cab w"><div>${cabeca('Anúncios, widgets e emails de&nbsp;CRM', 'O que leva o jogador até a casa e o que o traz de volta.')}</div></div>
  <div class="bl" id="trafego"><div class="sub w"><h3>Anúncios de tráfego pago</h3>${setas('.t-ad')}</div><div class="t pc t-ad" style="--g:16px;--al:clamp(260px,28vw,380px)">${X.trafego.map((a) => lp(ex('trafego', a, ALT[a[0]]))).join('')}</div></div>
  <div class="bl" id="emails"><div class="sub w"><h3>Emails de CRM</h3>${setas('.t-em')}</div><div class="t pc t-em" style="--g:16px;--al:clamp(380px,38vw,540px)">${X.emails.map((a, i) => `<a href="${B}emails/${a[0].replace('webp', 'html')}" target="_blank" rel="noopener">${ex('emails', a, `Email de CRM para iGaming: ${ALTE[i]}`)}</a>`).join('')}</div></div>
  <div class="bl" id="widgets"><div class="sub w"><h3>Widgets</h3>${setas('.t-wi')}</div><div class="t pc t-wi" style="--g:16px;--al:clamp(180px,20vw,280px)">${X.widgets.map((a) => lp(ex('widgets', a, ALT[a[0]]))).join('')}</div></div></section>

 <section class="s s-0 w fq">${cabeca('Perguntas frequentes', '')}<div>${FAQ.map(([q, a]) => `<details><summary>${q}${ic('mais')}</summary><div class="rsp"><div><p class="soft">${a}</p></div></div></details>`).join('')}</div></section>
</div>`;
};
