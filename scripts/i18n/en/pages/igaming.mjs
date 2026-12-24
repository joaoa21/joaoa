// Os textos do corpo da página ficam em src/igaming/ingles.js, que o navegador também usa.
import { en } from '../../../../src/igaming/ingles.js';
import { corpo } from '../../igaming.mjs';

const descricao = 'Mascotes, cards de jogos, banners, pop-ups animados, gamificação e emails para bets e cassinos online. Veja peças reais e fale com o designer.';
const description = 'Mascots, game cards, banners, animated pop-ups, gamification and emails for betting and online casino brands. See real pieces and talk to the designer.';

export default {
  pt: 'projetos/igaming/index.html',
  out: 'en/projects/igaming/index.html',
  ptUrl: '/projetos/igaming/',
  url: '/en/projects/igaming/',
  keep: ['Big, Big da Sorte', 'Grêmio', 'Atlético-MG', 'São Paulo'],
  dict: {
    'Criativos para iGaming, Bet e Cassino | João Alberto': 'iGaming Creatives for Betting and Casino | João Alberto',
    [descricao]: description,
    'Banners de iGaming criados por João Alberto': 'iGaming banners created by João Alberto',
    ...corpo(en),
  },
  jsonDict: { 'Criativos para iGaming | João Alberto': 'iGaming Creatives | João Alberto', [descricao]: description },
};
