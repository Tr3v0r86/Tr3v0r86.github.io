// The frame around every project page, and the standard composition for each layout family.
import {kitFor,image,escape as e,arrow} from './case-kit.mjs';
import {related,tier,categories} from './curation.mjs';
import {madeUp} from './exhibition.mjs';
import {pageFor} from './pages.mjs';

const portrait=m=>m.height>m.width;
const topline=p=>`<div class="case-topline"><a href="/work/" data-work-return>← All work</a><span>${categories(p).map(e).join(' / ')}</span></div>`;
function continueExploring(p,projects){
 const [similar,different]=related(p,projects);
 const card=(x,label)=>{if(!x)return '';const m=x.collectionCover||x.cover,screen=x.collectionFrame==='screen';
  return `<div class="case-next"><h2>${label}</h2><a href="/work/${e(x.slug)}/"><div class="case-next-media${screen?` artifact--screen tint-${e(x.collectionTint)}`:''}">${image(m,{sizes:'(max-width: 760px) 92vw, 44vw'})}</div><strong>${e(x.title)}</strong><span>${e(x.descriptor)}</span>${madeUp(m)?`<small>${e(m.caption)}</small>`:''}</a></div>`;};
 return `<nav class="case-related" aria-label="More work"><div class="case-related-grid">${card(similar,'Related work')}${card(different,'Something different')}</div><p class="case-related-foot"><a href="/work/" data-work-return>All work ${arrow}</a><a href="#top">Back up <span aria-hidden="true">↑</span></a></p></nav>`;
}

// Used when a project has no module in src/pages/.
function standard(p,kit){
 return kit.masthead()+(portrait(p.cover)?kit.split():kit.hero()+kit.intro())+kit.rest(p.layout==='investigation'?'Notes from the process':'A closer look');
}

export function renderProject(p,projects){
 const kit=kitFor(p,projects),page=pageFor(p.slug),body=(page?.render||standard)(p,kit),next=continueExploring(p,projects);
 if(page?.fullPage)return body.replace(/<\/main>\s*$/,`${next}</main>`);
 return `<main id="main" class="case-main layout-${e(p.layout)}" data-tier="${e(tier(p))}">${topline(p)}${body}${next}</main>`;
}
