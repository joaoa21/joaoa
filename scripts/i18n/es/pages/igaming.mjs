// Os textos do corpo da página ficam em src/igaming/espanhol.js, que o navegador também usa.
import { es } from '../../../../src/igaming/espanhol.js';
import { corpo } from '../../igaming.mjs';

const descricao = 'Mascotes, cards de jogos, banners, pop-ups animados, gamificação e emails para bets e cassinos online. Veja peças reais e fale com o designer.';
const descripcion = 'Mascotas, banners, pop-ups animados, gamificación y emails para casinos online y casas de apuestas. Mira piezas reales y habla con el diseñador.';

export default {
  pt: 'projetos/igaming/index.html',
  out: 'es/proyectos/igaming/index.html',
  ptUrl: '/projetos/igaming/',
  url: '/es/proyectos/igaming/',
  // Iguais em espanhol: níveis, rótulos e alts só com nomes de jogos e marcas.
  keep: [
    'Big, Big da Sorte', 'Grêmio', 'Atlético-MG', 'São Paulo',
    'Recomendados', 'Papel', 'Esmeralda', 'Diamante', 'Emails de CRM', 'Anterior',
    'Aviator Semanal, Joga Fácil', 'Mines, Joga Fácil', 'Rise of Fortuna, Jogo de Ouro', 'Cashback Crash Games, Jogo de Ouro', 'Mines, Big da Sorte',
    'Mines Supreme, Jogo de Ouro', 'Football Studio, Jogo de Ouro', 'Cashback Aviator, Jogo de Ouro',
  ].flatMap((t) => [t, `Banner de iGaming: ${t}`]),
  dict: {
    'Criativos para iGaming, Bet e Cassino | João Alberto': 'Creativos para iGaming, casinos y apuestas | João Alberto',
    [descricao]: descripcion,
    'Banners de iGaming criados por João Alberto': 'Banners de iGaming creados por João Alberto',
    ...corpo(es),
  },
  jsonDict: { 'Criativos para iGaming | João Alberto': 'Creativos para iGaming | João Alberto', [descricao]: descripcion },
};
