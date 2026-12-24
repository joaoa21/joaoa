/* Peças soltas para emails com diagramação própria (Ide, Mentor Money, MS, Allure, Cestão, Moendo).
   O kit.mjs monta emails de blocos iguais; aqui cada marca desenha os seus blocos.
   Mesmas regras: tabelas, estilo inline, 600px, largura em % só como atributo e alt em toda imagem. */
import { button, documentHtml, esc, rich } from './lib.mjs';

export const TAB = 'role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"';

/** Linha do email. `px` = margem lateral que encolhe no celular. */
export const linha = (html, { bg = '', pad = '0', align = 'left', cls = '', raio = '' } = {}) =>
  `<tr><td class="${cls}" align="${align}"${bg ? ` bgcolor="${bg}"` : ''} style="${bg ? `background:${bg};` : ''}padding:${pad};text-align:${align};${raio ? `border-radius:${raio};` : ''}">${html}</td></tr>`;

/** Bloco: tabela dentro da linha, para juntar várias linhas na mesma cor. */
export const tabela = (linhas, extra = '') => `<table ${TAB}${extra}>${linhas}</table>`;

export const foto = ({ src, w = 600, h, alt = '', raio = '0' }) =>
  `<img class="fluid" src="${src}" width="${w}" height="${h}" alt="${esc(alt)}" style="width:100%;max-width:${w}px;height:auto;border-radius:${raio};">`;

/** Imagem de tamanho fixo (logo, ícone). */
export const icone = ({ src, w, h, alt = '', centro = false, cls = '', oculto = false }) =>
  `<img class="${cls}" src="${src}" width="${w}" height="${h}" alt="${esc(alt)}" style="${oculto ? 'display:none;max-height:0;overflow:hidden;mso-hide:all;' : ''}width:${w}px;height:${h}px;${centro ? 'margin:0 auto;' : ''}">`;

/** Texto. `f` fonte, `s` corpo, `lh` altura de linha, `w` peso, `mb` espaço embaixo. */
export const texto = (t, { tag = 'p', f, s = 16, lh = Math.round(s * 1.5), c, w = 400, mb = 0, cls = '', ls = 0, up = false, link, align = '' } = {}) =>
  `<${tag} class="${cls}" style="margin:0 0 ${mb}px;font-family:${f};font-size:${s}px;line-height:${lh}px;font-weight:${w};color:${c};${ls ? `letter-spacing:${ls}px;` : ''}${up ? 'text-transform:uppercase;' : ''}${align ? `text-align:${align};` : ''}">${rich(t, { link: link ?? c })}</${tag}>`;

/** Colunas que empilham no celular. Cada uma: { html, w (%), pad, bg, valign, fixa } */
export const colunas = (cs) => `<table ${TAB}><tr>${cs.map((x) =>
  `<td class="${x.fixa ? '' : 'stack '}${x.cls ?? ''}" width="${x.w}" valign="${x.valign ?? 'top'}" align="${x.align ?? 'left'}"${x.bg ? ` bgcolor="${x.bg}"` : ''} style="padding:${x.pad ?? '0'};text-align:${x.align ?? 'left'};${x.bg ? `background:${x.bg};` : ''}${x.raio ? `border-radius:${x.raio};` : ''}${x.css ?? ''}">${x.html}</td>`).join('')}</tr></table>`;

export const espaco = (h, bg = '') => `<tr><td${bg ? ` bgcolor="${bg}"` : ''} style="height:${h}px;line-height:${h}px;font-size:0;${bg ? `background:${bg};` : ''}">&nbsp;</td></tr>`;

export const botao = (o) => button(o);

/** Rodapé: assinatura da marca, motivo do envio e descadastro. */
export function rodape(lang, { f, c, linhas, bg = '', cls = 'dm-muted' }) {
  const t = { pt: ['Descadastrar', 'Ver no navegador'], en: ['Unsubscribe', 'View in browser'], es: ['Cancelar suscripción', 'Ver en el navegador'] }[lang];
  const a = (x) => `<a class="${cls}" href="#" style="color:${c};text-decoration:underline;">${x}</a>`;
  return linha(
    linhas.map((x) => texto(x, { f, s: 12, lh: 18, c, mb: 6, cls })).join('')
    + `<p class="${cls}" style="margin:6px 0 0;font-family:${f};font-size:12px;line-height:18px;color:${c};">${a(t[0])} &nbsp;·&nbsp; ${a(t[1])}</p>`,
    { pad: '28px 40px 12px', align: 'center', cls: 'px', bg });
}

export function documento({ lang, copy, bg, dark = '', css = '', fontes, linhas }) {
  return documentHtml({
    lang: lang === 'pt' ? 'pt-BR' : lang, title: copy.subject, preheader: copy.preheader, bg, dark, css: `h1, h2 { text-wrap: balance; } p { text-wrap: pretty; } ${css}`, body: linhas.join('\n'),
  }).replace('</head>', `<link href="https://fonts.googleapis.com/css2?${fontes}&display=swap" rel="stylesheet">\n</head>`);
}
