/* MS Corretora de Seguros (mscorretoraseguros.com.br): o João fez o site. Emails de conceito,
   no visual do site novo (STIX Two Text, Public Sans, azul-marinho e laranja) e com as fotos dele.
   Coberturas e textos vêm do site. Cliente, veículo e datas são exemplos. */
import { botao, colunas, documento, foto, icone, linha, rodape, tabela, texto } from '../pecas.mjs';

const SITE = 'https://mscorretoraseguros.com.br';
export const brand = { slug: 'ms-corretora', name: 'MS Corretora', kind: 'client', site: SITE };

const D = "'STIX Two Text', Georgia, 'Times New Roman', serif";
const B = "'Public Sans', Helvetica, Arial, sans-serif";
const C = { azul: '#0c1f4a', laranja: '#f28019', laranjaTx: '#b94f06', papel: '#eff1f5', branco: '#ffffff', suave: '#5d6982', fio: '#d6dce8', pessego: '#ffd3a8', claro: '#ccd4e5' };
const ESCURO = `
    .dm-bg { background: #07122b !important; }
    .dm-card { background: #0f1c3d !important; }
    .dm-tile { background: #182a55 !important; }
    .dm-text { color: #ffffff !important; }
    .dm-head { color: #ffffff !important; }
    .dm-muted { color: #b4bfd6 !important; }
    .dm-line { border-color: #2a3c66 !important; }
    .dm-accent { color: #f7a45a !important; }`;
const RODAPE = {
  pt: ['MS Corretora de Seguros · SUSEP 202093510 · Recife, PE', 'Você recebeu este email porque é cliente da MS.'],
  en: ['MS Insurance Brokers · SUSEP 202093510 · Recife, Brazil', 'You are receiving this email because you are an MS client.'],
  es: ['MS Corretora de Seguros · SUSEP 202093510 · Recife, Brasil', 'Recibes este email porque eres cliente de MS.'],
};
const topo = (a, t) => linha(colunas([
  { w: '40%', fixa: true, valign: 'middle', html: `<a href="${SITE}">${icone({ src: `${a}/logo.png`, w: 98, h: 30, alt: 'MS Corretora de Seguros' })}</a>` },
  { w: '60%', fixa: true, valign: 'middle', align: 'right', html: texto(t, { f: B, s: 13, lh: 18, c: C.suave, cls: 'dm-muted', align: 'right' }) },
]), { pad: '8px 40px 24px', cls: 'px' });

export const emails = [
  {
    id: 'renovacao', type: 'reminder',
    copy: {
      pt: {
        subject: 'Carlos, seu seguro auto vence em 30 dias', preheader: 'Comparamos as propostas das seguradoras e mostramos o que cada uma cobre, antes de você assinar.',
        topo: 'Seguro auto', alt: 'Casal sentado no porta-malas do carro à beira de um lago, de braços abertos.',
        titulo: 'Seu seguro auto vence em 30 dias.', texto: 'Carlos, já podemos comparar as propostas das seguradoras e mostrar o que cada uma cobre. Assim você decide com calma, sem ficar um dia descoberto.',
        dados: [['Veículo', 'Onix Plus 2022'], ['Cobertura', 'Compreensiva'], ['Vencimento', '22 jan. 2027']], cta: 'Cotar a renovação',
        confere: 'Vale conferir antes de renovar', itens: [['Colisão, incêndio e roubo', 'A base da cobertura compreensiva.'], ['Danos a terceiros', 'Prejuízos que você causar a outras pessoas.'], ['Assistência 24 horas', 'Guincho, pane seca, troca de pneu e chaveiro.'], ['Carro reserva', 'Enquanto o seu está na oficina.']],
        nota: 'Mudou de endereço, de garagem ou tem outro motorista? Conte na cotação: isso muda a proposta.', vale: 'Vale o que estiver na apólice contratada.',
      },
      en: {
        subject: 'Carlos, your car insurance expires in 30 days', preheader: 'We compare the insurers’ offers and show what each one covers, before you sign.',
        topo: 'Car insurance', alt: 'A couple sitting in the trunk of their car by a lake, arms wide open.',
        titulo: 'Your car insurance expires in 30 days.', texto: 'Carlos, we can already compare offers from the insurers and show you what each one covers. You decide without rushing, and without a single uncovered day.',
        dados: [['Vehicle', 'Onix Plus 2022'], ['Coverage', 'Comprehensive'], ['Expires', 'Jan 22, 2027']], cta: 'Get a renewal quote',
        confere: 'Worth checking before you renew', itens: [['Collision, fire and theft', 'The core of comprehensive cover.'], ['Third-party damage', 'Losses you may cause to other people.'], ['24-hour assistance', 'Towing, empty tank, tire change and locksmith.'], ['Courtesy car', 'While yours is in the repair shop.']],
        nota: 'New address, new garage or another driver? Tell us in the quote: it changes the offer.', vale: 'The contracted policy always prevails.',
      },
      es: {
        subject: 'Carlos, tu seguro de auto vence en 30 días', preheader: 'Comparamos las propuestas de las aseguradoras y te mostramos qué cubre cada una, antes de que firmes.',
        topo: 'Seguro de auto', alt: 'Pareja sentada en el maletero del auto a orillas de un lago, con los brazos abiertos.',
        titulo: 'Tu seguro de auto vence en 30 días.', texto: 'Carlos, ya podemos comparar las propuestas de las aseguradoras y mostrarte qué cubre cada una. Así decides con calma, sin quedar un solo día sin cobertura.',
        dados: [['Vehículo', 'Onix Plus 2022'], ['Cobertura', 'Todo riesgo'], ['Vencimiento', '22 ene. 2027']], cta: 'Cotizar la renovación',
        confere: 'Vale la pena revisar antes de renovar', itens: [['Choque, incendio y robo', 'La base de la cobertura a todo riesgo.'], ['Daños a terceros', 'Perjuicios que causes a otras personas.'], ['Asistencia 24 horas', 'Grúa, falta de combustible, cambio de llanta y cerrajero.'], ['Auto de reemplazo', 'Mientras el tuyo está en el taller.']],
        nota: '¿Cambiaste de dirección, de garaje o hay otro conductor? Cuéntalo en la cotización: eso cambia la propuesta.', vale: 'Rige lo que indique la póliza contratada.',
      },
    },
    linhas: (a, c, lang) => [
      topo(a, c.topo),
      linha(foto({ src: `${a}/renovacao.jpg`, h: 334, alt: c.alt }), { bg: C.azul }),
      linha(texto(c.titulo, { tag: 'h1', f: D, s: 40, lh: 46, w: 600, ls: -0.8, c: C.azul, mb: 16, cls: 'h1 dm-head' }) + texto(c.texto, { f: B, s: 17, lh: 27, c: C.suave, cls: 'dm-muted' }), { bg: C.branco, pad: '40px 40px 28px', cls: 'px dm-card' }),
      linha(colunas(c.dados.map((d, i) => ({ w: '33%', cls: 'stack-gap', pad: '0 12px 0 0', html: `<div class="dm-line" style="border-top:3px solid ${i === 2 ? C.laranja : C.fio};padding:12px 0 0;">${texto(d[0], { f: B, s: 13, lh: 19, c: C.suave, mb: 2, cls: 'dm-muted' })}${texto(d[1], { f: B, s: 16, lh: 23, w: 600, c: C.azul, cls: 'dm-head' })}</div>` }))) + `<div style="padding:32px 0 0;">${botao({ href: SITE, label: c.cta, bg: C.laranja, color: C.azul, radius: 6, font: B })}</div>`, { bg: C.branco, pad: '0 28px 44px 40px', cls: 'px dm-card' }),
      linha(texto(c.confere, { tag: 'h2', f: D, s: 27, lh: 34, w: 600, c: C.branco, mb: 20 }) + tabela(c.itens.map((x) => `<tr><td style="border-top:1px solid #2f4272;padding:14px 0;">${texto(x[0], { f: B, s: 16, lh: 24, w: 600, c: C.branco, mb: 2 })}${texto(x[1], { f: B, s: 15, lh: 22, c: C.claro })}</td></tr>`).join('')), { bg: C.azul, pad: '40px 40px 26px', cls: 'px' }),
      linha(texto(c.nota, { f: B, s: 16, lh: 25, c: C.azul, mb: 8, cls: '' }) + texto(c.vale, { f: B, s: 13, lh: 19, c: '#6b3a12' }), { bg: C.pessego, pad: '28px 40px', cls: 'px' }),
      rodape(lang, { f: B, c: C.suave, linhas: RODAPE[lang] }),
    ],
  },
  {
    id: 'boas-vindas', type: 'welcome',
    copy: {
      pt: {
        subject: 'Agora você tem uma corretora do seu lado', preheader: 'Dúvida, renovação ou sinistro: fale com a gente, que a conversa com a seguradora é nossa.',
        topo: 'Boas-vindas', alt: 'Casal sorrindo um para o outro, com as chaves e as caixas da mudança.',
        titulo: 'Agora você tem uma corretora do seu lado.', texto: 'Obrigado pela confiança. Dúvida, renovação ou sinistro: fale com a gente primeiro. A conversa com a seguradora é nossa.', cta: 'Salvar o nosso contato',
        numeros: [['+15 anos', 'de mercado'], ['+2 mil', 'clientes'], ['Todo o Brasil', 'a partir do Recife']],
        mais: 'O que mais podemos proteger', cards: [['auto', 'Seguro Auto', 'Roubo, colisão e danos a terceiros.', 'Casal no porta-malas do carro à beira de um lago'], ['casa', 'Residencial', 'Incêndio, roubo e danos elétricos.', 'Pai e filha deitados abraçados em casa'], ['viagem', 'Seguro Viagem', 'Despesas médicas, bagagem e cancelamento.', 'Mulher com mochila e mala num aeroporto'], ['empresa', 'Empresarial', 'Imóvel, estoque e equipamentos.', 'Dona de loja sorrindo entre araras de roupa']],
      },
      en: {
        subject: 'You now have a broker on your side', preheader: 'Questions, renewals or claims: talk to us, and we handle the insurer.',
        topo: 'Welcome', alt: 'A couple smiling at each other, with the keys and boxes from their move.',
        titulo: 'You now have a broker on your side.', texto: 'Thank you for trusting us. Questions, renewals or claims: talk to us first. Dealing with the insurer is our job.', cta: 'Save our contact',
        numeros: [['15+ years', 'in the market'], ['2,000+', 'clients'], ['All of Brazil', 'from Recife']],
        mais: 'What else we can protect', cards: [['auto', 'Car insurance', 'Theft, collision and third-party damage.', 'A couple in the trunk of their car by a lake'], ['casa', 'Home insurance', 'Fire, theft and electrical damage.', 'Father and daughter cuddling at home'], ['viagem', 'Travel insurance', 'Medical costs, luggage and cancellation.', 'A woman with a backpack and suitcase at an airport'], ['empresa', 'Business insurance', 'Premises, stock and equipment.', 'A shop owner smiling between clothing racks']],
      },
      es: {
        subject: 'Ahora tienes una corredora de tu lado', preheader: 'Duda, renovación o siniestro: habla con nosotros, que de la aseguradora nos encargamos.',
        topo: 'Bienvenida', alt: 'Pareja sonriéndose, con las llaves y las cajas de la mudanza.',
        titulo: 'Ahora tienes una corredora de tu lado.', texto: 'Gracias por la confianza. Duda, renovación o siniestro: habla primero con nosotros. De la aseguradora nos encargamos.', cta: 'Guardar nuestro contacto',
        numeros: [['+15 años', 'en el mercado'], ['+2 mil', 'clientes'], ['Todo Brasil', 'desde Recife']],
        mais: 'Qué más podemos proteger', cards: [['auto', 'Seguro de auto', 'Robo, choque y daños a terceros.', 'Pareja en el maletero del auto a orillas de un lago'], ['casa', 'Seguro de hogar', 'Incendio, robo y daños eléctricos.', 'Padre e hija abrazados en casa'], ['viagem', 'Seguro de viaje', 'Gastos médicos, equipaje y cancelación.', 'Mujer con mochila y maleta en un aeropuerto'], ['empresa', 'Seguro de empresa', 'Local, inventario y equipos.', 'Dueña de una tienda sonriendo entre percheros de ropa']],
      },
    },
    linhas: (a, c, lang) => {
      const card = (x) => foto({ src: `${a}/${x[0]}.jpg`, w: 264, h: 180, alt: x[3], raio: '4px' }) + texto(x[1], { f: D, s: 21, lh: 27, w: 600, c: C.azul, mb: 4, cls: 'dm-head' }).replace('margin:0 0', 'margin:14px 0') + texto(x[2], { f: B, s: 15, lh: 22, c: C.suave, mb: 28, cls: 'dm-muted' });
      const par = (i) => colunas([{ w: '50%', pad: '0 8px 0 0', cls: 'ms-card', html: card(c.cards[i]) }, { w: '50%', pad: '0 0 0 8px', cls: 'ms-card', html: card(c.cards[i + 1]) }]);
      return [
        topo(a, c.topo),
        linha(foto({ src: `${a}/boas-vindas.jpg`, h: 334, alt: c.alt }), { bg: C.azul }),
        linha(texto(c.titulo, { tag: 'h1', f: D, s: 40, lh: 46, w: 600, ls: -0.8, c: C.branco, mb: 16, cls: 'h1' }) + texto(c.texto, { f: B, s: 17, lh: 27, c: C.claro, mb: 28 }) + botao({ href: SITE, label: c.cta, bg: C.laranja, color: C.azul, radius: 6, font: B }), { bg: C.azul, pad: '16px 40px 44px', cls: 'px' }),
        linha(colunas(c.numeros.map((n) => ({ w: '33%', cls: 'stack-gap', pad: '0 10px 0 0', html: texto(n[0], { f: D, s: 25, lh: 31, w: 600, c: C.azul }) + texto(n[1], { f: B, s: 14, lh: 20, c: '#6b3a12' }) }))), { bg: C.pessego, pad: '26px 30px 26px 40px', cls: 'px' }),
        linha(texto(c.mais, { tag: 'h2', f: D, s: 27, lh: 34, w: 600, c: C.azul, mb: 24, cls: 'dm-head' }) + par(0) + par(2), { bg: C.branco, pad: '40px 40px 12px', cls: 'px dm-card' }),
        rodape(lang, { f: B, c: C.suave, linhas: RODAPE[lang] }),
      ];
    },
  },
];

const CSS = '@media only screen and (max-width: 620px) { .ms-card { padding: 0 !important; } .ms-card .fluid { max-width: 100% !important; } }';
export const build = (e, lang, a) => documento({ lang, copy: e.copy[lang], bg: C.papel, dark: ESCURO, css: CSS, fontes: 'family=STIX+Two+Text:wght@600&family=Public+Sans:wght@400;600;700', linhas: e.linhas(a, e.copy[lang], lang) });
