/* Mentor Money (assistente financeiro no WhatsApp, da ByMentor): o João fez o site.
   Emails de conceito. Recursos, textos e números de exemplo são os mesmos do site. */
import { botao, colunas, documento, foto, icone, linha, rodape, tabela, texto } from '../pecas.mjs';

const SITE = 'https://bymentor.ai';
export const brand = { slug: 'mentor-money', name: 'Mentor Money', kind: 'client', site: SITE };

const F = "'Inter', Helvetica, Arial, sans-serif";
const C = { fundo: '#001a19', card: '#002e2c', bloco: '#0b403c', linha: '#1d5550', verde: '#6fffb0', lima: '#c3ff83', amarelo: '#ffe88c', coral: '#ff8360', branco: '#ffffff', suave: '#a9cbc3' };
const RODAPE = {
  pt: ['Mentor Money é um produto da ByMentor.', 'As informações não constituem aconselhamento financeiro profissional.'],
  en: ['Mentor Money is a ByMentor product.', 'This information is not professional financial advice.'],
  es: ['Mentor Money es un producto de ByMentor.', 'La información no constituye asesoramiento financiero profesional.'],
};
const topo = (a) => linha(`<a href="${SITE}">${icone({ src: `${a}/logo.png`, w: 190, h: 26, alt: 'Mentor Money' })}</a>`, { pad: '12px 40px 28px', cls: 'px' });

/* Conversa de WhatsApp em HTML: a mensagem da pessoa à direita, a resposta à esquerda. */
const balao = (t, meu) => `<tr><td align="${meu ? 'right' : 'left'}" style="padding:0 0 10px;"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td bgcolor="${meu ? C.verde : C.bloco}" style="background:${meu ? C.verde : C.bloco};border-radius:${meu ? '16px 16px 4px 16px' : '16px 16px 16px 4px'};padding:12px 18px;font-family:${F};font-size:16px;line-height:24px;color:${meu ? '#002e2c' : C.branco};">${t}</td></tr></table></td></tr>`;

export const emails = [
  {
    id: 'boas-vindas', type: 'onboarding',
    copy: {
      pt: {
        subject: 'Manda o primeiro gasto pro Mentor', preheader: 'Texto, áudio ou foto do comprovante. Ele registra e organiza. Seus 7 dias de Premium já começaram.',
        alt: 'Duas telas do WhatsApp com o Mentor Money: o resumo da semana e o registro de um comprovante fotografado.',
        titulo: 'Fale com o seu dinheiro como você fala com um amigo.', texto: 'Seus **7 dias de Premium** já estão valendo. Para começar, mande um gasto de hoje no WhatsApp, do jeito que você falaria.',
        cta: 'Abrir a conversa', exemplo: 'Funciona assim',
        conversa: [['Paguei a Netflix, 44,90', 1], ['Registrado: R$ 44,90 em Assinaturas', 0], ['Quanto gastei em Assinaturas este mês?', 1], ['Você gastou R$ 195,90 em Assinaturas este mês.', 0]],
        jeitos: [['Texto', '“iFood, 42 reais”'], ['Áudio', 'Fale e ele transcreve'], ['Foto', 'Do recibo ou do Pix']],
        nota: 'Não precisa conectar conta bancária. Você decide o que registrar.',
      },
      en: {
        subject: 'Send Mentor your first expense', preheader: 'Text, voice or a photo of the receipt. It logs and sorts everything. Your 7 days of Premium have started.',
        alt: 'Two WhatsApp screens with Mentor Money: the weekly summary and a photographed receipt being logged.',
        titulo: 'Talk to your money the way you talk to a friend.', texto: 'Your **7 days of Premium** are already running. To get started, send one of today’s expenses on WhatsApp, in your own words.',
        cta: 'Open the chat', exemplo: 'Here is how it works',
        conversa: [['Paid Netflix, 44.90', 1], ['Logged: R$ 44.90 under Subscriptions', 0], ['How much did I spend on Subscriptions this month?', 1], ['You spent R$ 195.90 on Subscriptions this month.', 0]],
        jeitos: [['Text', '“Lunch, 42 reais”'], ['Voice', 'Speak and it transcribes'], ['Photo', 'Of a receipt or transfer']],
        nota: 'No bank account connection needed. You decide what to log.',
      },
      es: {
        subject: 'Envíale tu primer gasto a Mentor', preheader: 'Texto, audio o foto del comprobante. Él registra y organiza. Tus 7 días de Premium ya empezaron.',
        alt: 'Dos pantallas de WhatsApp con Mentor Money: el resumen de la semana y el registro de un comprobante fotografiado.',
        titulo: 'Habla con tu dinero como hablas con un amigo.', texto: 'Tus **7 días de Premium** ya están activos. Para empezar, envía un gasto de hoy por WhatsApp, con tus propias palabras.',
        cta: 'Abrir la conversación', exemplo: 'Funciona así',
        conversa: [['Pagué Netflix, 44,90', 1], ['Registrado: R$ 44,90 en Suscripciones', 0], ['¿Cuánto gasté en Suscripciones este mes?', 1], ['Gastaste R$ 195,90 en Suscripciones este mes.', 0]],
        jeitos: [['Texto', '“Almuerzo, 42 reales”'], ['Audio', 'Habla y él transcribe'], ['Foto', 'Del recibo o la transferencia']],
        nota: 'No hace falta conectar tu cuenta bancaria. Tú decides qué registrar.',
      },
    },
    linhas: (a, c, lang) => [
      topo(a),
      linha(foto({ src: `${a}/oi.jpg`, h: 420, alt: c.alt, raio: '24px 24px 0 0' }), { bg: C.card, raio: '24px 24px 0 0' }),
      linha(texto(c.titulo, { tag: 'h1', f: F, s: 36, lh: 43, w: 700, ls: -1, c: C.branco, mb: 16, cls: 'h1' }) + texto(c.texto, { f: F, s: 17, lh: 27, c: C.suave, mb: 28 }) + botao({ href: SITE, label: c.cta, bg: C.verde, color: '#002e2c', radius: 24, font: F }), { bg: C.card, pad: '40px 40px 44px', cls: 'px', raio: '0 0 24px 24px' }),
      linha(texto(c.exemplo, { tag: 'h2', f: F, s: 22, lh: 29, w: 700, c: C.branco, mb: 18 }) + tabela(c.conversa.map((m) => balao(...m)).join('')), { pad: '40px 40px 22px', cls: 'px' }),
      linha(colunas(c.jeitos.map((j) => ({ w: '33%', cls: 'stack-gap', pad: '0 12px 0 0', html: `<div style="border-top:2px solid ${C.verde};padding:14px 0 0;">${texto(j[0], { f: F, s: 17, lh: 24, w: 700, c: C.branco, mb: 2 })}${texto(j[1], { f: F, s: 14, lh: 21, c: C.suave })}</div>` }))), { pad: '12px 28px 28px 40px', cls: 'px' }),
      linha(texto(c.nota, { f: F, s: 15, lh: 23, c: C.lima }), { pad: '0 40px 20px', cls: 'px' }),
      rodape(lang, { f: F, c: C.suave, linhas: RODAPE[lang], cls: '' }),
    ],
  },
  {
    id: 'resumo-semanal', type: 'report',
    copy: {
      pt: {
        subject: 'Sua semana em números: R$ 763,73', preheader: 'Alimentação foi a maior categoria. Veja para onde foi o resto.',
        periodo: '15 a 21 de setembro', rotulo: 'Gastos da semana', valor: 'R$ 763,73', titulo: 'Alimentação levou quase metade da sua semana.',
        cats: [['Alimentação', 'R$ 351,30', 46, C.verde], ['Transporte', 'R$ 252,03', 33, C.amarelo], ['Lazer', 'R$ 160,40', 21, C.coral]],
        orc: 'Orçamento de Assinaturas', orcTexto: 'Você já usou 65% do limite que definiu para o mês.', aviso: 'Amanhã', avisoTexto: 'Sua assinatura da Netflix vence. Quer que eu registre quando você pagar?', cta: 'Ver a semana no app',
      },
      en: {
        subject: 'Your week in numbers: R$ 763.73', preheader: 'Food was your biggest category. See where the rest went.',
        periodo: 'September 15 to 21', rotulo: 'Spent this week', valor: 'R$ 763.73', titulo: 'Food took almost half of your week.',
        cats: [['Food', 'R$ 351.30', 46, C.verde], ['Transport', 'R$ 252.03', 33, C.amarelo], ['Leisure', 'R$ 160.40', 21, C.coral]],
        orc: 'Subscriptions budget', orcTexto: 'You have used 65% of the limit you set for the month.', aviso: 'Tomorrow', avisoTexto: 'Your Netflix subscription is due. Want me to log it when you pay?', cta: 'See my week in the app',
      },
      es: {
        subject: 'Tu semana en números: R$ 763,73', preheader: 'Alimentación fue la categoría más alta. Mira adónde fue el resto.',
        periodo: '15 al 21 de septiembre', rotulo: 'Gastos de la semana', valor: 'R$ 763,73', titulo: 'Alimentación se llevó casi la mitad de tu semana.',
        cats: [['Alimentación', 'R$ 351,30', 46, C.verde], ['Transporte', 'R$ 252,03', 33, C.amarelo], ['Ocio', 'R$ 160,40', 21, C.coral]],
        orc: 'Presupuesto de Suscripciones', orcTexto: 'Ya usaste el 65% del límite que definiste para el mes.', aviso: 'Mañana', avisoTexto: 'Vence tu suscripción de Netflix. ¿Quieres que la registre cuando pagues?', cta: 'Ver la semana en la app',
      },
    },
    linhas: (a, c, lang) => {
      const barra = (n, cor, h = 10) => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td width="${n}%" bgcolor="${cor}" style="background:${cor};height:${h}px;line-height:${h}px;font-size:0;border-radius:${h / 2}px;">&nbsp;</td><td style="font-size:0;">&nbsp;</td></tr></table>`;
      return [
        topo(a),
        linha(colunas([
          { w: '60%', fixa: true, html: texto(c.rotulo, { f: F, s: 16, lh: 24, w: 600, c: '#002e2c' }) },
          { w: '40%', fixa: true, align: 'right', html: texto(c.periodo, { f: F, s: 14, lh: 24, c: '#0b403c', align: 'right' }) },
        ]) + texto(c.valor, { f: F, s: 64, lh: 72, w: 700, ls: -3, c: '#002e2c', cls: 'mm-valor' }).replace('margin:0 0 0px', 'margin:48px 0 20px')
          + `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>${c.cats.map((x, i) => `<td width="${x[2]}%" bgcolor="${['#002e2c', '#178a63', '#ffffff'][i]}" style="background:${['#002e2c', '#178a63', '#ffffff'][i]};height:20px;line-height:20px;font-size:0;${i ? 'border-left:4px solid #6fffb0;' : ''}">&nbsp;</td>`).join('')}</tr></table>`,
        { bg: C.verde, pad: '32px 40px 40px', cls: 'px', raio: '24px 24px 0 0' }),
        linha(texto(c.titulo, { tag: 'h1', f: F, s: 28, lh: 36, w: 700, ls: -0.5, c: C.branco, mb: 28 })
          + c.cats.map((x) => `${colunas([{ w: '60%', fixa: true, pad: '0 0 8px', html: texto(x[0], { f: F, s: 16, lh: 24, w: 600, c: C.branco }) }, { w: '40%', fixa: true, align: 'right', pad: '0 0 8px', html: texto(x[1], { f: F, s: 16, lh: 24, w: 600, c: C.branco, align: 'right' }) }])}<div style="padding:0 0 24px;">${barra(x[2], x[3])}</div>`).join('')
          + `<div style="padding:8px 0 0;">${botao({ href: SITE, label: c.cta, bg: C.verde, color: '#002e2c', radius: 24, font: F })}</div>`, { bg: C.card, pad: '40px 40px 44px', cls: 'px', raio: '0 0 24px 24px' }),
        linha('', { pad: '8px 0' }),
        linha(colunas([
          { w: '50%', cls: 'stack-gap', pad: '0 24px 0 0', html: texto(c.orc, { f: F, s: 17, lh: 24, w: 700, c: C.branco, mb: 14 }) + barra(65, C.lima) + texto(c.orcTexto, { f: F, s: 15, lh: 23, c: C.suave }).replace('margin:0 0 0px', 'margin:14px 0 0') },
          { w: '50%', pad: '0', html: texto(c.aviso, { f: F, s: 17, lh: 24, w: 700, c: C.amarelo, mb: 8 }) + texto(c.avisoTexto, { f: F, s: 15, lh: 23, c: C.suave }) },
        ]), { pad: '24px 40px 24px', cls: 'px' }),
        rodape(lang, { f: F, c: C.suave, linhas: RODAPE[lang], cls: '' }),
      ];
    },
  },
];

const CSS = `@media only screen and (max-width: 620px) { .mm-valor { font-size: 50px !important; line-height: 56px !important; letter-spacing: -2px !important; } }`;
export const build = (e, lang, a) => documento({ lang, copy: e.copy[lang], bg: C.fundo, css: CSS, fontes: 'family=Inter:wght@400;600;700', linhas: e.linhas(a, e.copy[lang], lang) });
