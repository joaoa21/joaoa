/* Allure (limpeza com drone e conservação): o João fez o site. Email de conceito,
   com as fotos e os textos do site. */
import { botao, colunas, documento, foto, icone, linha, rodape, tabela, texto } from '../pecas.mjs';

const SITE = 'https://www.allureserv.com.br';
export const brand = { slug: 'allure', name: 'Allure', kind: 'client', site: SITE };
const F = "'Poppins', Helvetica, Arial, sans-serif";
const C = { azul: '#00548f', ciano: '#00bcf1', amarelo: '#fee003', tinta: '#0a0e16', suave: '#4c5a6b', papel: '#eaf0f6', branco: '#ffffff' };
const ESCURO = `
    .dm-bg { background: #0a0e16 !important; }
    .dm-card { background: #131b28 !important; }
    .dm-text { color: #ffffff !important; }
    .dm-head { color: #ffffff !important; }
    .dm-muted { color: #b3c0d0 !important; }
    .dm-line { border-color: #2b3a50 !important; }`;

export const emails = [{
  id: 'drone', type: 'launch',
  copy: {
    pt: {
      subject: 'Fachada limpa, sem andaime na frente do prédio', preheader: 'Drone operado do solo, em fachadas e estruturas de até 50 metros.',
      alt: 'Drone lançando um jato de água na fachada de vidro de um prédio alto.',
      titulo: 'O tradicional complica. A tecnologia simplifica.', texto: 'Andaime, rapel e prazo longo expõem a equipe e atrapalham a rotina do prédio. Com o drone, a Allure AirTech limpa fachadas e estruturas de até 50 metros com o operador no solo.', cta: 'Solicitar uma avaliação',
      altPiloto: 'Operador de capacete branco controlando o drone do alto de um prédio.',
      pontos: [['Menos risco', 'O profissional fica no solo durante a operação.'], ['Sem andaime e rapel', 'Nas operações compatíveis, menos estrutura na fachada.'], ['Mais agilidade', 'Menos tempo de operação do que nos métodos tradicionais.']],
      tambem: 'Também fazemos', cards: [['placas', 'Painéis solares', 'Limpeza aérea de telhados e usinas, com menos contato sobre os módulos.', 'Drone limpando painéis solares num telhado'], ['conservacao', 'Conservação', 'Equipes para o dia a dia, vidros, pós-obra e eventos.', 'Equipe da Allure limpando o saguão de um prédio']],
      rodape: ['Allure · Limpeza com drone e conservação profissional', 'Você recebeu este email porque pediu informações sobre os nossos serviços.'],
    },
    en: {
      subject: 'A clean facade, with no scaffolding out front', preheader: 'Drones operated from the ground, for facades and structures up to 50 meters.',
      alt: 'A drone spraying water on the glass facade of a tall building.',
      titulo: 'The old way complicates. Technology simplifies.', texto: 'Scaffolding, rope access and long schedules expose crews and disrupt the building. With drones, Allure AirTech cleans facades and structures up to 50 meters high with the operator on the ground.', cta: 'Request an assessment',
      altPiloto: 'An operator in a white hard hat controlling the drone from a rooftop.',
      pontos: [['Less risk', 'The professional stays on the ground during the job.'], ['No scaffolding or ropes', 'On compatible jobs, fewer structures on the facade.'], ['Faster', 'Less operating time than traditional methods.']],
      tambem: 'We also do', cards: [['placas', 'Solar panels', 'Aerial cleaning of roofs and plants, with less contact on the modules.', 'A drone cleaning solar panels on a roof'], ['conservacao', 'Building care', 'Crews for daily cleaning, glass, post-construction and events.', 'The Allure crew cleaning a building lobby']],
      rodape: ['Allure · Drone cleaning and professional building care', 'You are receiving this email because you asked about our services.'],
    },
    es: {
      subject: 'Fachada limpia, sin andamios frente al edificio', preheader: 'Dron operado desde el suelo, en fachadas y estructuras de hasta 50 metros.',
      alt: 'Dron lanzando un chorro de agua sobre la fachada de vidrio de un edificio alto.',
      titulo: 'Lo tradicional complica. La tecnología simplifica.', texto: 'Andamios, trabajo con cuerdas y plazos largos exponen al equipo y alteran la rutina del edificio. Con el dron, Allure AirTech limpia fachadas y estructuras de hasta 50 metros con el operador en el suelo.', cta: 'Solicitar una evaluación',
      altPiloto: 'Operador con casco blanco controlando el dron desde lo alto de un edificio.',
      pontos: [['Menos riesgo', 'El profesional permanece en el suelo durante la operación.'], ['Sin andamios ni cuerdas', 'En las operaciones compatibles, menos estructura en la fachada.'], ['Más agilidad', 'Menos tiempo de operación que con los métodos tradicionales.']],
      tambem: 'También hacemos', cards: [['placas', 'Paneles solares', 'Limpieza aérea de techos y plantas, con menos contacto sobre los módulos.', 'Dron limpiando paneles solares en un techo'], ['conservacao', 'Mantenimiento', 'Equipos para el día a día, vidrios, fin de obra y eventos.', 'Equipo de Allure limpiando el vestíbulo de un edificio']],
      rodape: ['Allure · Limpieza con dron y mantenimiento profesional', 'Recibes este email porque pediste información sobre nuestros servicios.'],
    },
  },
}];

export function build(e, lang, a) {
  const c = e.copy[lang];
  const card = (x) => foto({ src: `${a}/${x[0]}.jpg`, w: 264, h: 220, alt: x[3], raio: '12px' }) + texto(x[1], { f: F, s: 19, lh: 26, w: 600, c: C.tinta, mb: 4, cls: 'dm-head' }).replace('margin:0 0', 'margin:16px 0') + texto(x[2], { f: F, s: 14, lh: 22, c: C.suave, mb: 28, cls: 'dm-muted' });
  return documento({
    lang, copy: c, bg: C.papel, dark: ESCURO, fontes: 'family=Poppins:wght@400;600',
    css: '@media only screen and (max-width: 620px) { .al-card { padding: 0 !important; } .al-card .fluid { max-width: 100% !important; } .al-a { padding: 18px 0 0 !important; } .al-b { border-top: 0 !important; padding: 4px 0 18px !important; } }',
    linhas: [
      linha(`<a href="${SITE}">${icone({ src: `${a}/logo.png`, w: 150, h: 62, alt: 'AllureServ', centro: true, cls: 'logo-light' })}${icone({ src: `${a}/logo-dark.png`, w: 150, h: 62, centro: true, cls: 'logo-dark', oculto: true })}</a>`, { pad: '4px 0 24px', align: 'center' }),
      linha(foto({ src: `${a}/drone.jpg`, h: 420, alt: c.alt, raio: '20px 20px 0 0' }), { bg: C.azul, raio: '20px 20px 0 0' }),
      linha(texto(c.titulo, { tag: 'h1', f: F, s: 36, lh: 43, w: 600, ls: -1, c: C.branco, mb: 16, cls: 'h1' }) + texto(c.texto, { f: F, s: 16, lh: 26, c: '#d5e8f6', mb: 28 }) + botao({ href: SITE, label: c.cta, bg: C.amarelo, color: C.tinta, radius: 24, font: F }), { bg: C.azul, pad: '36px 40px 44px', cls: 'px' }),
      linha(tabela(c.pontos.map((p, i) => `<tr><td class="stack dm-line al-a" width="200" valign="top" style="padding:18px 16px 18px 0;${i ? 'border-top:1px solid #d5dfe9;' : ''}">${texto(p[0], { f: F, s: 17, lh: 25, w: 600, c: C.azul, cls: 'dm-head' })}</td><td class="stack dm-line al-b" valign="top" style="padding:18px 0;${i ? 'border-top:1px solid #d5dfe9;' : ''}">${texto(p[1], { f: F, s: 15, lh: 24, c: C.suave, cls: 'dm-muted' })}</td></tr>`).join('')), { bg: C.branco, pad: '22px 40px', cls: 'px dm-card' }),
      linha(foto({ src: `${a}/piloto.jpg`, h: 300, alt: c.altPiloto }), { bg: C.azul }),
      linha(texto(c.tambem, { tag: 'h2', f: F, s: 24, lh: 32, w: 600, c: C.tinta, mb: 20, cls: 'dm-head' }) + colunas(c.cards.map((x, i) => ({ w: '50%', cls: 'al-card', pad: i ? '0 0 0 8px' : '0 8px 0 0', html: card(x) }))), { bg: C.branco, pad: '40px 40px 12px', cls: 'px dm-card', raio: '0 0 20px 20px' }),
      rodape(lang, { f: F, c: C.suave, linhas: c.rodape }),
    ],
  });
}
