// Versões menores de cada imagem e a largura em que cada família aparece na página.
// No celular a largura declarada é uns 70% da real: numa tela 3x, 2x já é nítido e baixa metade.
const LARGURAS = [160, 360, 540, 800];
export const menores = (largura) => LARGURAS.filter((w) => w < largura * .85);

const FAMILIAS = [
  [/^jogo-/, '120px', '322px'],
  [/^cena-/, '170px', '330px'],
  [/^(rei-|time-)/, '120px', '270px'],
  [/^(pop-|gamificacao)/, '180px', '380px'],
  [/^(pose-|casa-)/, '120px', '280px'],
  [/^(anuncio|email)/, '185px', '380px'],
  [/^widget/, '225px', '500px'],
  [/^clube-/, '(max-width: 767px) 215px, 460px', '860px'],
  [/^(bau-|emblema-|rosto-)/, '100px', '192px'],
];
export const srcset = (url, largura, sizes) => {
  const ws = menores(largura || 0);
  if (!ws.length) return '';
  const nome = url.split('/').pop(), [, tel, pc] = FAMILIAS.find(([r]) => r.test(nome)) || [0, '(max-width: 767px) 65vw, 460px', '785px'];
  const s = sizes || (tel.startsWith('(') ? `${tel.replace(', ', ', (max-width: 1000px) ')}, ${pc}` : `(max-width: 1000px) ${tel}, ${pc}`);
  return `srcset="${ws.map((w) => `${url.replace('.webp', `-w${w}.webp`)} ${w}w`).join(', ')}, ${url} ${largura}w" sizes="${s}" `;
};
