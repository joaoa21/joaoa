/* Supermercado O Cestão: o João fez a marca e as campanhas. Email de conceito que leva para a caixa
   de entrada o encarte real "Quinta e sexta do Hortifruti" (produtos, preços e datas do encarte). */
import { botao, colunas, documento, foto, linha, rodape, texto } from '../pecas.mjs';

const SITE = '#';
export const brand = { slug: 'cestao', name: 'O Cestão', kind: 'client', site: SITE };
const F = "'Montserrat', Helvetica, Arial, sans-serif";
const C = { verde: '#4f8a2b', escuro: '#1d3d17', laranja: '#e9ab43', branco: '#ffffff', suave: '#56664e', fundo: '#eef3e6' };
const ESCURO = `
    .dm-bg { background: #10200d !important; }
    .dm-muted { color: #b9c9ae !important; }`;

export const emails = [{
  id: 'hortifruti', type: 'promo',
  copy: {
    pt: {
      subject: 'Quinta e sexta do Hortifruti: melancia a R$ 1,59 o quilo', preheader: 'Abacate, mamão, maracujá e mais, com preço de encarte em 7 e 8 de março.',
      alt: 'Quinta e sexta do Hortifruti, no Supermercado O Cestão.', titulo: 'Chegou fresquinho. E mais barato.', texto: 'Ofertas válidas em 7 e 8 de março, enquanto durar o estoque.', de: 'de', kg: 'kg',
      itens: [['abacate', 'Abacate', '6,99', '5', ',59'], ['mamao', 'Mamão formosa', '3,39', '2', ',19'], ['maracuja', 'Maracujá', '9,99', '7', ',99'], ['banana', 'Banana comprida', '8,39', '6', ',89'], ['melancia', 'Melancia', '2,29', '1', ',59'], ['melao', 'Melão espanhol', '2,99', '2', ',49']],
      cta: 'Ver o encarte completo', semana: 'A semana inteira tem oferta', dias: [['carne', 'Segunda e terça', 'da Carne', 'Capa da campanha Segunda e Terça da Carne'], ['baratissimo', 'Fim de semana', 'Baratíssimo', 'Capa da campanha Fim de Semana Baratíssimo']],
      semanaTexto: 'Carne no começo da semana, hortifruti na quinta e na sexta, e a casa inteira no fim de semana.',
      rodape: ['Supermercado O Cestão', 'Você recebeu este email porque se cadastrou para receber as nossas ofertas.'],
    },
    en: {
      subject: 'Fresh Produce Days: watermelon at R$ 1.59 a kilo', preheader: 'Avocado, papaya, passion fruit and more at flyer prices, on March 7 and 8.',
      alt: 'Quinta e sexta do Hortifruti: Thursday and Friday fresh produce offers at Supermercado O Cestão.', titulo: 'Freshly arrived. And cheaper.', texto: 'Offers valid on March 7 and 8, while stocks last.', de: 'was', kg: 'kg',
      itens: [['abacate', 'Avocado', '6.99', '5', '.59'], ['mamao', 'Papaya', '3.39', '2', '.19'], ['maracuja', 'Passion fruit', '9.99', '7', '.99'], ['banana', 'Plantain', '8.39', '6', '.89'], ['melancia', 'Watermelon', '2.29', '1', '.59'], ['melao', 'Honeydew melon', '2.99', '2', '.49']],
      cta: 'See the full flyer', semana: 'Offers all week long', dias: [['carne', 'Monday and Tuesday', 'Meat days', 'Cover of the Monday and Tuesday meat campaign'], ['baratissimo', 'Weekend', 'Super savings', 'Cover of the weekend savings campaign']],
      semanaTexto: 'Meat early in the week, fresh produce on Thursday and Friday, and the whole house at the weekend.',
      rodape: ['Supermercado O Cestão', 'You are receiving this email because you signed up for our offers.'],
    },
    es: {
      subject: 'Jueves y viernes de frutas y verduras: sandía a R$ 1,59 el kilo', preheader: 'Aguacate, papaya, maracuyá y más, a precio de folleto, el 7 y 8 de marzo.',
      alt: 'Quinta e sexta do Hortifruti: ofertas de frutas y verduras de jueves y viernes en el Supermercado O Cestão.', titulo: 'Llegó fresco. Y más barato.', texto: 'Ofertas válidas el 7 y 8 de marzo, hasta agotar existencias.', de: 'antes', kg: 'kg',
      itens: [['abacate', 'Aguacate', '6,99', '5', ',59'], ['mamao', 'Papaya', '3,39', '2', ',19'], ['maracuja', 'Maracuyá', '9,99', '7', ',99'], ['banana', 'Plátano macho', '8,39', '6', ',89'], ['melancia', 'Sandía', '2,29', '1', ',59'], ['melao', 'Melón', '2,99', '2', ',49']],
      cta: 'Ver el folleto completo', semana: 'Hay ofertas toda la semana', dias: [['carne', 'Lunes y martes', 'de Carnes', 'Portada de la campaña de carnes de lunes y martes'], ['baratissimo', 'Fin de semana', 'baratísimo', 'Portada de la campaña de ofertas de fin de semana']],
      semanaTexto: 'Carnes al comienzo de la semana, frutas y verduras el jueves y el viernes, y toda la casa el fin de semana.',
      rodape: ['Supermercado O Cestão', 'Recibes este email porque te registraste para recibir nuestras ofertas.'],
    },
  },
}];

export function build(e, lang, a) {
  const c = e.copy[lang];
  const item = (x) => foto({ src: `${a}/${x[0]}.jpg`, w: 176, h: 150, alt: x[1] })
    + `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td bgcolor="${C.laranja}" align="center" style="background:${C.laranja};border-radius:8px 8px 0 0;padding:7px 4px;font-family:${F};font-size:14px;line-height:18px;font-weight:700;color:${C.escuro};">${x[1]}</td></tr><tr><td bgcolor="${C.verde}" align="center" style="background:${C.verde};border-radius:0 0 8px 8px;padding:8px 4px 10px;font-family:${F};color:#ffffff;"><span style="font-size:12px;line-height:16px;font-weight:600;">${c.de} <span style="text-decoration:line-through;">R$ ${x[2]}</span></span><br><span style="font-size:14px;font-weight:700;">R$ </span><span style="font-size:40px;line-height:42px;font-weight:800;letter-spacing:-2px;">${x[3]}</span><span style="font-size:18px;font-weight:800;">${x[4]}</span><span style="font-size:12px;font-weight:700;"> ${c.kg}</span></td></tr></table>`;
  // no celular as frutas ficam em duas por linha
  const grade = `<div style="font-size:0;text-align:center;">${c.itens.map((x) => `<!--[if mso]><table role="presentation" align="left" width="184" cellpadding="0" cellspacing="0"><tr><td><![endif]--><div class="ce-item" style="display:inline-block;width:184px;vertical-align:top;"><div style="padding:0 6px 26px;">${item(x)}</div></div><!--[if mso]></td></tr></table><![endif]-->`).join('')}</div>`;
  return documento({
    lang, copy: c, bg: C.fundo, dark: ESCURO, fontes: 'family=Montserrat:wght@400;600;700;800',
    css: '@media only screen and (max-width: 620px) { .ce-item { width: 50% !important; } .ce-dia { display: inline-block !important; width: 48% !important; padding: 0 !important; } .ce-txt { display: block !important; width: 100% !important; padding: 0 0 20px !important; } .ce-dia + .ce-dia { margin-left: 3% !important; } }',
    linhas: [
      linha(foto({ src: `${a}/topo.jpg`, h: 252, alt: c.alt }), { bg: C.verde }),
      linha(texto(c.titulo, { tag: 'h1', f: F, s: 38, lh: 44, w: 800, ls: -1, c: C.escuro, mb: 10, cls: 'h1' }) + texto(c.texto, { f: F, s: 16, lh: 24, c: C.suave }), { bg: C.branco, pad: '24px 40px 28px', align: 'center', cls: 'px' }),
      linha(grade, { bg: C.branco, pad: '0 24px' }),
      linha(botao({ href: SITE, label: c.cta, bg: C.escuro, color: '#ffffff', radius: 10, font: F }), { bg: C.branco, pad: '4px 40px 44px', align: 'center', cls: 'px' }),
      linha(colunas([
        { w: '34%', cls: 'ce-txt', valign: 'middle', pad: '0 16px 20px 0', html: texto(c.semana, { tag: 'h2', f: F, s: 24, lh: 30, w: 800, c: C.branco, mb: 10 }) + texto(c.semanaTexto, { f: F, s: 15, lh: 23, c: '#e6f1da' }) },
        ...c.dias.map((d) => ({ w: '33%', fixa: true, cls: 'ce-dia', pad: '0 0 0 12px', html: foto({ src: `${a}/${d[0]}.jpg`, w: 172, h: 215, alt: d[3], raio: '8px' }) + texto(`**${d[1]}** ${d[2]}`, { f: F, s: 14, lh: 20, c: C.branco }).replace('margin:0 0 0px', 'margin:10px 0 16px') })),
      ]), { bg: C.verde, pad: '36px 40px 24px', cls: 'px' }),
      rodape(lang, { f: F, c: C.suave, linhas: c.rodape }),
    ],
  });
}
