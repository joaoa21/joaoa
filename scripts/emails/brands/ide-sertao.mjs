/* Ide Sertão Café: o João fez o site. Emails de conceito, imaginando a marca com loja virtual.
   Textos e dados do site (100% arábica, torra média, grão ou moído, 250 g ou 500 g, Recife).
   Sem preço, porque a marca não publica. Pessoa e número do pedido são exemplos. */
import { botao, colunas, documento, foto, icone, linha, rodape, tabela, texto } from '../pecas.mjs';

const SITE = 'https://idesertaocafe.com.br';
export const brand = { slug: 'ide-sertao', name: 'Ide Sertão Café', kind: 'client', site: SITE };

const D = "'Young Serif', Georgia, 'Times New Roman', serif";
const B = "'Hanken Grotesk', Helvetica, Arial, sans-serif";
const M = "'Courier Prime', 'Courier New', monospace";
const C = { barro: '#4e2415', fundo: '#3b1a0f', cereja: '#b8371e', kraft: '#c29a7c', papel: '#f3ebdf', papel2: '#e9dfcf', sol: '#e3a04a', tinta: '#1f1612', suave: '#6b5344', verde: '#2e4a26', verdeBt: '#4a6f3c', claro: '#f3ebdf', claro2: '#dcc4b2' };
const FONTES = 'family=Young+Serif&family=Hanken+Grotesk:wght@400;600;700&family=Courier+Prime:wght@400;700';
const ESCURO = `
    .dm-bg { background: #1c120c !important; }
    .dm-card { background: #2b1a12 !important; }
    .dm-tile { background: #3d261a !important; }
    .dm-text { color: #f3ebdf !important; }
    .dm-head { color: #f3ebdf !important; }
    .dm-muted { color: #cdb5a2 !important; }
    .dm-line { border-color: #523525 !important; }
    .dm-accent { color: #e3a04a !important; }`;

const RODAPE = {
  pt: ['Ide Sertão Café · Recife, PE · Enviamos para todo o Brasil', 'Você recebeu este email porque pediu ou se cadastrou no site.'],
  en: ['Ide Sertão Café · Recife, Brazil · Shipping nationwide', 'You are receiving this email because you ordered or signed up on our site.'],
  es: ['Ide Sertão Café · Recife, Brasil · Enviamos a todo Brasil', 'Recibes este email porque hiciste un pedido o te registraste en el sitio.'],
};

const logoClaro = (a) => linha(`<a href="${SITE}">${icone({ src: `${a}/logo-claro.png`, w: 88, h: 92, alt: 'Ide Sertão Café', centro: true })}</a>`, { pad: '12px 0 28px', align: 'center' });
const logo = (a) => linha(`<a href="${SITE}">${icone({ src: `${a}/logo.png`, w: 88, h: 92, alt: 'Ide Sertão Café', centro: true, cls: 'logo-light' })}${icone({ src: `${a}/logo-claro.png`, w: 88, h: 92, centro: true, cls: 'logo-dark', oculto: true })}</a>`, { pad: '12px 0 28px', align: 'center' });
const missao = (a, c) => [
  linha(foto({ src: `${a}/missao.jpg`, h: 300, alt: c.missaoAlt }), { bg: C.verde }),
  linha(texto(c.missaoTitulo, { tag: 'h2', f: D, s: 26, lh: 33, c: C.claro, mb: 12 }) + texto(c.missaoTexto, { f: B, s: 16, lh: 25, c: '#d5dfcc' }), { bg: C.verde, pad: '4px 40px 40px', cls: 'px' }),
];

export const emails = [
  {
    id: 'lancamento', type: 'launch',
    copy: {
      pt: {
        subject: 'Um hábito diário. Um propósito eterno.', preheader: 'Café 100% arábica, torra média, em grão ou moído. Parte de cada pacote apoia projetos missionários.',
        alt: 'Pacote do Ide Sertão Café numa mesa de madeira, ao lado de uma xícara fumegante e grãos espalhados.',
        titulo: 'Um café honesto, do jeito que se serve a quem se ama.', texto: 'O Ide Sertão Café nasceu em Recife para transformar um gesto de todo dia em apoio a quem leva cuidado e esperança onde quase ninguém chega.', cta: 'Quero o meu café',
        fatos: [['100% arábica', 'Só grãos da espécie arábica, sem mistura.'], ['Torra média', 'Equilíbrio entre doçura e corpo.'], ['Grão ou moído', 'Em pacotes de 250 g ou 500 g.']],
        missaoAlt: 'Gravura de uma igreja no sertão, com um mandacaru ao lado e aves em voo.', missaoTitulo: 'Do sertão até os confins da terra.', missaoTexto: 'Parte de cada pacote vendido apoia projetos missionários e sociais. Começa perto, no sertão nordestino, e segue para onde o envio chamar.',
      },
      en: {
        subject: 'A daily habit. An eternal purpose.', preheader: '100% arabica coffee, medium roast, whole bean or ground. Part of every bag supports missionary projects.',
        alt: 'A bag of Ide Sertão Café on a wooden table, next to a steaming cup and scattered beans.',
        titulo: 'Honest coffee, the way you serve someone you love.', texto: 'Ide Sertão Café was born in Recife to turn an everyday gesture into support for those who bring care and hope to places few people reach.', cta: 'Get my coffee',
        fatos: [['100% arabica', 'Only arabica beans, never blended.'], ['Medium roast', 'A balance of sweetness and body.'], ['Bean or ground', 'In 250 g or 500 g bags.']],
        missaoAlt: 'Engraving of a small church in the Brazilian backlands, with a cactus beside it and birds in flight.', missaoTitulo: 'From the backlands to the ends of the earth.', missaoTexto: 'Part of every bag sold supports missionary and social projects. It starts close by, in the Brazilian Northeast, and goes wherever the call leads.',
      },
      es: {
        subject: 'Un hábito diario. Un propósito eterno.', preheader: 'Café 100% arábica, tueste medio, en grano o molido. Parte de cada paquete apoya proyectos misioneros.',
        alt: 'Paquete de Ide Sertão Café sobre una mesa de madera, junto a una taza humeante y granos esparcidos.',
        titulo: 'Un café honesto, como se le sirve a quien amas.', texto: 'Ide Sertão Café nació en Recife para convertir un gesto de todos los días en apoyo a quienes llevan cuidado y esperanza adonde casi nadie llega.', cta: 'Quiero mi café',
        fatos: [['100% arábica', 'Solo granos de la especie arábica, sin mezclas.'], ['Tueste medio', 'Equilibrio entre dulzor y cuerpo.'], ['Grano o molido', 'En paquetes de 250 g o 500 g.']],
        missaoAlt: 'Grabado de una iglesia en el sertão, con un cactus al lado y aves en vuelo.', missaoTitulo: 'Del sertão hasta los confines de la tierra.', missaoTexto: 'Parte de cada paquete vendido apoya proyectos misioneros y sociales. Empieza cerca, en el Nordeste de Brasil, y sigue adonde lleve el llamado.',
      },
    },
    bg: C.fundo, escuro: '',
    linhas: (a, c, lang) => [
      logoClaro(a),
      linha(foto({ src: `${a}/cafe.jpg`, h: 560, alt: c.alt }), { bg: C.barro }),
      linha(texto(c.titulo, { tag: 'h1', f: D, s: 38, lh: 45, c: C.claro, mb: 18, cls: 'h1' }) + texto(c.texto, { f: B, s: 17, lh: 27, c: C.claro2, mb: 28 }) + botao({ href: SITE, label: c.cta, bg: C.sol, color: C.tinta, radius: 24, font: B }), { bg: C.barro, pad: '40px 40px 44px', cls: 'px' }),
      linha(colunas(c.fatos.map((f, i) => ({ w: '33%', cls: 'stack-gap', pad: '0 10px 0 0', html: icone({ src: `${a}/grao-${i + 1}.png`, w: 56, h: 56 }) + texto(f[0], { f: D, s: 19, lh: 25, c: C.tinta, mb: 6 }).replace('margin:0 0', 'margin:12px 0') + texto(f[1], { f: B, s: 14, lh: 21, c: C.suave }) }))), { bg: C.papel, pad: '32px 30px 36px 40px', cls: 'px' }),
      ...missao(a, c),
      rodape(lang, { f: B, c: C.claro2, linhas: RODAPE[lang], cls: '' }),
    ],
  },
  {
    id: 'carrinho', type: 'cart',
    copy: {
      pt: {
        subject: 'Marina, seu café ainda está separado', preheader: 'Um pacote de 250 g, moído. Falta só confirmar o endereço.',
        alt: 'Pacote do Ide Sertão Café entre ramos de café com frutos vermelhos e grãos no ar.',
        titulo: 'A água já ferveu. Só falta o café.', texto: 'Marina, você montou o pedido e saiu antes de fechar. Deixamos tudo do jeito que estava.',
        item: 'Ide Sertão Café', detalhe: 'Moído · 250 g · 1 pacote', cta: 'Terminar meu pedido',
        trocar: 'Mudou de ideia? Ainda dá para trocar', opcoes: [['Moagem', 'Em grão ou moído'], ['Tamanho', '250 g ou 500 g']],
        nota: 'Frete para todo o Brasil, calculado pelo CEP antes de pagar. Dúvida? É só responder este email.',
      },
      en: {
        subject: 'Marina, your coffee is still set aside', preheader: 'One 250 g bag, ground. All that is missing is your address.',
        alt: 'A bag of Ide Sertão Café between coffee branches with red cherries and beans in the air.',
        titulo: 'The water has boiled. Only the coffee is missing.', texto: 'Marina, you put your order together and left before checking out. Everything is just as you left it.',
        item: 'Ide Sertão Café', detalhe: 'Ground · 250 g · 1 bag', cta: 'Finish my order',
        trocar: 'Changed your mind? You can still switch', opcoes: [['Grind', 'Whole bean or ground'], ['Size', '250 g or 500 g']],
        nota: 'We ship across Brazil, with the cost shown before you pay. Questions? Just reply to this email.',
      },
      es: {
        subject: 'Marina, tu café sigue apartado', preheader: 'Un paquete de 250 g, molido. Solo falta confirmar la dirección.',
        alt: 'Paquete de Ide Sertão Café entre ramas de café con frutos rojos y granos en el aire.',
        titulo: 'El agua ya hirvió. Solo falta el café.', texto: 'Marina, armaste tu pedido y saliste antes de terminar. Dejamos todo tal como estaba.',
        item: 'Ide Sertão Café', detalhe: 'Molido · 250 g · 1 paquete', cta: 'Terminar mi pedido',
        trocar: '¿Cambiaste de idea? Todavía puedes modificarlo', opcoes: [['Molienda', 'En grano o molido'], ['Tamaño', '250 g o 500 g']],
        nota: 'Enviamos a todo Brasil y ves el costo del envío antes de pagar. ¿Dudas? Solo responde este email.',
      },
    },
    bg: C.papel2, escuro: ESCURO,
    linhas: (a, c, lang) => [
      logo(a),
      linha(foto({ src: `${a}/mesa.jpg`, h: 440, alt: c.alt }), { bg: '#c98b6b' }),
      linha(texto(c.titulo, { tag: 'h1', f: D, s: 38, lh: 45, c: C.tinta, mb: 14, cls: 'h1 dm-head' }) + texto(c.texto, { f: B, s: 17, lh: 27, c: C.suave, cls: 'dm-muted' }), { bg: C.papel, pad: '40px 48px 28px', align: 'center', cls: 'px dm-card' }),
      linha(colunas([
        { w: '104', fixa: true, html: `<img src="${a}/pacote.jpg" width="88" height="88" alt="" style="width:88px;height:88px;">` },
        { w: '', fixa: true, valign: 'middle', html: texto(c.item, { f: D, s: 20, lh: 26, c: C.tinta, mb: 4, cls: 'dm-head' }) + texto(c.detalhe, { f: M, s: 15, lh: 22, c: C.suave, cls: 'dm-muted' }) },
      ]) + `<div style="padding:26px 0 0;text-align:center;">${botao({ href: SITE, label: c.cta, bg: C.cereja, color: '#ffffff', radius: 24, font: B })}</div>`, { bg: C.papel, pad: '4px 40px 40px', cls: 'px dm-card' }),
      linha(texto(c.trocar, { f: D, s: 20, lh: 27, c: C.tinta, mb: 16, cls: 'dm-head' }) + tabela(c.opcoes.map((o) => `<tr><td class="dm-line dm-muted" style="border-top:1px solid #a98264;padding:12px 0;font-family:${M};font-size:15px;line-height:22px;color:#4e2415;">${o[0]}</td><td class="dm-line dm-head" align="right" style="border-top:1px solid #a98264;padding:12px 0;font-family:${B};font-size:15px;line-height:22px;font-weight:600;color:${C.tinta};">${o[1]}</td></tr>`).join('')), { bg: C.kraft, pad: '32px 40px 24px', cls: 'px dm-tile' }),
      linha(texto(c.nota, { f: B, s: 15, lh: 23, c: C.suave, cls: 'dm-muted' }), { bg: C.papel, pad: '26px 40px 28px', cls: 'px dm-card' }),
      rodape(lang, { f: B, c: C.suave, linhas: RODAPE[lang] }),
    ],
  },
  {
    id: 'pedido-enviado', type: 'transactional',
    copy: {
      pt: {
        subject: 'Seu café saiu de Recife', preheader: 'O pedido 1.128 está a caminho. Acompanhe a entrega.',
        alt: 'Pacote do Ide Sertão Café dentro de uma caixa de papelão aberta, ao lado de grãos e de um ramo de café.',
        titulo: 'Seu café saiu de Recife.', texto: 'Marina, embalamos o seu pedido hoje cedo e ele já está na estrada.', cta: 'Acompanhar a entrega',
        etapas: ['Pedido feito', 'Embalado', 'A caminho', 'Na sua mesa'],
        linhas: [['Pedido', '1.128'], ['Item', '1 pacote de 250 g, moído'], ['Entrega', 'Belo Horizonte, MG']],
        missaoAlt: 'Gravura de uma igreja no sertão, com um mandacaru ao lado e aves em voo.', missaoTitulo: 'O seu pacote chega aí. A missão segue.', missaoTexto: 'Parte desta compra apoia projetos missionários e sociais, do sertão nordestino até os confins da terra. Obrigado por fazer parte.',
      },
      en: {
        subject: 'Your coffee has left Recife', preheader: 'Order 1,128 is on its way. Track your delivery.',
        alt: 'A bag of Ide Sertão Café inside an open cardboard box, next to coffee beans and a coffee branch.',
        titulo: 'Your coffee has left Recife.', texto: 'Marina, we packed your order early this morning and it is already on the road.', cta: 'Track my delivery',
        etapas: ['Order placed', 'Packed', 'On its way', 'At your table'],
        linhas: [['Order', '1,128'], ['Item', 'One 250 g bag, ground'], ['Delivery', 'Belo Horizonte, Brazil']],
        missaoAlt: 'Engraving of a small church in the Brazilian backlands, with a cactus beside it and birds in flight.', missaoTitulo: 'Your bag stops there. The mission goes on.', missaoTexto: 'Part of this purchase supports missionary and social projects, from the Brazilian Northeast to the ends of the earth. Thank you for being part of it.',
      },
      es: {
        subject: 'Tu café salió de Recife', preheader: 'El pedido 1.128 está en camino. Sigue la entrega.',
        alt: 'Paquete de Ide Sertão Café dentro de una caja de cartón abierta, junto a granos y una rama de café.',
        titulo: 'Tu café salió de Recife.', texto: 'Marina, empacamos tu pedido hoy temprano y ya está en la ruta.', cta: 'Seguir la entrega',
        etapas: ['Pedido hecho', 'Empacado', 'En camino', 'En tu mesa'],
        linhas: [['Pedido', '1.128'], ['Artículo', '1 paquete de 250 g, molido'], ['Entrega', 'Belo Horizonte, Brasil']],
        missaoAlt: 'Grabado de una iglesia en el sertão, con un cactus al lado y aves en vuelo.', missaoTitulo: 'Tu paquete llega ahí. La misión sigue.', missaoTexto: 'Parte de esta compra apoya proyectos misioneros y sociales, del Nordeste de Brasil hasta los confines de la tierra. Gracias por ser parte.',
      },
    },
    bg: C.papel2, escuro: ESCURO,
    linhas: (a, c, lang) => [
      logo(a),
      linha(foto({ src: `${a}/caixa.jpg`, h: 380, alt: c.alt }), { bg: C.barro }),
      linha(texto(c.titulo, { tag: 'h1', f: D, s: 38, lh: 45, c: C.tinta, mb: 14, cls: 'h1 dm-head' }) + texto(c.texto, { f: B, s: 17, lh: 27, c: C.suave, mb: 28, cls: 'dm-muted' })
        + `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>${c.etapas.map((e, i) => `<td width="25%" valign="top" style="padding:0 ${i < 3 ? 6 : 0}px 0 0;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td class="${i < 3 ? '' : 'dm-tile'}" bgcolor="${i < 3 ? C.cereja : '#d8c8b4'}" style="background:${i < 3 ? C.cereja : '#d8c8b4'};height:8px;line-height:8px;font-size:0;">&nbsp;</td></tr></table>${texto(e, { f: B, s: 13, lh: 18, w: i === 2 ? 700 : 400, c: i === 2 ? C.cereja : C.suave, cls: i === 2 ? 'dm-accent' : 'dm-muted' }).replace('margin:0 0 0px', 'margin:8px 0 0')}</td>`).join('')}</tr></table>`, { bg: C.papel, pad: '40px 40px 28px', cls: 'px dm-card' }),
      linha(tabela(c.linhas.map((o) => `<tr><td class="dm-line dm-muted" style="border-top:1px solid #d8c8b4;padding:12px 0;font-family:${M};font-size:15px;line-height:22px;color:${C.suave};">${o[0]}</td><td class="dm-line dm-head" align="right" style="border-top:1px solid #d8c8b4;padding:12px 0;font-family:${B};font-size:15px;line-height:22px;font-weight:600;color:${C.tinta};">${o[1]}</td></tr>`).join('')) + `<div style="padding:24px 0 0;">${botao({ href: SITE, label: c.cta, bg: C.verdeBt, color: '#ffffff', radius: 24, font: B })}</div>`, { bg: C.papel, pad: '0 40px 40px', cls: 'px dm-card' }),
      ...missao(a, c),
      rodape(lang, { f: B, c: C.suave, linhas: RODAPE[lang] }),
    ],
  },
];

export const build = (e, lang, a) => documento({ lang, copy: e.copy[lang], bg: e.bg, dark: e.escuro, fontes: FONTES, linhas: e.linhas(a, e.copy[lang], lang) });
