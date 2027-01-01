// The court is drawn to scale in metres: 20 x 10, service lines 6.95 m from the net, glass behind and
// 4 m round each corner, mesh in between. padlano.js runs the sample rotation; this is its first round.
const lines=`<path class="pd-mesh" d="M4-.14H16M4 10.14H16"/><path class="pd-glass" d="M4-.14H-.14V10.14H4M16-.14H20.14V10.14H16"/><path class="pd-line" d="M3.05 0V10M16.95 0V10M3.05 5H16.95"/><path class="pd-net" d="M10-.3V10.3"/>`;
const landscape='<svg class="pd-lines pd-lines--wide" viewBox="0 0 20 10" aria-hidden="true" focusable="false">'+lines+'</svg>';
const portrait='<svg class="pd-lines pd-lines--tall" viewBox="0 0 10 20" aria-hidden="true" focusable="false"><g transform="matrix(0 1 1 0 0 0)">'+lines+'</g></svg>';

const players=['Ada','Ben','Cleo','Dev','Eli','Fay','Gus'];
const names=(from,to)=>players.slice(from,to).map(n=>`<li class="pd-player">${n}</li>`).join('');
const court=(n,body)=>`<div class="pd-half${n===2?" is-empty":""}" data-court="${n}"><h3>Court ${n}</h3><div class="pd-court">${landscape}${body}</div></div>`;
const pair=(n,side,list)=>`<ul class="pd-pair" aria-label="Court ${n}, ${side} pair">${list}</ul>`;

function rotation({section,choices}){
 return section({id:'pd-rotation',title:'Seven people, two courts',lede:'Padel is two against two, so seven people fill one court and three sit out. Move it on a few rounds and watch the rests even out.',cls:'pd-rotation',html:`<div data-demo="rotation">
<div class="pd-setup needs-script"><div><span aria-hidden="true">Players</span>${choices('players','Players at the start',[5,6,7,8,9].map(n=>[n,n]),2)}</div><div><span aria-hidden="true">Courts</span>${choices('courts','Courts booked',[[1,1],[2,2]],1)}</div></div>
<div class="pd-round"><p class="pd-round-number">Round <b data-round>1</b></p><div class="pd-actions needs-script"><button type="button" class="control pd-next" data-next>Next round</button><button type="button" class="control" data-late>Add a latecomer</button><button type="button" class="control" data-reset>Start again</button></div></div>
<div class="pd-courts">${court(1,pair(1,'first',names(0,2))+pair(1,'second',names(2,4)))}${court(2,`${pair(2,'first','')}${pair(2,'second','')}<p class="pd-empty" data-empty>Empty. Needs one more player.</p>`)}<div class="pd-bench"><h3>Resting this round</h3><ul data-bench>${names(4,7)}</ul></div></div>
<ul class="pd-board" data-board aria-label="Rounds played and rested" style="--n:7">${players.map((n,i)=>`<li${i<4?' class="is-on"':''}><strong>${n}</strong><span><b>${+(i<4)}</b> played</span><span><b>${+(i>3)}</b> rested</span></li>`).join('')}</ul>
<p class="pd-status" role="status" data-status>Everyone has rested 0 or 1 rounds, never more than one apart.</p>
<p class="pd-note">This is a sample I made for this page, with invented players. It isn’t the app’s own rotation. Its rule: whoever has rested least sits out next, then the pairs who’ve partnered least go on together. A latecomer starts level with whoever has rested most, so they’re last in line to sit out.</p></div>`});
}

export function render(p,kit){
 const {e,arrow}=kit,app=p.links.find(l=>l.href.includes('padlano.com'));
 return `<section class="pd-hero" aria-label="${e(p.title)}"><div class="pd-court pd-court--hero">${landscape}${portrait}${kit.masthead()}${app?`<a class="pd-cta" href="${e(app.href)}">${e(app.label)} ${arrow}</a>`:''}${kit.hero(p.cover,{sizes:'(max-width: 760px) 62vw, 330px'})}<p class="pd-scale">Court drawn to scale, 20 by 10 metres</p></div></section>`
 +kit.intro()
 +rotation(kit)
 +`<section class="case-section pd-start" aria-labelledby="pd-start">${kit.figure(kit.pick('padlano-players'),{sizes:'(max-width: 760px) 60vw, 250px'})}<div><h2 id="pd-start">In the app, you start with who’s there</h2><dl><div><dt>Names and courts</dt><dd>Add the players, pick one court or two, then shuffle and start.</dd></div><div><dt>Running late</dt><dd>People can join after the first round.</dd></div><div><dt>Sitting out</dt><dd>When people sit out, the ranking goes by average points.</dd></div><div><dt>Accounts</dt><dd>None needed. Sharing a session is up to you.</dd></div></dl></div></section>`
 +kit.section({id:'pd-puck',title:'Related experiment: a puck that keeps score',lede:'This is a separate device, still on paper and in parts. The sketches aren’t features of the web app.',tone:'dark',cls:'pd-puck',html:`<div class="pd-puck-grid">${kit.figure(kit.pick('puck-sketches'),{fit:'cover',ratio:'3/2',sizes:'(max-width: 760px) 92vw, 58vw'})}${kit.figure(kit.pick('padlanoplanning'),{sizes:'(max-width: 760px) 70vw, 290px'})}</div>`})
 +kit.rest();
}
