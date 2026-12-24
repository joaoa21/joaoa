// Monta os cards da página "Email Design" em português. Quem usa é a própria página
// (src/pages/projetos/email-design/index.astro), a cada build. As versões em inglês e
// espanhol saem do gerador (dicionário em scripts/i18n/emaildesign.mjs, montado com o mesmo catálogo).
import { catalog, cardText, TYPES } from './catalog.mjs';

const text = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const esc = (s) => text(s).replace(/"/g, '&quot;');

/* No destaque, a versão escura e a do celular entram ao lado da clara (o alt fica só na primeira). */
const extra = (img) => `<img alt="" decoding="async" loading="lazy" src="${img.dark}" width="${img.w}" height="${img.h}"/><img alt="" decoding="async" loading="lazy" src="${img.mobile}" width="390" height="844"/>`;

function card(item, badge) {
  const t = cardText(item, 'pt');
  const { img } = item;
  const data = [`data-filter="${TYPES[item.type].filter}"`, `data-html="${item.html}"`, `data-light="${img.light}"`];
  if (img.dark) data.push(`data-dark="${img.dark}"`, `data-mobile="${img.mobile}"`);
  return `<article class="ed-card${item.lead ? ' ed-card--lead' : ''}" ${data.join(' ')}>
<button class="ed-thumb" type="button" aria-label="${esc(t.open)}"><img alt="${esc(t.alt)}" decoding="async" loading="lazy" src="${img.light}" width="${img.w}" height="${img.h}"/>${item.lead ? extra(img) : ''}</button>
<div class="ed-meta">
<p class="ed-kicker mono"><span>${text(item.brand)}</span><span>${text(t.type)}</span>${badge ? `<span class="ed-badge">${text(badge.pt)}</span>` : ''}</p>
<h3 class="ed-subject">${text(item.subject.pt)}</h3>
<a class="ed-html" href="${item.html}" rel="noopener" target="_blank">Ver o HTML <i aria-hidden="true" class="fa-solid fa-arrow-right"></i></a>
</div>
</article>`;
}

/* HTML de todos os grupos de emails, pronto para entrar na página. */
export async function emailSections() {
  const groups = await catalog();
  return groups.map((g, i) => `<section class="work-section ed-group" id="${g.id}" aria-labelledby="titulo-${g.id}">
<div class="s-head">
<div class="s-head-left">
<span class="s-num">// ${String(i + 1).padStart(2, '0')}</span>
<h2 class="s-title" id="titulo-${g.id}">${text(g.pt.title)}<span class="dot">.</span></h2>
</div>
<p class="ed-group-text">${text(g.pt.text)}</p>
</div>
<div class="ed-grid">
${g.items.map((it) => card(it, g.badge)).join('\n')}
</div>
</section>`).join('\n');
}
