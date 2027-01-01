// A small fictional archive to search, laid out as a contact sheet. Pictures are crops of one AI-generated
// sheet of material studies, positioned in CSS; `crop` is x, y and width in pixels of the 1122 x 1402 original,
// always 4:3.
const sheet={src:'/media/databank-material-studies-1122.webp',w:1122,h:1402};
const types={photograph:'Photograph',artwork:'Artwork',quote:'Quote'};
const fine='Good enough for print';
// `hold` is the reason an item can't be reused yet. An item without one has been reviewed.
const records=[
 {id:'light',type:'photograph',page:8,title:'Light through material',crop:[0,20,556],tags:'colour orange blue acetate shadow',attribution:'Needs a person to check',permission:'Not confirmed',quality:fine,hold:'Nobody has checked the attribution yet.'},
 {id:'third-colour',type:'quote',page:8,title:'Blue over orange makes a third colour.',tone:'blue',tags:'light colour acetate',attribution:'Needs a person to check',permission:'Not confirmed',quality:'Wording not compared with the page',hold:'The wording hasn’t been compared with the source page.'},
 {id:'light-crop',type:'photograph',page:9,title:'Light, closer crop',crop:[150,95,380],tags:'colour orange blue acetate duplicate',attribution:'Needs a person to check',permission:'Not confirmed',quality:'Possible duplicate of Light through material',hold:'Somebody has to decide which of the two to keep.'},
 {id:'stones',type:'photograph',page:10,title:'Stones and copper wire',crop:[566,14,556],tags:'stone metal dark wire',attribution:'Checked',permission:'Confirmed',quality:fine},
 {id:'copper',type:'quote',page:11,title:'The copper stays where you bend it.',tone:'pink',tags:'metal wire',attribution:'Checked',permission:'Confirmed',quality:'Wording matches the page'},
 {id:'charcoal',type:'artwork',page:12,title:'Charcoal loops',crop:[0,530,310],tags:'drawing paper black',attribution:'Checked',permission:'Confirmed',quality:'Small file, for screens only'},
 {id:'leaf',type:'artwork',page:12,title:'Leaf study, detail',crop:[232,492,324],tags:'drawing pencil paper plant',attribution:'Checked',permission:'Not confirmed',quality:'Small file, for screens only',hold:'The attribution is clear, but permission isn’t confirmed.'},
 {id:'card',type:'photograph',page:14,title:'Folded card structure',crop:[566,484,556],tags:'paper yellow pink arch shadow',attribution:'Checked',permission:'Confirmed',quality:fine,marked:true},
 {id:'bowl',type:'artwork',page:16,title:'Glazed clay bowl',crop:[0,962,556],tags:'ceramic blue white',attribution:'Checked',permission:'Confirmed',quality:fine},
 {id:'clay',type:'quote',page:17,title:'Wet clay keeps the mark of whatever touched it last.',tone:'ochre',tags:'ceramic',attribution:'Checked',permission:'Confirmed',quality:'Wording matches the page'},
 {id:'thread',type:'photograph',page:18,title:'Red thread on a spool',crop:[575,972,372],tags:'textile wood',attribution:'Checked',permission:'Confirmed',quality:'Small file, for screens only'},
 {id:'rings',type:'photograph',page:18,title:'Wooden rings and net',crop:[776,1042,346],tags:'textile wood shadow',attribution:'Needs a person to check',permission:'Not confirmed',quality:'Small file, for screens only',hold:'Nobody has checked the attribution yet.'}
];
const page=r=>`page ${String(r.page).padStart(2,'0')}`;
const pct=n=>`${n.toFixed(2)}%`;
function position([x,y,w]){const h=w*.75;return `background-size:${pct(sheet.w/w*100)} auto;background-position:${pct(x/(sheet.w-w)*100)} ${pct(y/(sheet.h-h)*100)}`;}
const picture=(r,e)=>r.type==='quote'
 ?`<div class="db-picture db-quote db-quote--${r.tone}"><p>${e(r.title)}</p></div>`
 :`<div class="db-picture" role="img" aria-label="${e(r.title)}" style="${position(r.crop)}"></div>`;

function frame(r,e,open){
 const data={title:r.title,kind:types[r.type],source:`Example publication, ${page(r)}`,attribution:r.attribution,permission:r.permission,quality:r.quality,hold:r.hold||''};
 return `<li class="db-frame" id="db-${r.id}" data-type="${r.type}" data-words="${e(`${r.title} ${types[r.type]} ${page(r)} ${r.tags}`.toLowerCase())}"${Object.entries(data).map(([k,v])=>` data-${k}="${e(v)}"`).join('')}${r.marked?' data-marked':''}>${picture(r,e)}<p class="db-label" id="db-${r.id}-label"><span>${r.type==='quote'?'Quote':e(r.title)}</span><span><span class="db-page">p. ${String(r.page).padStart(2,'0')}</span> ${r.hold?'Waiting':'Reviewed'}</span></p><button type="button" class="needs-script" aria-pressed="${open}" aria-label="Open ${e(r.title)}" aria-describedby="db-${r.id}-label"></button></li>`;
}
function archive({e}){
 const open=records[0],marked=records.filter(r=>r.marked);
 const filters=[['all','All'],['photograph','Photographs'],['artwork','Artwork'],['quote','Quotes']];
 const field=(key,label,value)=>`<div><dt>${label}</dt><dd data-field="${key}">${e(value)}</dd></div>`;
 return `<section class="db-archive" aria-labelledby="db-archive-title" data-demo>
<div class="db-sheet"><h2 id="db-archive-title">Look for one yourself</h2><p class="db-intro">A sample archive with twelve made-up records. The pictures are AI-generated material studies and the quotes are placeholder text.</p>
<div class="db-tools needs-script"><div class="db-search"><label for="db-search">Search by material, title or page</label><input id="db-search" type="search" autocomplete="off" placeholder="copper, shadow, page 12"></div><div class="case-choices" role="group" aria-label="Type of material">${filters.map(([v,t],i)=>`<button type="button" class="control" data-filter="${v}" aria-pressed="${!i}">${t}</button>`).join('')}</div></div>
<p class="db-count" role="status">${records.length} records</p>
<ul class="db-frames">${records.map((r,i)=>frame(r,e,!i)).join('')}</ul>
<div class="db-empty" hidden><p>Nothing in the sample matches that.</p><button type="button" class="control" data-clear>Show everything</button></div>
<div class="db-tray"><h3>Marked for reuse</h3><ul>${marked.map(r=>`<li>${e(r.title)}, ${page(r)}</li>`).join('')}</ul></div></div>
<div class="db-inspector"><div class="db-open"><div class="db-preview">${picture(open,e)}</div>
<h3 data-field="title">${e(open.title)}</h3>
<dl>${field('kind','Type',types[open.type])}${field('source','Source',`Example publication, ${page(open)}`)}<div><dt>Original</dt><dd>Kept beside the extract</dd></div>${field('attribution','Attribution',open.attribution)}${field('permission','Permission',open.permission)}${field('quality','Quality',open.quality)}</dl>
<div class="db-verdict" data-state="waiting"><p class="db-state" role="status"><strong>Waiting for review</strong> <span>${e(open.hold)}</span></p><button type="button" class="control db-mark needs-script" disabled>Mark for reuse</button></div>
<p class="db-note">Marking a record only shortlists it. A person still makes the final choice to publish.</p></div></div></section>`;
}

export function render(p,kit){
 const half={sizes:'(max-width: 760px) 92vw, 30vw'};
 return kit.masthead()
 +`<section class="db-spread" aria-label="About the project">${kit.hero(p.cover,half)}<div class="db-text">${kit.story()}${kit.facts()}</div>${kit.figure(kit.pick('databank-inspector'),half)}</section>`
 +archive(kit)
 +kit.rest('From a finished PDF to something I can use again');
}
