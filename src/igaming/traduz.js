// Tradutor da página de iGaming: o mapa de cada idioma (ingles.js, espanhol.js) mais os padrões
// abaixo, para os textos montados com nome de jogo, casa, número ou nível.
// Cada idioma passa a sua frase para cada padrão, na mesma chave.
const PADROES = [
  ['verBanners', /^Ver os (\d+) banners$/],
  ['cardJogo', /^Card do jogo (.+), (.+), para cassino online$/],
  ['cardRecomendado', /^Card de recomendado do jogo (.+)$/],
  ['cardCategoria', /^Card da categoria (.+)$/],
  ['pacote', /^Pacote ([^:]+)$/],
  ['itemGiros', /^(\d+) giros, item da loja de recompensas$/],
  ['emblema', /^Emblema do nível (\d) de 5$/],
  ['telaClube', /^Clube de Ouro, tela (.+)$/],
  ['mascoteNivel', /^Mascote no nível (.+) do programa de fidelidade$/],
  ['mascote3d', /^Mascote do (.+) em 3D$/],
  ['mascoteTime', /^Mascote do (.+)$/],
  ['verLado', /^Ver ((?:de|do|na) .+)$/],
  ['mascoteLado', /^(?:(Raposa|Big|Rei), mascote|Mascote) da ([^,]+), (.+)$/],
  ['umGol', /^(Menos|Mais) um gol para (.+)$/],
  ['golsDo', /^Gols do (.+)$/],
  ['ganhou', /^Você ganhou (\d+) giros!$/],
  ['achou', /^Achou (\d+) giros!$/],
  ['quero', /^Quero (\d+) giros$/],
  ['palpite', /^Enviar palpite (.+)$/],
  ['dia', /^Dia (\d)$/],
];

export function tradutor(mapa, frases) {
  const t = (texto) => {
    const s = texto.replace(/&nbsp;|\s+/g, ' ').trim();
    if (mapa[s] !== undefined) return mapa[s];
    for (const [chave, re] of PADROES) { const m = s.match(re); if (m) return frases[chave](...m.slice(1)); }
    // "tipo: nome" e "nome, casa"
    const par = s.match(/^([^:]+): (.+)$/);
    if (par && (t(par[1]) !== par[1] || t(par[2]) !== par[2])) return `${t(par[1])}: ${t(par[2])}`;
    const casa = s.match(/^(.+), (Joga Fácil|Big da Sorte|Jogo de Ouro|Jogo de Ouro\. Mascote da casa, com ajustes meus)$/);
    if (casa) return `${t(casa[1])}, ${t(casa[2])}`;
    return texto;
  };
  return t;
}
