// Os textos dos cards (assuntos, tipos, alt) vêm do catálogo: scripts/i18n/emaildesign.mjs.
import { cards, emailsNoIdioma } from '../../emaildesign.mjs';

const descricao = 'Portfólio de email design de João Alberto: emails HTML responsivos, com modo escuro e prontos para o Outlook, de CRM, lançamentos, transacionais e newsletters.';
const descripcion = 'Portafolio de diseño de emails de João Alberto: emails HTML responsivos, con modo oscuro y listos para Outlook, de CRM, lanzamientos y newsletters.';

export default {
  pt: 'projetos/email-design/index.html',
  out: 'es/proyectos/email-design/index.html',
  ptUrl: '/projetos/email-design/',
  url: '/es/proyectos/email-design/',
  raw: emailsNoIdioma('es', '/es/proyectos/email-design/'),
  dict: {
    ...await cards('es'),
    'Email Design: emails HTML para CRM e marketing | João Alberto': 'Diseño de emails HTML para CRM y marketing | João Alberto',
    [descricao]: descripcion,
    'PORTFÓLIO': 'PORTAFOLIO',
    'Email Design': 'Email Design',
    'Emails HTML que funcionam do Gmail ao Outlook, no modo claro e no escuro.': 'Emails HTML que funcionan de Gmail a Outlook, en modo claro y oscuro.',
    'Sequências para lojas, produtos, serviços e eventos, e campanhas de CRM em produção.': 'Secuencias para tiendas, productos, servicios y eventos, y campañas de CRM en producción.',
    'Em cada email': 'En cada email',
    'HTML para email': 'HTML para email',
    'Layout em tabelas e estilos inline, pensado para Gmail, Apple Mail e Outlook.': 'Layout en tablas y estilos inline, pensado para Gmail, Apple Mail y Outlook.',
    'Outlook no Windows': 'Outlook en Windows',
    'Botões em VML e ajustes condicionais para o Outlook desktop, que ignora boa parte do CSS.': 'Botones en VML y ajustes condicionales para Outlook de escritorio, que ignora buena parte del CSS.',
    'Modo escuro': 'Modo oscuro',
    'Cores e logo próprios para o modo escuro, inclusive no Outlook.com e no app do Outlook.': 'Colores y logo propios para el modo oscuro, incluso en Outlook.com y en la app de Outlook.',
    'Responsivo': 'Responsivo',
    'Colunas que empilham, imagens fluidas e textos ajustados para telas pequenas.': 'Columnas que se apilan, imágenes fluidas y textos ajustados para pantallas pequeñas.',
    'Acessibilidade': 'Accesibilidad',
    'Texto alternativo nas imagens, idioma declarado, pré-cabeçalho e leitura mesmo com as imagens bloqueadas.': 'Texto alternativo en las imágenes, idioma declarado, preencabezado y lectura incluso con las imágenes bloqueadas.',
    'CRM e ciclo de vida': 'CRM y ciclo de vida',
    'Boas-vindas, onboarding, carrinho abandonado, transacionais, segurança e newsletters.': 'Bienvenida, onboarding, carrito abandonado, transaccionales, seguridad y newsletters.',
    'Todos': 'Todos',
    'CRM': 'CRM',
    'Ver o HTML': 'Ver el HTML',
    'Claro': 'Claro',
    'Escuro': 'Oscuro',
    'Celular': 'Celular',
    'Precisa de emails para a sua empresa?': '¿Necesitas emails para tu empresa?',
    'Veja como funciona a criação de email HTML': 'Mira cómo funciona la creación de emails HTML (en portugués)',
    'Emails HTML de João Alberto no modo claro, no escuro e no celular': 'Emails HTML de João Alberto en modo claro, oscuro y en el celular',
    'Filtrar emails por tipo': 'Filtrar emails por tipo',
    'Versão do email': 'Versión del email',
    'Fechar a prévia': 'Cerrar la vista previa',
  },
  jsonDict: {
    'Email Design | João Alberto': 'Diseño de emails | João Alberto',
    [descricao]: descripcion,
    'Email HTML': 'Email HTML',
  },
};
