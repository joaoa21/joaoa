// Peças da página de iGaming: listas, textos e montagem das imagens.
import { M, X } from './medidas.js';
import { srcset } from './tamanhos.js';
import { ALT } from './alt.js';
export { X, ALT };
export const B = '/projetos/igaming/', LP = B + 'assets/lp/';
// loading vem antes de src: na cópia dos carrosséis, a ordem contrária baixa tudo de uma vez
export const im = (n, alt = '', x = '', s = '') => `<img ${/eager/.test(x) ? x.replace('eager', '') : 'loading="lazy" ' + x} ${/eager/.test(x) ? '' : srcset(`${LP}${n}.webp`, M[n]?.[0], s)}src="${LP}${n}.webp" alt="${alt}" ${M[n] ? `width="${M[n][0]}" height="${M[n][1]}"` : ''} draggable="false">`;
export const ex = (d, [f, w, h], alt = '') => `<img loading="lazy" ${srcset(`${B}assets/${d}/${f}`, w)}src="${B}assets/${d}/${f}" alt="${alt}" width="${w}" height="${h}" draggable="false">`;
export const P = { esq: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>', dir: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>', x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>', mais: '<path d="M5 12h14"/><path d="M12 5v14"/>', pausa: '<path d="M9 5v14"/><path d="M15 5v14"/>', toca: '<path d="m7 4 13 8-13 8z"/>', ok: '<path d="M20 6 9 17l-5-5"/>', jogar: '<circle cx="12" cy="12" r="10"/><path d="m10 8 6 4-6 4z"/>' };
export const ic = (n) => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;
export const setas = (q) => `<div class="setas" data-s="${q}"><button data-d="-1" aria-label="Anterior">${ic('esq')}</button><button data-d="1" aria-label="Próximo">${ic('dir')}</button></div>`;

/* ---------- pecas ---------- */
// [linha leve, linha forte, imagem, cor da base, luz do letreiro 1, 2, corpo do letreiro, provedor]
export const JOGOS = [
  ['Fortune', 'Tiger', 'tigre', '#8e1a12', '#ffd23f', '#ff8a00', 38, 'PG Soft'], ['Fortune', 'Ox', 'touro', '#5c0a14', '#ffb52e', '#f0431f', 50, 'PG Soft'], ['Voe no', 'Aviator', 'aviao', '#3d060f', '#ff8d8d', '#e4123a', 28, 'Spribe'],
  ['Le', 'Viking', 'viking', '#0b2f5c', '#9be4ff', '#2f8fe6', 35, 'Hacksaw'], ['Fortune', 'Mouse', 'rato', '#6d1138', '#ffd166', '#ff7a2f', 34, 'PG Soft'], ['Le', 'Pharaoh', 'farao', '#7a3f05', '#ffe27a', '#f6a50c', 27, 'Hacksaw'],
  ['Fortune', 'Dragon', 'dragao', '#2c1068', '#ffd76a', '#ff7b1f', 31, 'PG Soft'], ['Le', 'Cowboy', 'cowboy', '#5f240f', '#ffd08a', '#e8742a', 32, 'Hacksaw'], ['Le', 'King', 'rockstar', '#3a0a63', '#ffb3f3', '#f02fb0', 48, 'Hacksaw'],
];
export const voa = (n) => (n === 'aviao' ? ' av' : '');
export const letra = ([a, b]) => `<i>${a}</i><span class="lt">${b}</span>`;
export const est = (j) => `--b:${j[3]};--l1:${j[4]};--l2:${j[5]};--fs:${j[6]}`;
export const card = (j, i = 0) => `<figure class="gc" style="${est(j)};--a:${i * 90}ms"><div class="gc-c">${im('cena-' + j[2])}</div>${im('jogo-' + j[2], `Card do jogo ${j[0]} ${j[1]}, ${j[7]}, para cassino online`, `class="gc-p${voa(j[2])}"`)}<figcaption><div class="gc-n">${letra(j)}</div><div class="gc-r">${ic('jogar')}Jogue agora</div></figcaption></figure>`;
export const rec = (j) => `<figure class="rc" style="${est(j)}"><div class="rc-c">${im('cena-' + j[2])}</div>${im('jogo-' + j[2], `Card de recomendado do jogo ${j[0]} ${j[1]}`, `class="rc-p${voa(j[2])}"`)}<figcaption class="rc-t"><b>${letra(j)}</b><span class="bt-j">Jogue agora ${ic('dir')}</span></figcaption></figure>`;
export const CATS = [['Jackpots', 'magnata', '#0d2670', '#ffe27a', '#f6a50c'], ['Crash', 'aviao', '#3d060f', '#ffb3b3', '#e4123a'], ['Slots', 'leprechaun', '#07401d', '#eaff7a', '#5fd02c'], ['Novos', 'macaco', '#0a4a45', '#ffe27a', '#ff9d1f']];
export const G = X.game.map((g) => g[0]);
export const pega = (s) => X.game[G.findIndex((g) => g.includes(s))];
export const GAM = [
  ...[['tiger-10', 'Pacote Fortune Tiger', '10 giros'], ['dragon-50', 'Pacote Fortune Dragon', '50 giros'], ['rabbit-100', 'Pacote Fortune Rabbit', '100 giros'], ['cash-mania', 'Pacote Cash Mania', '80 giros'], ['ox-5', 'Pacote Fortune Ox', '5 giros']].map(([s, t, d]) => [0, pega(s), t, `${d}, item da loja de recompensas`]),
  ...[['erguendo', 'Rei campeão'], ['spaceman', 'Spaceman'], ['nba', 'Rodada da NBA'], ['natal', 'Natal da família Fortune'], ['cassino-rei.', 'Tesouro do rei']].map(([s, t]) => [1, pega(s), t, 'Carta de missão, com moldura em ouro']),
  ...[['hacksaw', 'Missão Hacksaw'], ['aviator', 'Missão Aviator'], ['roleta', 'Missão Roleta']].flatMap(([s, t]) => [1, 2, 3, 4, 5].map((n) => [2, pega(`${s}-nivel-${n}`), t, `Emblema do nível ${n} de 5`])),
];
export const JD = 'touro coelho segunda noite aviator familia nacoes fortuna voo lesortudo lefutebol crash mines roleta brasileirao betslip-copa betslip rodada slots chuva dados fichas football cashaviator'.split(' ');
export const NJ = 'Touro de Ouro|Coelho de Ouro|Segunda Dourada|Noite Dourada|Torneio Aviator|Torneio PGSoft|Torneio Liga das Nações|Rise of Fortuna|Voo Dourado|Le Sortudo|Le Futebol|Cashback Crash Games|Mines Supreme|Roleta de Ouro|Brasileirão na área|Betslip de Ouro Copa do Brasil|Betslip de Ouro|Cashback da rodada|Cashback nos slots|Chuva de Fichas Douradas|Dados Dourados|Cassino ao vivo|Football Studio|Cashback Aviator'.split('|');
export const CASA2 = [['b2-joga-2', 'Aviator Semanal, Joga Fácil'], ['big-boas-vindas', 'Boas-vindas, Big da Sorte'], ['b2-joga-4', 'Roleta 300K, Joga Fácil'], ['b2-big-3', 'Torneio Pragmatic Play, Big da Sorte'], ['joga-mines', 'Mines, Joga Fácil'], ['b2-big-1', 'Decole no Aviator, Big da Sorte'], ['b2-joga-5', 'Suba de nível, Joga Fácil'], ['big-pgsoft', 'Torneio PG Soft, Big da Sorte'], ['b2-joga-1', 'Suba com o Aviator, Joga Fácil'], ['b2-big-4', 'Roleta 300K, Big da Sorte'], ['joga-pagamento', 'Pagamento antecipado, Joga Fácil'], ['big-aviator', 'Torneio Aviator, Big da Sorte'], ['b2-joga-3', 'Torneio Pragmatic Play, Joga Fácil'], ['b2-big-5', 'Aumente seu cashback, Big da Sorte'], ['joga-pgsoft', 'Torneio PG Soft, Joga Fácil'], ['b2-big-2', 'Pagamento antecipado, Big da Sorte'], ['joga-boas-vindas', 'Boas-vindas, Joga Fácil'], ['big-mines', 'Mines, Big da Sorte']];
export const jdo = JD.map((k, i) => [k, NJ[i] + ', Jogo de Ouro']);
export const lp = (h) => `<button data-lupa>${h}</button>`;
export const ban = ([k, t]) => lp(im(k, `Banner de iGaming: ${t}`));
export const banX = X.banners.map((b) => lp(ex('banners', b, ALT[b[0]])));
export const NBAN = jdo.length + CASA2.length + banX.length;
export const POPN = { 'pop-segunda': 'Segunda Dourada', 'pop-tigre': 'Tigre Sortudo', 'pop-vip': 'Atendente VIP', 'pop-pgsoft': 'Torneio PGSoft', 'pop-bolao': 'Bolão de Ouro', 'pop-coelho': 'Coelho de Ouro', 'pop-placar': 'Placar de Ouro', 'pop-aovivo': 'Cassino ao vivo', 'pop-jackpot': 'Jackpot de Ouro', 'pop-touro': 'Touro de Ouro', 'pop-gates': 'Aniversário com giros', 'pop-missao': 'Missão de futebol', 'pop-lesortudo': 'Le Sortudo', 'pop-aviator': 'Torneio Aviator', 'pop-jornada': 'Jornada de Ouro', 'pop-noite': 'Noite Dourada', 'pop-libertadores': 'Betslip Libertadores', 'pop-mines': 'Mines Supreme', 'pop-missao2': 'Missão disponível', 'pop-rodada': 'Cashback da rodada', 'pop-nacoes': 'Liga das Nações', 'pop-betslip': 'Betslip de Ouro' };
export const MASC = [
  ['Raposa', 'Joga Fácil', '#c8400f', ['casa-raposa-1', 'pose-raposa-diagonal', 'pose-raposa-lado', 'pose-raposa-costas'], 'rosto-raposa'],
  ['Big', 'Big da Sorte', '#1f2f55', ['casa-big', 'pose-big-diagonal', 'pose-big-lado', 'pose-big-costas'], 'rosto-big'],
  ['Rei', 'Jogo de Ouro. Mascote da casa, com ajustes meus', '#0c5a35', ['pose-rei-frente', 'pose-rei-ladod', 'pose-rei-costas', 'pose-rei-ladoe'], 'rosto-rei'],
  ['Mascote', 'Sorte Demais', '#0b5d57', ['pose-sorte-1', 'pose-sorte-2', 'pose-sorte-3', 'pose-sorte-4'], 'rosto-sorte'],
];
export const LADO = ['de frente', 'na diagonal', 'de lado', 'de costas'], LADOS = [LADO, LADO, ['de frente', 'do lado direito', 'de costas', 'do lado esquerdo'], LADO];
// abertura: fundo, mascote, nome, altura relativa, animado (vídeo com o mesmo nome do mascote)
export const PNL = [['cena-macaco', 'vivo-sorte', 'Sorte Demais', .9, 1], ['bau', 'vivo-rei', 'Rei', 1.1, 1], ['missao', 'vivo-raposa', 'Raposa', 1.02, 1], ['dias', 'vivo-big', 'Big', 1.01, 1], ['cena-tigre', 'vivo-tigre', 'Tigre', 1.08, 1]];
export const POSES = [['pose-sorte-5', 'Comemorando a vitória'], ['pose-rei-futebol', 'Jaqueta de torcida'], ['pose-sorte-6', 'Dando risada'], ['pose-rei-explorador', 'Explorador em missão'], ['casa-raposa-2', 'Pronta para o jogo'], ['pose-rei-moletom', 'Ação com&nbsp;provedor']];
export const TIMES = [['flamengo', 'Flamengo'], ['palmeiras', 'Palmeiras'], ['corinthians', 'Corinthians'], ['gremio', 'Grêmio'], ['vasco', 'Vasco'], ['santos', 'Santos'], ['cruzeiro', 'Cruzeiro'], ['atletico-mg', 'Atlético-MG'], ['fluminense', 'Fluminense'], ['internacional', 'Internacional'], ['sao-paulo', 'São Paulo'], ['bahia', 'Bahia'], ['sport', 'Sport']];
export const CLB = [["inicio","Início"],["pontuacao","Pontuação"],["leaderboard","Leaderboard"],["loja","Loja"],["niveis","Níveis"]];
export const NIV = [['papel', 'Papel', '#6d6252'], ['ferro', 'Ferro', '#33363b'], ['bronze', 'Bronze', '#6d4027'], ['prata', 'Prata', '#5c6470'], ['ouro', 'Ouro', '#8a6414'], ['safira', 'Safira', '#173a8c'], ['esmeralda', 'Esmeralda', '#0d6040'], ['rubi', 'Rubi', '#8a1230'], ['diamante', 'Diamante', '#2f7ea6'], ['imperador', 'Imperador', '#14452f']];
export const ALTE = ['Menino de Ouro, com super odd de tênis', 'Le Bunny chegou, com giros grátis', 'promoção relâmpago no Aviator', 'jogos do dia', 'Torneio Liga das Nações', 'Coelho de Ouro, com cashback', 'missão Aviator com duas tarefas', 'giros extras com três ofertas'];
export const FAQ = [
  ['Quem faz os criativos?', 'João Alberto, designer. Já trabalhei dentro de um time de CRM de iGaming e desenho para casas do Brasil e de outros países.'],
  ['Que tipos de criativos você faz para bets e cassinos?', 'Mascotes, cards de jogos, banners, pop-ups, anúncios para mídia paga, widgets, emails de CRM e peças de gamificação, como missões, emblemas e programas de fidelidade.'],
  ['Você cria mascote para bet e casa de apostas?', 'Sim. Os mascotes da Joga Fácil, da Big da Sorte e da Sorte Demais que aparecem nesta página são meus. O personagem sai de frente, na diagonal, de lado e de costas, com as poses e roupas que as campanhas pedem, em fundo transparente para usar em banner, pop-up e email.'],
  ['Dá para animar o mascote?', 'Dá. A raposa que acena e o mascote que comemora nesta página são exemplos de animação curta em loop, pronta para usar no site, em pop-up ou em anúncio.'],
  ['Já tenho um mascote. Você faz novas poses e ajustes?', 'Faço. Foi assim com o Rei da Jogo de Ouro: a casa já tinha o personagem, e eu ajustei o visual e criei versões como os dez níveis do programa de fidelidade.'],
  ['O que é gamificação em iGaming?', 'É usar missões, emblemas, níveis e recompensas para dar ao jogador motivos para voltar à plataforma. No visual, isso vira carta de missão, emblema por nível, loja de recompensas, roleta e minijogo.'],
  ['O pop-up pode ter roleta, minijogo ou vários botões?', 'Pode. Os pop-ups interativos desta página giram, viram, abrem baú e mudam conforme o clique. Eu desenho a peça e o comportamento, e o time da casa liga os botões às regras da promoção.'],
  ['As peças seguem as regras de publicidade de apostas?', 'Sim. No Brasil, as peças levam a classificação 18+ e o aviso de jogo responsável exigidos pela regulamentação de publicidade de apostas. Em operações de outros países, sigo as regras do mercado de cada uma.'],
  ['Você atende operações fora do Brasil?', 'Sim. Trabalho de forma remota com operações do Brasil e de outros países.'],
  ['Você tem experiência com CRM de iGaming?', 'Sim. Atuei num time de CRM de iGaming, criando campanhas, emails, pop-ups e a gamificação do programa de fidelidade que aparece nesta página.'],
];
export const ZAP = 'https://wa.me/5581988780144?text=Oi%20Jo%C3%A3o!';

