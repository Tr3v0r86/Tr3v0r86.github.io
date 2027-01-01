// The parts every project page is composed from. Pages choose and arrange; they rarely need all of them.
// Each function returns an HTML string. Plain text arguments are escaped here; arguments called `html` are not.
import {socialIcon} from './icons.mjs';

export const escape=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const e=escape;
export const arrow='<span aria-hidden="true">↗</span>';

// `sizes` tells the browser how wide the image will be shown, so it can pick the right file.
export const image=(m,{eager=false,sizes='(max-width: 760px) 92vw, 80vw'}={})=>`<img src="${e(m.src)}" ${m.variants?.length?`srcset="${m.variants.map(v=>`${e(v.src)} ${v.width}w`).join(', ')}" sizes="${e(sizes)}"`:''} width="${m.width}" height="${m.height}" alt="${e(m.alt)}" loading="${eager?'eager':'lazy'}" decoding="async" ${eager?'fetchpriority="high"':''}>`;
const video=m=>`<video src="${e(m.src)}" poster="${e(m.poster)}" width="${m.width}" height="${m.height}" aria-label="${e(m.alt)}" controls muted loop playsinline preload="metadata"></video>`;
export const links=items=>items.map(l=>`<a href="${e(l.href)}">${socialIcon(l.href)}${e(l.label)} ${arrow}</a>`).join('');

// One image or video with its caption, credit and long description.
// fit: 'contain' shows all of it (the default), 'cover' fills a frame whose shape is set by `ratio`.
export function figure(m,{cls='',fit='contain',ratio='',caption,eager=false,sizes}={}){
 const text=caption===undefined?(m.caption||''):caption;
 const credit=m.credit?`<span class="credit">${m.credit.url?`<a href="${e(m.credit.url)}">${e(m.credit.text)}</a>`:e(m.credit.text)}</span>`:'';
 return `<figure class="case-figure case-figure--${fit}${cls?' '+e(cls):''}"${ratio?` style="--ratio:${e(ratio)}"`:''}><div class="case-figure-media">${m.poster?video(m):image(m,{eager,sizes})}</div>${text||credit?`<figcaption>${e(text)}${credit}</figcaption>`:''}${m.textEquivalent?`<details class="image-description"><summary>Image description</summary><p>${e(m.textEquivalent)}</p></details>`:''}${m.accessibleLink?`<p class="project-links">${links([m.accessibleLink])}</p>`:''}</figure>`;
}

export function kitFor(p,projects){
 const all=[p.cover,...p.gallery,...(p.collectionCover?[p.collectionCover]:[])];
 const shown=new Set();
 const fig=(m,options)=>{shown.add(m.src);return figure(m,options);};
 // Find media by part of its file name, never by position: gallery order is free to change.
 const pick=part=>{const m=all.find(item=>item.src.includes(part));if(!m)throw new Error(`${p.slug}: no media matches "${part}"`);return m;};
 const has=part=>all.some(item=>item.src.includes(part));
 const masthead=({title='',deck=p.descriptor}={})=>`<header class="case-heading"><h1>${title||e(p.title)}</h1><p class="case-deck">${e(deck)}</p></header>`;
 // The main image, above the fold. cls 'case-hero' is what tests and the layouts look for.
 const hero=(m=p.cover,options={})=>fig(m,{eager:true,...options,cls:`case-hero ${options.cls||''}`.trim()});
 const story=()=>`<div class="case-story"><p>${e(p.summary)}</p></div>`;
 const facts=()=>`<div class="case-facts"><dl class="case-meta"><div><dt>My part</dt><dd>${e(p.role)}</dd></div><div><dt>Status</dt><dd>${e(p.status)}</dd></div>${p.dateLabel?`<div><dt>When</dt><dd>${e(p.dateLabel)}</dd></div>`:''}</dl>${p.links?.length?`<div class="project-links">${links(p.links)}</div>`:''}</div>`;
 // Story on the left, facts on the right.
 const intro=()=>`<section class="case-intro" aria-label="About the project">${story()}${facts()}</section>`;
 // Hero beside story and facts. For portrait photographs and phone screens.
 const split=(heroHtml=hero())=>`<section class="case-split" aria-label="About the project">${heroHtml}<div class="case-split-text">${story()}${facts()}</div></section>`;
 // A titled band. tone: '', 'dark', 'tint' or 'card'.
 const section=({id,title,lede='',html='',tone='',cls=''})=>`<section class="case-section${tone?` tone-${tone}`:''}${cls?' '+e(cls):''}" aria-labelledby="${e(id)}"><div class="case-section-head"><h2 id="${e(id)}">${e(title)}</h2>${lede?`<p>${e(lede)}</p>`:''}</div>${html}</section>`;
 const row=(items,cls='')=>`<div class="case-row${cls?' '+e(cls):''}">${items.join('')}</div>`;
 // "A decision I made": one real trade-off, in one or two sentences. Use at most once or twice a page.
 const decision=(question,answer)=>`<aside class="case-decision"><p class="case-decision-label">A decision I made</p><p class="case-decision-question">${e(question)}</p><p>${e(answer)}</p></aside>`;
 // Plain buttons for demos. items: [value, label]; the first is pressed. Scripts read data-<name>.
 const choices=(name,label,items,pressed=0)=>`<div class="case-choices" role="group" aria-label="${e(label)}">${items.map(([value,text],i)=>`<button type="button" class="control" data-${name}="${e(value)}" aria-pressed="${i===pressed}">${e(text)}</button>`).join('')}</div>`;
 // Everything in the gallery that the page has not shown yet, so nothing in the catalogue is lost.
 const rest=(title='More from the project')=>{const items=p.gallery.filter((m,i,list)=>!shown.has(m.src)&&list.findIndex(x=>x.src===m.src)===i);return items.length?`<section class="case-section case-gallery" aria-label="Project images"><div class="case-section-head"><h2>${e(title)}</h2></div><div class="case-gallery-grid case-gallery-grid--${Math.min(items.length,3)}">${items.map(m=>fig(m,{cls:m.width>m.height*1.9?'is-wide':'',sizes:'(max-width: 760px) 92vw, 45vw'})).join('')}</div></section>`:'';};
 return {p,projects,e,arrow,image,figure:fig,pick,has,links,masthead,hero,story,facts,intro,split,section,row,decision,choices,rest};
}
