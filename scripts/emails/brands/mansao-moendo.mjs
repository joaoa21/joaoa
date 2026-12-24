/* Mansão Moendo na Ladeira (day use no Carnaval de Olinda 2027): o João fez o site. Email de
   conceito, com as ilustrações do site. Datas, preços e o que está incluso são os do site. */
import { botao, colunas, documento, foto, linha, rodape, tabela, texto } from '../pecas.mjs';

const SITE = 'https://joaoa.com.br/projetos/sites/mansao-moendo/';
export const brand = { slug: 'mansao-moendo', name: 'Mansão Moendo', kind: 'client', site: SITE };
const L = "'Lilita One', 'Arial Black', Arial, sans-serif";
const F = "'Figtree', Helvetica, Arial, sans-serif";
const C = { lar: '#f8a30e', azul: '#1c3fa8', azulE: '#122a7a', verm: '#c9270f', creme: '#fff4dc', tinta: '#12204a', verde: '#1f9a55', amarelo: '#ffc21a' };

export const emails = [{
  id: 'ingressos', type: 'launch',
  copy: {
    pt: {
      subject: 'Bora subir a ladeira? Ingressos à venda', preheader: 'Day use no Carnaval de Olinda, de 6 a 9 de fevereiro, das 9h às 17h.',
      alt: 'Estandarte da Mansão Moendo na Ladeira, 6 a 9 de fevereiro, entre um caboclo de lança e um papangu.',
      titulo: 'Bora subir a ladeira.', texto: 'Quatro dias de folia num casarão entre a Rua 15 de Novembro e o Largo de São Bento. Dá para sair atrás de um bloco e voltar quantas vezes quiser.', cta: 'Garantir ingresso',
      dias: [['6', 'sáb'], ['7', 'dom'], ['8', 'seg'], ['9', 'ter']], hora: 'Fevereiro de 2027, das 9h às 17h',
      ingressos: 'Escolha o seu', tipos: [['Open bar premium', 'Cerveja, whisky 12 anos, gin e vodka importados e drinks Moendo', 'R$ 389'], ['Open bar + food', 'Tudo do open bar, mais a praça de alimentação', 'R$ 489'], ['Casadinha', 'Preço por pessoa, com open bar premium', 'R$ 350']],
      obs: 'Mesmos valores nos quatro dias, em até 12x na Sympla. A taxa da plataforma aparece no checkout.', casaAlt: 'Ilustração do casarão azul de Olinda, com uma flor de carnaval atrás.', casa: 'O bloco passa embaixo. Você assiste de cima.', casaTexto: 'Varanda, duas áreas de festa, lounge e praça de alimentação.',
      idade: 'Entrada proibida para menores de 18 anos. Se beber, não dirija.', rodape: ['Mansão Moendo na Ladeira · by DeLux · Olinda, PE', 'Você recebeu este email porque pediu para saber dos ingressos.'],
    },
    en: {
      subject: 'Ready to climb the hill? Tickets are on sale', preheader: 'Day party at Olinda Carnival, February 6 to 9, from 9 am to 5 pm.',
      alt: 'Banner of Mansão Moendo na Ladeira, February 6 to 9, between two traditional carnival characters.',
      titulo: 'Let’s climb that hill.', texto: 'Four days of carnival in a mansion between Rua 15 de Novembro and Largo de São Bento. Follow a street band and come back as many times as you like.', cta: 'Get my ticket',
      dias: [['6', 'Sat'], ['7', 'Sun'], ['8', 'Mon'], ['9', 'Tue']], hora: 'February 2027, 9 am to 5 pm',
      ingressos: 'Pick yours', tipos: [['Premium open bar', 'Beer, 12-year whisky, imported gin and vodka and Moendo cocktails', 'R$ 389'], ['Open bar + food', 'Everything in the open bar, plus the food court', 'R$ 489'], ['Pair ticket', 'Price per person, with premium open bar', 'R$ 350']],
      obs: 'Same prices on all four days, in up to 12 installments on Sympla. The platform fee is shown at checkout.', casaAlt: 'Illustration of the blue mansion in Olinda, with a carnival flower behind it.', casa: 'The parade goes by below. You watch from above.', casaTexto: 'Balcony, two party areas, lounge and food court.',
      idade: 'No entry for people under 18. If you drink, don’t drive.', rodape: ['Mansão Moendo na Ladeira · by DeLux · Olinda, Brazil', 'You are receiving this email because you asked to hear about tickets.'],
    },
    es: {
      subject: '¿Subimos la ladera? Entradas a la venta', preheader: 'Fiesta de día en el Carnaval de Olinda, del 6 al 9 de febrero, de 9 a 17 h.',
      alt: 'Estandarte de Mansão Moendo na Ladeira, del 6 al 9 de febrero, entre dos personajes tradicionales del carnaval.',
      titulo: 'Vamos a subir la ladera.', texto: 'Cuatro días de carnaval en una casona entre la Rua 15 de Novembro y el Largo de São Bento. Puedes salir detrás de una comparsa y volver cuantas veces quieras.', cta: 'Asegurar mi entrada',
      dias: [['6', 'sáb'], ['7', 'dom'], ['8', 'lun'], ['9', 'mar']], hora: 'Febrero de 2027, de 9 a 17 h',
      ingressos: 'Elige la tuya', tipos: [['Barra libre premium', 'Cerveza, whisky 12 años, gin y vodka importados y tragos Moendo', 'R$ 389'], ['Barra libre + comida', 'Todo lo de la barra libre, más la zona de comidas', 'R$ 489'], ['Entrada en pareja', 'Precio por persona, con barra libre premium', 'R$ 350']],
      obs: 'Mismos precios los cuatro días, en hasta 12 cuotas en Sympla. El cargo de la plataforma aparece al pagar.', casaAlt: 'Ilustración de la casona azul de Olinda, con una flor de carnaval detrás.', casa: 'La comparsa pasa abajo. Tú la ves desde arriba.', casaTexto: 'Balcón, dos áreas de fiesta, lounge y zona de comidas.',
      idade: 'Prohibida la entrada a menores de 18 años. Si bebes, no conduzcas.', rodape: ['Mansão Moendo na Ladeira · by DeLux · Olinda, Brasil', 'Recibes este email porque pediste novedades sobre las entradas.'],
    },
  },
}];

export function build(e, lang, a) {
  const c = e.copy[lang];
  return documento({
    lang, copy: c, bg: C.azulE, fontes: 'family=Lilita+One&family=Figtree:wght@400;600;700',
    css: '@media only screen and (max-width: 620px) { .mo-h { font-size: 44px !important; line-height: 46px !important; } }',
    linhas: [
      linha(foto({ src: `${a}/festa.jpg`, h: 520, alt: c.alt }), { bg: C.lar }),
      linha(texto(c.titulo, { tag: 'h1', f: L, s: 58, lh: 60, c: C.creme, mb: 14, cls: 'mo-h', up: true }) + texto(c.texto, { f: F, s: 17, lh: 27, c: '#ffffff', mb: 26 }) + botao({ href: SITE, label: c.cta, bg: C.amarelo, color: C.tinta, radius: 24, font: F }), { bg: C.azul, pad: '40px 40px 44px', align: 'center', cls: 'px' }),
      linha(`<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>${c.dias.map((d, i) => { const [b, t] = [[C.verm, '#ffffff'], [C.amarelo, C.tinta], ['#167a42', '#ffffff'], [C.creme, C.tinta]][i]; return `<td width="25%" align="center" bgcolor="${b}" style="background:${b};padding:18px 0 16px;text-align:center;">${texto(d[0], { f: L, s: 52, lh: 52, c: t })}${texto(d[1], { f: F, s: 16, lh: 22, w: 700, c: t })}</td>`; }).join('')}</tr></table>`),
      linha(texto(c.hora, { f: F, s: 16, lh: 24, w: 600, c: C.tinta }), { bg: C.lar, pad: '14px 40px', align: 'center', cls: 'px' }),
      linha(texto(c.ingressos, { tag: 'h2', f: L, s: 34, lh: 38, c: C.verm, mb: 14, up: true }) + tabela(c.tipos.map((t) => `<tr><td valign="middle" style="border-top:2px solid ${C.azul};padding:16px 12px 16px 0;">${texto(t[0], { f: F, s: 18, lh: 25, w: 700, c: C.azul, mb: 2 })}${texto(t[1], { f: F, s: 15, lh: 22, c: C.tinta })}</td><td valign="middle" align="right" style="border-top:2px solid ${C.azul};padding:16px 0;font-family:${L};font-size:30px;line-height:34px;color:${C.tinta};white-space:nowrap;">${t[2]}</td></tr>`).join('')) + texto(c.obs, { f: F, s: 14, lh: 21, c: '#4a5578' }).replace('margin:0 0 0px', 'margin:8px 0 0'), { bg: C.creme, pad: '40px 40px 36px', cls: 'px' }),
      linha(foto({ src: `${a}/casa.jpg`, h: 300, alt: c.casaAlt }), { bg: C.azul }),
      linha(texto(c.casa, { tag: 'h2', f: L, s: 30, lh: 35, c: C.verm, mb: 8 }) + texto(c.casaTexto, { f: F, s: 16, lh: 24, c: C.tinta }), { bg: C.creme, pad: '30px 40px 34px', align: 'center', cls: 'px' }),
      linha(texto(c.idade, { f: F, s: 14, lh: 21, w: 600, c: C.creme }), { pad: '22px 40px 0', align: 'center', cls: 'px' }),
      rodape(lang, { f: F, c: '#c4cff0', linhas: c.rodape, cls: '' }),
    ],
  });
}
