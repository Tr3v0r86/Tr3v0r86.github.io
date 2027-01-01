// Home and work index. Both return <main id="main">; the document, header and footer live elsewhere.
// Pure functions of (projects in curated order, image helper), so every link works without JavaScript.
import {categories,tier,kinds} from './curation.mjs';

const e=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');

export const madeUp=m=>/AI-|concept|render/i.test(m.caption??'');

// Slot widths as [small screens, large screens] in vw, used for srcset selection.
const slots={wide:[92,54],narrow:[92,38],full:[84,46],third:[92,30],strip:[64,23],index:[44,23]};
function sizes(slot,slim){
 if(slot==='bench')return '96px';
 const [small,large]=slots[slot].map(n=>slim?Math.ceil(n/2):n);
 return `(max-width: 820px) ${small}vw, ${large}vw`;
}

// Photos crop to the frame. Screens always sit whole on a tint.
function frame(p,image,slot,eager,media=p.collectionCover??p.cover){
 const screen=p.collectionFrame==='screen';
 const img=image(media,eager?{eager:true}:{}).replace(/sizes="[^"]*"/,`sizes="${sizes(slot,screen&&media.height>media.width)}"`);
 return `<div class="ex-frame ${screen?`ex-frame--screen artifact--screen tint-${e(p.collectionTint)}`:'ex-frame--photo'}">${img}</div>`;
}
const title=(p,level)=>`<h${level} class="ex-title"><a class="ex-link" href="/work/${e(p.slug)}/">${e(p.title)}</a></h${level}>`;
const number=n=>`<span class="ex-number" aria-hidden="true">${pad(n)}</span>`;
const status=p=>`<span class="ex-status">${e(p.status)}</span>`;

// Pictures that are not the real thing say so wherever they appear.
const plate=m=>madeUp(m)?`<p class="ex-plate">${e(m.caption)}</p>`:'';
// Home cards stay quiet: title and one line.
function card(p,image,slot,eager=false){
 const media=p.collectionCover??p.cover;
 return `<li class="ex-item ex-item--${slot}${slot==='full'&&p.collectionTint?` tint-${e(p.collectionTint)}`:''}" data-project="${e(p.slug)}">${frame(p,image,slot,eager,media)}<div class="ex-text">${title(p,3)}<p class="ex-descriptor">${e(p.descriptor)}</p>${plate(media)}</div></li>`;
}

export function home(projects,image,about){
 const shown=projects.filter(p=>p.featured),of=name=>shown.filter(p=>tier(p)===name);
 // Selected work reads 7:5, 5:7, full, then three. Moss takes the full-width slot.
 const lead=of('Signature'),feature=lead.find(p=>p.slug==='moss')??lead[4],others=lead.filter(p=>p!==feature);
 const selected=[...others.slice(0,4),feature,...others.slice(4)].filter(Boolean);
 const layout=['wide','narrow','narrow','wide','full','third','third','third'];
 const all=`<a class="ex-all" href="/work/">All ${projects.length} projects <span aria-hidden="true">↗</span></a>`;
 const section=(id,heading,link,list)=>`<section class="ex-section" aria-labelledby="${id}"><div class="ex-heading"><h2 id="${id}">${heading}</h2>${link}</div>${list}</section>`;
 const list=(cls,items,slot)=>`<ol class="${cls}" role="list">${items.map(p=>card(p,image,slot)).join('')}</ol>`;
 const hero=`<section class="ex-hero" aria-labelledby="ex-hero-title"><h1 id="ex-hero-title">I make things.</h1><div class="ex-hero-foot"><p class="ex-statement">For work, for play, and sometimes just to see if I can.</p><p class="ex-place">Bangkok, Thailand</p></div></section>`;
 const main=`<section class="ex-section" id="work" aria-labelledby="ex-selected-title"><div class="ex-heading"><h2 id="ex-selected-title">Selected work</h2>${all}</div><ol class="ex-selected" role="list">${selected.map((p,i)=>card(p,image,layout[i],i<2)).join('')}</ol></section>`;
 const portrait=`<section class="ex-section ex-about" aria-labelledby="ex-about-title"><div class="ex-about-portrait">${image(about.portrait,{sizes:'(max-width: 820px) 40vw, 22vw'})}</div><div><h2 id="ex-about-title">A little about me.</h2><p>I’m Trevor. I live in Bangkok and work in education and school operations. Outside school I tinker with electronics, make things for tabletop games and build small apps for friends.</p><p class="ex-about-links"><a href="/about/">About me <span aria-hidden="true">↗</span></a><a href="mailto:trevor.cardozo@gmail.com">Say hello <span aria-hidden="true">↗</span></a></p></div></section>`;
 return `<main id="main" class="exhibition exhibition--home">${hero}${main}${section('ex-strip-title','The collection',all,list('ex-strip',of('Selected'),'strip'))}${section('ex-bench-title','On the workbench','<a class="ex-all" href="/work/?filter=experiments">Experiments <span aria-hidden="true">↗</span></a>',list('ex-bench',of('Workbench'),'bench'))}${portrait}</main>`;
}

export function work(projects,image){
 const entries=projects.map(p=>({p,groups:categories(p)}));
 const filters=kinds.map(label=>({label,count:entries.filter(x=>x.groups.includes(label)).length})).filter(f=>f.count);
 const filter=(label,value,count,pressed)=>`<button type="button" data-filter="${e(value)}" data-label="${e(label)}" aria-pressed="${pressed}">${e(label)} <span class="ex-count" aria-hidden="true">${count}</span></button>`;
 const view=(label,value,pressed)=>`<button type="button" data-view-option="${value}" aria-pressed="${pressed}">${label}</button>`;
 // Controls stay invisible, with their space reserved, until collection.js makes them work.
 const controls=`<div class="ex-controls"><div class="ex-group" role="group" aria-label="Filter projects">${filter('All','all',projects.length,true)}${filters.map(f=>filter(f.label,f.label.toLowerCase(),f.count,false)).join('')}</div><div class="ex-group" role="group" aria-label="View">${view('Grid','grid',true)}${view('List','list',false)}</div></div>`;
 const items=entries.map(({p,groups},i)=>`<li class="ex-item ex-item--index" data-project="${e(p.slug)}" data-categories="${e(groups.join(' ').toLowerCase())}">${frame(p,image,'index',i<2)}<div class="ex-text">${number(i+1)}${title(p,2)}<p class="ex-descriptor">${e(p.descriptor)}</p><p class="ex-meta"><span class="ex-kinds">${e(groups.join(', '))}</span> ${status(p)}</p>${plate(p.collectionCover??p.cover)}</div></li>`).join('');
 return `<main id="main" class="exhibition exhibition--work"><header class="ex-work-head"><h1>Work</h1><p class="ex-statement">Objects, software, experiments and things made with other people. Some finished, some still on the bench.</p></header><div data-work-index>${controls}<p class="ex-result" role="status" data-result>${projects.length} projects</p><ol class="ex-index" role="list" data-entries data-view="grid">${items}</ol></div></main>`;
}
