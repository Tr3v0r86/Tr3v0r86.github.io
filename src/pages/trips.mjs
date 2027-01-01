// Real guide screens lead. The small map below repeats the three fictional stops of /prototypes/trips/.
// Without trips.js every stop is open and the markers jump to it; the script turns them into a selection.
const stops=[
 {id:'orchard',name:'The orchard',text:'Something fresh for the road.',type:'Farm stop',x:106,y:247},
 {id:'village',name:'The village',text:'A short stroll and a coffee.',type:'Village walk',x:246,y:145},
 {id:'lookout',name:'The lookout',text:'Stay a while. Take it all in.',type:'River views',x:376,y:81}
];
// The part of the concept's map that is shown: x, y, width, height.
const view=[40,24,410,276];
const route='M106 247Q133 198 194 172T281 115 376 81';
const map=()=>`<div class="tr-map"><svg viewBox="${view.join(' ')}" aria-hidden="true" focusable="false"><path class="tr-island" d="M57 270Q44 231 135 160T340 55Q408 33 429 53T394 117L208 249Q105 304 57 270"/><path class="tr-fields" d="m95 249 52-56 70-33 69-55 83-35 25 8-55 41-90 54-62 46Z"/><path class="tr-lanes" d="m117 208 39 30m17-71 44 34m29-83 35 35m40-69 29 31"/><path class="tr-route" d="${route}"/><path class="tr-route tr-route--done" pathLength="100" d="${route}"/><text x="84" y="142" transform="rotate(-37 84 142)">Saint Lawrence River</text></svg><nav aria-label="Stops on the map">${stops.map((s,i)=>`<a href="#stop-${s.id}" data-stop="${i}" style="left:${((s.x-view[0])/view[2]*100).toFixed(2)}%;top:${((s.y-view[1])/view[3]*100).toFixed(2)}%"><span aria-hidden="true">${i+1}</span><b>${s.name}</b></a>`).join('')}</nav></div>`;
const list=()=>`<ol class="tr-stops">${stops.map((s,i)=>`<li id="stop-${s.id}" data-item="${i}"><h3><a href="#stop-${s.id}" data-stop="${i}"><span aria-hidden="true">${i+1}</span>${s.name}</a></h3><div class="tr-detail"><p>${s.text}</p><p class="tr-type">${s.type}</p><button type="button" class="control needs-script" data-visit="${i}"><span>Mark as visited</span><span class="tr-sr">: ${s.name}</span></button></div></li>`).join('')}</ol>`;

export function render(p,kit){
 const {e,arrow}=kit,concept=p.links.find(l=>l.href.startsWith('/prototypes/'));
 const phones=`<div class="tr-phones">${kit.hero(kit.pick('mobile-guide'),{sizes:'(max-width: 760px) 66vw, 390px'})}${kit.figure(kit.pick('mobile-home'),{fit:'cover',ratio:'390/560',sizes:'(max-width: 760px) 44vw, 280px'})}</div>`;
 const tall={fit:'cover',ratio:'1440/2480',sizes:'(max-width: 760px) 44vw, 24vw'};
 return kit.masthead()
 +`<div class="tr-sheet">${kit.split(phones)}${kit.decision('Why does the basilica come first?','Its interior closes at 4 pm on Mondays, and the day starts around 10:30. Doing the island first would mean arriving too late, so the guide turns the loop around. After the basilica, nothing else has a deadline.')}</div>`
 +kit.section({id:'tr-journey',title:'Follow a day around the island',lede:'Pick a stop on the map. These three are fictional, taken from my interface concept, and your ticks disappear when you leave.',cls:'tr-journey',html:`<div class="tr-walk" data-demo="trip" data-at="0">${map()}<div class="tr-side">${list()}<div class="tr-foot needs-script"><button type="button" class="control" data-onward>Next stop</button><p role="status" data-status>Stop 1 of 3. 0 visited.</p></div></div><p class="tr-key">Illustrative map, not for navigation</p></div>`})
 +`<section class="case-section tr-concept" aria-labelledby="tr-concept"><div class="tr-concept-text"><h2 id="tr-concept">The same day as a fuller concept</h2><p>This interface concept opens on the map. It isn’t the live guide, and its content is fictional.</p>${concept?`<p><a class="tr-open" href="${e(concept.href)}">Open the concept ${arrow}</a></p>`:''}</div>${kit.figure(p.cover,tall)}${kit.figure(kit.pick('trips-detail'),tall)}</section>`
 +kit.rest();
}
