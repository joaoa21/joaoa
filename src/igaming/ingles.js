// Versão em inglês da página de iGaming: usada no build (scripts/i18n/pages/igaming.mjs)
// e no navegador, para o que o cliente.js monta. Texto novo em português entra aqui.
import { ALT_EN } from './alt-ingles.js';

const MAPA = {
  // abertura e títulos
  'para iGaming': 'for iGaming', 'Criativos': 'Creatives',
  'Mascotes, cards de jogos, banners, pop-ups e gamificação para bets e cassinos online': 'Mascots, game cards, banners, pop-ups and gamification for betting and online casino brands',
  'Pedir uma peça': 'Request a piece',
  'Cards de jogos para cassino online': 'Game cards for online casinos',
  'Cenário próprio, personagem saindo da moldura e letreiro que se lê no celular, em três formatos de card.': 'Custom scenes, characters breaking out of the frame and lettering that reads on mobile, in three formats.',
  'Mais jogados': 'Most played', 'Recomendados': 'Recommended', 'Categorias': 'Categories', 'Novos': 'New',
  'Gamificação para bets e cassinos': 'Gamification for betting and casinos',
  'Missões, emblemas, loja de giros e níveis: recompensas que dão ao jogador um motivo para voltar.': 'Missions, badges, a spin store and levels: rewards that give players a reason to come back.',
  'Elementos de gamificação, use as setas do teclado': 'Gamification pieces, use the arrow keys', 'Tipo de peça': 'Piece type',
  'Pacotes de giros': 'Spin packs', 'Cartas de missão': 'Mission cards', 'Emblemas': 'Badges',
  'Roleta, baú do tesouro e raspadinha': 'Prize wheel, treasure chest and scratch card',
  'Clube de Ouro': 'Clube de Ouro (Gold Club)',
  'Programa de fidelidade com dez níveis, pontuação, leaderboard e loja de recompensas. Dá para abrir e navegar.': 'A loyalty program with ten levels, points, a leaderboard and a rewards store. Open it and look around.',
  'Abrir o Clube de Ouro': 'Open Clube de Ouro', 'Telas do Clube de Ouro': 'Clube de Ouro screens',
  'Início': 'Home', 'Pontuação': 'Points', 'Loja': 'Store', 'Níveis': 'Levels', 'Leaderboard': 'Leaderboard',
  'Níveis de fidelidade para clube VIP': 'Loyalty levels for VIP clubs',
  'O mesmo personagem sobe de papel a imperador. Cada nível tem cor, armadura e presença próprias.': 'The same character climbs from paper to emperor. Each level has its own color, armor and presence.',
  'Papel': 'Paper', 'Ferro': 'Iron', 'Bronze': 'Bronze', 'Prata': 'Silver', 'Ouro': 'Gold', 'Safira': 'Sapphire', 'Esmeralda': 'Emerald', 'Rubi': 'Ruby', 'Diamante': 'Diamond', 'Imperador': 'Emperor',
  'Banners para bet e cassino online': 'Banners for betting and online casinos',
  'Torneio, cashback, lançamento de jogo e rodada de futebol, com 18+ e jogo responsável já no desenho.': 'Tournaments, cashback, game launches and football matchdays, with 18+ and responsible gaming built in.',
  'Recolher': 'Show less',
  'Pop-ups para cassino online': 'Pop-ups for online casinos',
  'Sete pop-ups interativos com peças das campanhas, para o jogador participar em vez de só fechar.': 'Seven interactive pop-ups built from campaign pieces, so players join in instead of just closing them.',
  'Pop-ups de campanha': 'Campaign pop-ups',
  'Mascotes para iGaming e bets': 'Mascots for iGaming and betting',
  'Um personagem para o ano inteiro: de frente, de lado, de costas, com outra roupa, comemorando e em movimento.': 'One character for the whole year: front, side and back views, new outfits, celebrating and in motion.',
  'Raposa acenando': 'Fox waving', 'Comemoração da Sorte Demais': 'Sorte Demais celebration',
  'Comemorando a vitória': 'Celebrating a win', 'Jaqueta de torcida': 'Supporter jacket', 'Dando risada': 'Laughing', 'Explorador em missão': 'Explorer on a mission', 'Pronta para o jogo': 'Ready to play', 'Ação com provedor': 'Provider campaign',
  'Mascotes de times de futebol': 'Football club mascots',
  'Os mascotes de 13 clubes do Brasileirão em 3D, no mesmo estilo, para a casa falar com cada torcida.': 'The mascots of 13 Brazilian league clubs in 3D, in one style, so the brand can speak to every fan base.',
  'Anúncios, widgets e emails de CRM': 'Ads, widgets and CRM emails',
  'O que leva o jogador até a casa e o que o traz de volta.': 'What brings players in, and what brings them back.',
  'Anúncios de tráfego pago': 'Paid media ads', 'Emails de CRM': 'CRM emails', 'Widgets': 'Widgets',
  'Perguntas frequentes': 'FAQ',
  // perguntas
  'Quem faz os criativos?': 'Who makes the creatives?',
  'João Alberto, designer. Já trabalhei dentro de um time de CRM de iGaming e desenho para casas do Brasil e de outros países.': 'João Alberto, a designer. I have worked inside an iGaming CRM team and design for operators in Brazil and other countries.',
  'Que tipos de criativos você faz para bets e cassinos?': 'What kinds of creatives do you make for betting and casino brands?',
  'Mascotes, cards de jogos, banners, pop-ups, anúncios para mídia paga, widgets, emails de CRM e peças de gamificação, como missões, emblemas e programas de fidelidade.': 'Mascots, game cards, banners, pop-ups, paid media ads, widgets, CRM emails and gamification pieces such as missions, badges and loyalty programs.',
  'Você cria mascote para bet e casa de apostas?': 'Do you create mascots for betting and iGaming brands?',
  'Sim. Os mascotes da Joga Fácil, da Big da Sorte e da Sorte Demais que aparecem nesta página são meus. O personagem sai de frente, na diagonal, de lado e de costas, com as poses e roupas que as campanhas pedem, em fundo transparente para usar em banner, pop-up e email.': 'Yes. The Joga Fácil, Big da Sorte and Sorte Demais mascots on this page are mine. Each character comes in front, three-quarter, side and back views, with the poses and outfits your campaigns need, on a transparent background for banners, pop-ups and emails.',
  'Dá para animar o mascote?': 'Can the mascot be animated?',
  'Dá. A raposa que acena e o mascote que comemora nesta página são exemplos de animação curta em loop, pronta para usar no site, em pop-up ou em anúncio.': 'Yes. The waving fox and the celebrating mascot on this page are examples of short looping animations, ready for a website, a pop-up or an ad.',
  'Já tenho um mascote. Você faz novas poses e ajustes?': 'I already have a mascot. Can you make new poses and adjustments?',
  'Faço. Foi assim com o Rei da Jogo de Ouro: a casa já tinha o personagem, e eu ajustei o visual e criei versões como os dez níveis do programa de fidelidade.': 'Yes. That was the case with the King from Jogo de Ouro: the brand already had the character, and I refined the look and created versions such as the ten loyalty program levels.',
  'O que é gamificação em iGaming?': 'What is gamification in iGaming?',
  'É usar missões, emblemas, níveis e recompensas para dar ao jogador motivos para voltar à plataforma. No visual, isso vira carta de missão, emblema por nível, loja de recompensas, roleta e minijogo.': 'It means using missions, badges, levels and rewards to give players reasons to return to the platform. Visually, that becomes mission cards, level badges, a rewards store, prize wheels and mini games.',
  'O pop-up pode ter roleta, minijogo ou vários botões?': 'Can a pop-up have a prize wheel, a mini game or several buttons?',
  'Pode. Os pop-ups interativos desta página giram, viram, abrem baú e mudam conforme o clique. Eu desenho a peça e o comportamento, e o time da casa liga os botões às regras da promoção.': 'Yes. The interactive pop-ups on this page spin, flip, open chests and change with each click. I design the piece and its behavior, and your team connects the buttons to the promotion rules.',
  'As peças seguem as regras de publicidade de apostas?': 'Do the pieces follow gambling advertising rules?',
  'Sim. No Brasil, as peças levam a classificação 18+ e o aviso de jogo responsável exigidos pela regulamentação de publicidade de apostas. Em operações de outros países, sigo as regras do mercado de cada uma.': "Yes. In Brazil, the pieces carry the 18+ rating and the responsible gaming notice required by gambling advertising regulations. For operators in other countries, I follow each market's rules.",
  'Você atende operações fora do Brasil?': 'Do you work with operators outside Brazil?',
  'Sim. Trabalho de forma remota com operações do Brasil e de outros países.': 'Yes. I work remotely with operators in Brazil and other countries.',
  'Você tem experiência com CRM de iGaming?': 'Do you have iGaming CRM experience?',
  'Sim. Atuei num time de CRM de iGaming, criando campanhas, emails, pop-ups e a gamificação do programa de fidelidade que aparece nesta página.': 'Yes. I worked on an iGaming CRM team, creating campaigns, emails, pop-ups and the loyalty program gamification shown on this page.',
  // controles
  'Anterior': 'Previous', 'Próximo': 'Next', 'Próxima': 'Next', 'Mascote anterior': 'Previous mascot', 'Próximo mascote': 'Next mascot', 'Pausar': 'Pause', 'Passar automaticamente': 'Play automatically', 'Pausar banners': 'Pause banners', 'Passar banners automaticamente': 'Play banners automatically', 'Fechar': 'Close', 'Fechar pop-up': 'Close pop-up', 'Peça ampliada': 'Enlarged piece', 'Abrir de novo': 'Open again',
  // jogos e gamificação
  'Voe no': 'Fly with', 'Voe no Aviator': 'Aviator', 'Jogue agora': 'Play now',
  'Carta de missão, com moldura em ouro': 'Mission card with a gold frame', 'Rei campeão': 'Champion king', 'Rodada da NBA': 'NBA round', 'Natal da família Fortune': 'Fortune family Christmas', 'Tesouro do rei': "King's treasure", 'Missão Hacksaw': 'Hacksaw mission', 'Missão Aviator': 'Aviator mission', 'Missão Roleta': 'Roulette mission',
  // campanhas
  'Banner de iGaming': 'iGaming banner', 'Pop-up de cassino': 'Casino pop-up', 'Email de CRM para iGaming': 'iGaming CRM email', 'Mascote animado': 'Animated mascot', 'Pose de mascote para iGaming': 'iGaming mascot pose',
  'Aviator Semanal': 'Weekly Aviator', 'Boas-vindas': 'Welcome', 'Roleta 300K': '300K Roulette', 'Torneio Pragmatic Play': 'Pragmatic Play Tournament', 'Decole no Aviator': 'Take off with Aviator', 'Suba de nível': 'Level up', 'Torneio PG Soft': 'PG Soft Tournament', 'Suba com o Aviator': 'Climb with Aviator', 'Pagamento antecipado': 'Early payout', 'Torneio Aviator': 'Aviator Tournament', 'Aumente seu cashback': 'Boost your cashback',
  'Touro de Ouro': 'Golden Ox', 'Coelho de Ouro': 'Golden Rabbit', 'Segunda Dourada': 'Golden Monday', 'Noite Dourada': 'Golden Night', 'Torneio PGSoft': 'PGSoft Tournament', 'Torneio Liga das Nações': 'Nations League Tournament', 'Voo Dourado': 'Golden Flight', 'Le Sortudo': 'Le Sortudo (Lucky One)', 'Le Futebol': 'Le Futebol (Football)', 'Roleta de Ouro': 'Gold Wheel', 'Brasileirão na área': 'The Brazilian league is on', 'Betslip de Ouro Copa do Brasil': 'Gold Betslip Copa do Brasil', 'Betslip de Ouro': 'Gold Betslip', 'Cashback da rodada': 'Matchday cashback', 'Cashback nos slots': 'Cashback on slots', 'Chuva de Fichas Douradas': 'Golden Chip Rain', 'Dados Dourados': 'Golden Dice', 'Cassino ao vivo': 'Live casino',
  'Tigre Sortudo': 'Lucky Tiger', 'Atendente VIP': 'VIP host', 'Bolão de Ouro': 'Gold Pool', 'Placar de Ouro': 'Gold Score', 'Jackpot de Ouro': 'Gold Jackpot', 'Aniversário com giros': 'Birthday with spins', 'Missão de futebol': 'Football mission', 'Jornada de Ouro': 'Gold Journey', 'Missão disponível': 'Mission available', 'Liga das Nações': 'Nations League',
  'Menino de Ouro, com super odd de tênis': 'Menino de Ouro (Golden Boy), with boosted tennis odds', 'Le Bunny chegou, com giros grátis': 'Le Bunny is here, with free spins', 'promoção relâmpago no Aviator': 'Aviator flash promotion', 'jogos do dia': "the day's matches", 'Coelho de Ouro, com cashback': 'Golden Rabbit, with cashback', 'missão Aviator com duas tarefas': 'Aviator mission with two tasks', 'giros extras com três ofertas': 'extra spins with three offers',
  // mascotes
  'Raposa': 'Fox', 'Rei': 'King', 'Mascote': 'Mascot', 'Jogo de Ouro. Mascote da casa, com ajustes meus': 'Jogo de Ouro. Existing brand mascot, refined by me',
  'de frente': 'front view', 'na diagonal': 'three-quarter view', 'de lado': 'side view', 'de costas': 'back view', 'do lado direito': 'right side view', 'do lado esquerdo': 'left side view',
  // minijogos
  'Jogue com responsabilidade': 'Play responsibly', 'Roleta diária': 'Daily wheel', 'Roleta': 'Gold', 'de Ouro': 'Wheel', 'Roleta de prêmios': 'Prize wheel', 'Girar a roleta': 'Spin the wheel', 'Usar agora': 'Use now', 'Girar de novo': 'Spin again', 'Giros liberados': 'Spins unlocked',
  'Baú do tesouro': 'Treasure chest', 'Tesouro do Rei de Bronze': 'Bronze King Treasure', 'Abrir baú': 'Open chest', 'Escolha um baú': 'Pick a chest', 'Resgatar': 'Claim', 'Jogar de novo': 'Play again', 'Resgatado': 'Claimed',
  'Raspadinha do Tigre': 'Tiger scratch card', 'Raspadinha': 'Tiger', 'do Tigre': 'Scratch', 'Você ganhou': 'You won', 'giros': 'spins', 'Área para raspar': 'Scratch area', 'Raspar tudo': 'Reveal all', 'Usar 10 giros': 'Use 10 spins', 'Raspar outra': 'Scratch another', 'RASPE AQUI': 'SCRATCH',
  // pop-ups
  'Missão com progresso': 'Mission with progress', 'Missão': 'Fox', 'da Raposa': 'Mission', 'Três passos para liberar o pacote': 'Three steps to unlock the pack', 'Entre três dias seguidos': 'Log in three days in a row', 'Jogue 20 rodadas no Aviator': 'Play 20 rounds of Aviator', 'Complete seu perfil': 'Complete your profile', 'Ativar missão': 'Start mission', 'Agora não': 'Not now', 'Em andamento': 'In progress', 'Outra missão': 'Another mission',
  'Escolha de pacote': 'Pack selection', 'Escolha seu': 'Choose your', 'pacote': 'pack', 'Ver regras': 'See rules', 'Depois': 'Later', 'Válido por 24 horas': 'Valid for 24 hours', 'Um pacote por conta': 'One pack per account', 'Pacote ativado': 'Pack activated',
  'Carta que vira': 'Flip card', 'Virar a carta': 'Flip the card', 'Frente do pop-up Noite Dourada': 'Front of the Golden Night pop-up', 'Verso do pop-up, com as regras': 'Back of the pop-up, with the rules',
  'Palpite do jogo': 'Match prediction', 'Palpite enviado': 'Prediction sent',
  'Oferta relâmpago': 'Flash offer', 'Rodada': 'Flash', 'relâmpago': 'spins', 'Tempo para a oferta acabar': 'Time left for the offer', 'min': 'min', 'seg': 'sec', 'Quero meus 30 giros': 'Get my 30 spins', 'Giros garantidos': 'Spins secured',
  'Sequência de sete dias': 'Seven-day streak', 'Sete dias': 'Seven days', 'com o Big': 'with Big', 'Entre todo dia e leve o pacote no fim': 'Log in every day and take the pack at the end', 'Resgatar o dia 4': 'Claim day 4', '10 giros na conta. Amanhã tem mais!': '10 spins added. More tomorrow!', 'Ver de novo': 'See again',
  'Convite VIP': 'VIP invite', 'Agora você é': 'You are now', 'Seu atendente já está à disposição': 'Your host is ready to help', 'Falar com atendente': 'Talk to my host', 'Ver benefícios': 'See benefits', 'Esconder benefícios': 'Hide benefits', 'Atendimento personalizado': 'Personal support', 'Missões exclusivas': 'Exclusive missions', 'Condições por nível': 'Perks by level', 'Chamando o atendente': 'Calling your host',
};

const REGRAS = [
  [/^Ver os (\d+) banners$/, (_, n) => `See all ${n} banners`],
  [/^Card do jogo (.+), (.+), para cassino online$/, (_, j, p) => `${en(j)} game card, ${p}, for online casinos`],
  [/^Card de recomendado do jogo (.+)$/, (_, j) => `Recommended game card: ${en(j)}`],
  [/^Card da categoria (.+)$/, (_, c) => `${en(c)} category card`],
  [/^Pacote (.+)$/, (_, j) => (j.includes(':') ? null : `${j} pack`)],
  [/^(\d+) giros, item da loja de recompensas$/, (_, n) => `${n} spins, rewards store item`],
  [/^Emblema do nível (\d) de 5$/, (_, n) => `Level ${n} of 5 badge`],
  [/^Clube de Ouro, tela (.+)$/, (_, t) => `Clube de Ouro, ${en(t)} screen`],
  [/^Mascote no nível (.+) do programa de fidelidade$/, (_, n) => `Mascot at the ${en(n)} level of the loyalty program`],
  [/^Mascote do (.+) em 3D$/, (_, t) => `${t} mascot in 3D`],
  [/^Mascote do (.+)$/, (_, t) => `${t} mascot`],
  [/^Ver (de|do|na) (.+)$/, (_, a, l) => `See the ${en(a + ' ' + l)}`],
  [/^(?:(Raposa|Big|Rei), mascote|Mascote) da ([^,]+), (.+)$/, (_, n, c, l) => `${n ? en(n) + ', ' : ''}${c} mascot, ${en(l)}`],
  [/^(Menos|Mais) um gol para (.+)$/, (_, m, t) => `One goal ${m === 'Mais' ? 'more' : 'less'} for ${t}`],
  [/^Gols do (.+)$/, (_, t) => `${t} goals`],
  [/^Você ganhou (\d+) giros!$/, (_, n) => `You won ${n} spins!`],
  [/^Achou (\d+) giros!$/, (_, n) => `You found ${n} spins!`],
  [/^Quero (\d+) giros$/, (_, n) => `Get ${n} spins`],
  [/^Enviar palpite (.+)$/, (_, p) => `Send prediction ${p}`],
  [/^Dia (\d)$/, (_, n) => `Day ${n}`],
  // "tipo: nome" e "nome, casa"
  [/^([^:]+): (.+)$/, (t, a, b) => (en(a) === a && en(b) === b ? null : `${en(a)}: ${en(b)}`)],
  [/^(.+), (Joga Fácil|Big da Sorte|Jogo de Ouro|Jogo de Ouro\. Mascote da casa, com ajustes meus)$/, (_, n, c) => `${en(n)}, ${en(c)}`],
];

export function en(texto) {
  const t = texto.replace(/&nbsp;|\s+/g, ' ').trim(), pronto = MAPA[t] ?? ALT_EN[t];
  if (pronto !== undefined) return pronto;
  for (const [r, f] of REGRAS) { const m = t.match(r), v = m && f(...m); if (v) return v; }
  return texto;
}
