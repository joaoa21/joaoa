// Catálogo da página "Email Design": grupos, tipos e os emails de cada grupo, em PT, EN e ES.
// Usado por page.mjs (escreve os cards na página em português) e por
// scripts/i18n/emaildesign.mjs (dicionário dos cards em cada idioma).
// Marcas que não estão em GROUPS (ex.: testes de outras conversas) ficam fora da página.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

// Raiz do projeto: os scripts e o build do Astro rodam sempre a partir dela.
const ROOT = process.cwd();

/* Filtros da página: cada tipo de email cai em um deles. */
export const FILTERS = [
  { id: 'marketing', pt: 'Marketing', en: 'Marketing', es: 'Marketing' },
  { id: 'lifecycle', pt: 'Ciclo de vida', en: 'Lifecycle', es: 'Ciclo de vida' },
  { id: 'transactional', pt: 'Transacional', en: 'Transactional', es: 'Transaccional' },
];

export const TYPES = {
  launch: { pt: 'Lançamento', en: 'Launch', es: 'Lanzamiento', filter: 'marketing' },
  promo: { pt: 'Promoção', en: 'Promotion', es: 'Promoción', filter: 'marketing' },
  newsletter: { pt: 'Newsletter', en: 'Newsletter', es: 'Newsletter', filter: 'marketing' },
  content: { pt: 'Conteúdo', en: 'Content', es: 'Contenido', filter: 'marketing' },
  gamification: { pt: 'Gamificação', en: 'Gamification', es: 'Gamificación', filter: 'marketing' },
  tip: { pt: 'Dica de uso', en: 'Product tip', es: 'Consejo de uso', filter: 'lifecycle' },
  welcome: { pt: 'Boas-vindas', en: 'Welcome', es: 'Bienvenida', filter: 'lifecycle' },
  onboarding: { pt: 'Onboarding', en: 'Onboarding', es: 'Onboarding', filter: 'lifecycle' },
  cart: { pt: 'Carrinho abandonado', en: 'Abandoned cart', es: 'Carrito abandonado', filter: 'lifecycle' },
  reminder: { pt: 'Lembrete', en: 'Reminder', es: 'Recordatorio', filter: 'lifecycle' },
  report: { pt: 'Relatório', en: 'Report', es: 'Informe', filter: 'lifecycle' },
  transactional: { pt: 'Transacional', en: 'Transactional', es: 'Transaccional', filter: 'transactional' },
  security: { pt: 'Segurança', en: 'Security', es: 'Seguridad', filter: 'transactional' },
};

/* Emails reais de CRM (já publicados na página de iGaming, só em português). */
const REAL = [
  { n: '01', type: 'promo', pt: 'Menino de Ouro: super odd no tênis', en: 'Menino de Ouro: boosted odds on tennis', es: 'Menino de Ouro: supercuota en tenis' },
  { n: '02', type: 'promo', pt: 'Le Bunny chegou: 10 giros grátis', en: 'Le Bunny is here: 10 free spins', es: 'Llegó Le Bunny: 10 giros gratis' },
  { n: '03', type: 'promo', pt: 'Promoção relâmpago no Aviator', en: 'Aviator flash promotion', es: 'Promoción relámpago en Aviator' },
  { n: '04', type: 'content', pt: 'Hoje é dia de bola rolando', en: "Game day: today's matches", es: 'Hoy hay fútbol: los partidos del día' },
  { n: '05', type: 'gamification', pt: 'Torneio Liga das Nações', en: 'Nations League Tournament', es: 'Torneo Liga de Naciones' },
  { n: '06', type: 'promo', pt: 'Coelho de Ouro: 50% de cashback', en: 'Coelho de Ouro: 50% cashback', es: 'Coelho de Ouro: 50% de cashback' },
  { n: '07', type: 'gamification', pt: 'Missão Aviator', en: 'Aviator mission', es: 'Misión Aviator' },
  { n: '08', type: 'promo', pt: 'Giros extras na recarga', en: 'Extra spins on top-ups', es: 'Giros extra en la recarga' },
];

/* `lead`: emails que abrem o grupo em destaque, com as versões clara, escura e celular lado a lado.
   Cada destaque ocupa duas das quatro colunas: some os emails com os destaques e feche em múltiplo de 4. */
export const GROUPS = [
  {
    id: 'ecommerce',
    pt: { title: 'Lojas e varejo', text: 'Lançamento, carrinho abandonado, pedido a caminho e oferta da semana: do primeiro contato até a entrega.' },
    en: { title: 'Stores and retail', text: 'Launch, abandoned cart, order on its way and weekly offers: from first contact to delivery.' },
    es: { title: 'Tiendas y retail', text: 'Lanzamiento, carrito abandonado, pedido en camino y ofertas de la semana: del primer contacto a la entrega.' },
    brands: ['ide-sertao', 'cestao', 'flora-sophia'],
    lead: ['ide-sertao-lancamento', 'cestao-hortifruti', 'flora-sophia-cbd-day'],
  },
  {
    id: 'saas',
    pt: { title: 'Produto e SaaS', text: 'Primeiros passos, recurso novo, dica de uso, relatório semanal e emails de conta: a comunicação que acompanha a pessoa do cadastro ao uso diário.' },
    en: { title: 'Product and SaaS', text: 'First steps, new features, product tips, weekly reports and account emails: the messages that follow people from sign-up to daily use.' },
    es: { title: 'Producto y SaaS', text: 'Primeros pasos, función nueva, consejo de uso, informe semanal y emails de cuenta: la comunicación que acompaña a la persona del registro al uso diario.' },
    brands: ['mentor-money', 'kompres', 'trackik', 'authik'],
    lead: ['mentor-money-boas-vindas', 'kompres-pdf', 'trackik-mapa-de-calor'],
  },
  {
    id: 'servicos',
    pt: { title: 'Serviços e eventos', text: 'Renovação, boas-vindas, apresentação de um serviço novo e abertura de ingressos, cada um com a cara da marca.' },
    en: { title: 'Services and events', text: 'Renewal, welcome, a new service and ticket sales, each one in the brand’s own look.' },
    es: { title: 'Servicios y eventos', text: 'Renovación, bienvenida, presentación de un servicio nuevo y venta de entradas, cada uno con la cara de la marca.' },
    brands: ['mansao-moendo', 'ms-corretora', 'allure'],
  },
  {
    id: 'content',
    pt: { title: 'Conteúdo e newsletter', text: 'Curadoria da semana e guias que levam o leitor de volta ao site, com hierarquia clara entre destaque e lista.' },
    en: { title: 'Content and newsletter', text: 'Weekly picks and guides that bring readers back to the site, with a clear hierarchy between the lead story and the list.' },
    es: { title: 'Contenido y newsletter', text: 'Selección de la semana y guías que llevan al lector de vuelta al sitio, con una jerarquía clara entre el destacado y la lista.' },
    brands: ['novo-save'],
    lead: ['novo-save-save-da-semana', 'novo-save-extraction-shooters'],
  },
  {
    id: 'crm',
    pt: { title: 'CRM em produção', text: 'Campanhas da rotina de CRM de uma plataforma de entretenimento, disparadas para a base pelo Smartico: promoções, torneios, missões e o conteúdo do dia.' },
    en: { title: 'CRM in production', text: 'Campaigns from the CRM routine of an entertainment platform, sent to its user base through Smartico: promotions, tournaments, missions and the daily content.' },
    es: { title: 'CRM en producción', text: 'Campañas de la rutina de CRM de una plataforma de entretenimiento, enviadas a su base de usuarios por Smartico: promociones, torneos, misiones y el contenido del día.' },
    real: true,
  },
];

/* Largura e altura de um WebP (VP8, VP8L ou VP8X), para o width/height das imagens. */
function webpSize(file) {
  const b = fs.readFileSync(file);
  const kind = b.toString('ascii', 12, 16);
  if (kind === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  if (kind === 'VP8L') { const v = b.readUInt32LE(21); return [1 + (v & 0x3fff), 1 + ((v >> 14) & 0x3fff)]; }
  return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
}

/* Linhas de quatro: destaque + dois simples, depois dois simples + destaque; sem simples, dois destaques. */
function alterna(items) {
  const leads = items.filter((x) => x.lead);
  const rest = items.filter((x) => !x.lead);
  const out = [];
  leads.forEach((l, i) => { const r = rest.splice(0, 2); out.push(...(i % 2 ? [...r, l] : [l, ...r])); });
  return [...out, ...rest];
}

const PREVIEWS = '/assets/email-design/previews';

/* Prévias refeitas com o mesmo nome de arquivo: o ?v= fura o cache de 30 dias das imagens.
   Ao regravar a prévia de um email, acrescente (ou troque) a versão dele aqui. */
const VERSIONS = {
  'trackik-resumo-semanal': '2026122301',
  'kompres-remover-fundo': '2026122301',
  'kompres-tamanho-maximo': '2026122301',
  'kompres-pdf': '2026122301',
  'ms-corretora-renovacao': '2026122301',
  'ms-corretora-boas-vindas': '2026122301',
};

/** Grupos com os emails prontos para a página: textos em cada idioma, imagens e endereços. */
export async function catalog() {
  const out = [];
  for (const g of GROUPS) {
    const items = [];
    if (g.real) {
      for (const r of REAL) {
        const src = `/projetos/igaming/assets/emails/email-${r.n}.webp`;
        const [w, h] = webpSize(path.join(ROOT, 'public', src));
        items.push({
          key: `crm-${r.n}`, type: r.type, brand: 'CRM',
          subject: { pt: r.pt, en: r.en, es: r.es },
          html: `/projetos/igaming/emails/email-${r.n}.html`,
          img: { light: src, w, h },
        });
      }
    } else {
      for (const slug of g.brands) {
        const mod = await import(pathToFileURL(path.join(ROOT, 'scripts/emails/brands', `${slug}.mjs`)).href);
        for (const e of mod.emails) {
          const base = `${PREVIEWS}/${slug}-${e.id}-pt`;
          const [w, h] = webpSize(path.join(ROOT, 'public', `${base}-claro.webp`));
          const v = VERSIONS[`${slug}-${e.id}`] ? `?v=${VERSIONS[`${slug}-${e.id}`]}` : '';
          items.push({
            key: `${slug}-${e.id}`, type: e.type, lead: g.lead?.includes(`${slug}-${e.id}`), brand: mod.brand.name,
            subject: { pt: e.copy.pt.subject, en: e.copy.en.subject, es: e.copy.es.subject },
            html: `/projetos/email-design/emails/${slug}-${e.id}.html`,
            img: { light: `${base}-claro.webp${v}`, dark: `${base}-escuro.webp${v}`, mobile: `${base}-celular.webp${v}`, w, h },
          });
        }
      }
    }
    // cada linha tem quatro colunas: se a conta não fecha, sobraria um buraco na grade
    const colunas = items.reduce((n, x) => n + (x.lead ? 2 : 1), 0);
    if (colunas % 4) throw new Error(`Email Design: o grupo "${g.id}" ocupa ${colunas} colunas; ajuste os destaques (lead) para fechar em múltiplo de 4.`);
    out.push({ ...g, items: alterna(items) });
  }
  return out;
}

/** Textos repetidos dos cards (rótulos e alt das imagens) no idioma pedido. */
export function cardText(item, lang) {
  const t = TYPES[item.type];
  const s = item.subject[lang];
  const [alt, open] = {
    pt: ['Prévia do email', 'Abrir a prévia do email'],
    en: ['Preview of the email', 'Open the preview of the email'],
    es: ['Vista previa del email', 'Abrir la vista previa del email'],
  }[lang];
  return { type: t[lang], alt: `${alt} "${s}"`, open: `${open} "${s}"` };
}
