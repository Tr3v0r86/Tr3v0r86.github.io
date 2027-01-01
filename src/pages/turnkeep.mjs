// Turnkeep. It opens on the photograph of version 1, then shows version 2, where the illustration is the diagram.

// Outlines are traced in the illustration's own flat plan (x across, y towards you; the tray is the first 267 units), then tilted with its matrix.
const W=672,H=538,LEFT=64,TOP=34;
const at=(x,y)=>`${(.866*x+.5*y+78-LEFT).toFixed(1)} ${(-.354*x+.612*y+184-TOP).toFixed(1)}`;
const shape=points=>`M${points.map(([x,y])=>at(x,y)).join('L')}Z`;
const base=points=>shape(points.map(([x,y])=>[x,y+267]));
const disc=(x,y)=>shape(Array.from({length:20},(_,i)=>[x+17*Math.cos(i*Math.PI/10),y+17*Math.sin(i*Math.PI/10)]));
const parts=[
 {id:'screen',name:'Screen',note:'It stands upright and shows one character: health in the biggest type, then whatever they can still use. The battery sits underneath.',d:base([[224,12],[323,12],[323,208],[224,208]])},
 {id:'buttons',name:'Buttons',note:'The left one is always minus and the right one is always plus. Pressing both together does the rest.',d:base([[226,210],[321,210],[321,256],[226,256]])},
 {id:'dice',name:'Dice',note:'Seven pockets, one for each die in a set.',d:base([[3,-12],[216,-12],[216,98],[80,98],[80,262],[3,262]])+base([[331,-14],[427,-14],[427,262],[331,262]])},
 {id:'mini',name:'Mini',note:'One bay for the character’s figure. It travels on its side, and the width of its base decides how tall the case has to be.',d:base([[82,62],[130,44],[216,102],[216,260],[82,260]])},
 {id:'tray',name:'Tray',note:'The lid, turned over. It docks along the back, so the box and the rolling tray sit on the table as one piece.',d:shape([[0,0],[431,0],[431,267],[0,267]])},
 {id:'magnets',name:'Magnets',note:'Sixteen small discs. Twelve hold the lid shut and four hold the tray. Nothing covers them this time.',d:[[16,16],[16,78],[415,16],[80,251],[199,251],[415,251],[80,283],[199,283],[415,283],[16,456],[16,518],[415,518]].map(c=>disc(...c)).join('')}
];

const overlay=`<svg class="tk-marks needs-script" viewBox="0 0 ${W} ${H}" aria-hidden="true" focusable="false">${parts.map(p=>`<g data-shape="${p.id}"><path class="tk-shade" fill-rule="evenodd" d="M0 0H${W}V${H}H0Z${p.d}"/><path class="tk-line" d="${p.d}"/></g>`).join('')}</svg>`;

const screens=[
 ['main','The sheet','Health, armour and what’s left to use.'],
 ['damage','Count it in','Tap minus once for each point, or hold it to count in fives. It applies itself after a pause.'],
 ['pools','Pools','Tap both for spell slots, class features and hit dice. Undo lives here too.'],
 ['rest','Rests','Hold both. It shows what each rest gives back before you choose.']
];
const works=['The new firmware runs on a real board.','A character sent from a PC arrives by USB cable and by Bluetooth, and is still there after a restart.','The case has been test printed, and the board fits snugly.'];
const waiting=['Sending from the web app to a real box, and anything on a phone.','The newest print, with a small cap over the two buttons.','Battery life. I haven’t measured it.','A party screen, so boxes near each other can share health. It’s written, but it hasn’t run on a radio.'];

export function render(p,kit){
 const {e}=kit;
 const art=kit.figure(kit.pick('v2-case'),{cls:'tk-art',sizes:'(max-width: 1000px) 100vw, 60vw'}).replace('</div>',overlay+'</div>');
 const anatomy=`<section class="tk-anatomy" aria-labelledby="tk-anatomy-title"><h2 id="tk-anatomy-title">Version 2 starts with what goes inside</h2><div class="tk-parts"><p class="tk-hint needs-script">Choose a part to find it in the picture.</p>${parts.map(x=>`<div class="tk-part"><button type="button" class="needs-script" data-part="${x.id}" aria-pressed="false" aria-describedby="tk-note-${x.id}">${e(x.name)}</button><h3>${e(x.name)}</h3><p id="tk-note-${x.id}">${e(x.note)}</p></div>`).join('')}</div></section>`;
 const screen=([id,title,note])=>`<li>${kit.figure(kit.pick('v2-screen-'+id),{caption:'',sizes:'170px'})}<div><h3>${e(title)}</h3><p>${e(note)}</p></div></li>`;
 const list=(title,items)=>`<div><h3>${e(title)}</h3><ul>${items.map(x=>`<li>${e(x)}</li>`).join('')}</ul></div>`;

 return `<section class="tk-open" aria-label="About the project">${kit.hero(p.cover,{sizes:'(max-width: 760px) 100vw, 46vw'})}<div class="tk-open-text">${kit.masthead()}${kit.story()}${kit.facts()}</div></section>
<section class="tk-first" aria-labelledby="tk-first-title"><div class="tk-first-text"><h2 id="tk-first-title">Why I started again</h2><p>Version 1 was a real case that I could hold and use, and that’s how I found out what was wrong with it. It was too big to carry easily. I’d wrapped the outside, and the wrap stopped the magnets from holding. The lid warped until it no longer sat flat. And the screen took too many clicks.</p><p>So version 2 has no wrap, fewer clicks and no room for a pen.</p></div>${kit.figure(kit.pick('turnkeep-in-hand'))}</section>
<section class="tk-case" data-demo aria-label="Version 2">${art}${anatomy}</section>
<section class="tk-cad" aria-labelledby="tk-cad-title"><div class="tk-head"><h2 id="tk-cad-title">108 by 67 by 29 millimetres</h2><p>There’s no hinge. The lid lifts off, turns over and snaps to the back.</p></div>${kit.figure(kit.pick('v2-cad-closed'),{caption:'Closed · CAD model',sizes:'(max-width: 760px) 92vw, 30vw'})}${kit.figure(kit.pick('v2-cad-docked'),{caption:'Open, with the tray docked · CAD model',sizes:'(max-width: 760px) 92vw, 30vw'})}${kit.figure(kit.pick('v2-cad-exploded'),{caption:'In pieces · CAD model, with stand-in shapes for the dice, mini, board and battery',sizes:'(max-width: 760px) 92vw, 30vw'})}</section>
<section class="tk-screens" aria-labelledby="tk-screens-title"><div class="tk-head"><h2 id="tk-screens-title">Two buttons, no menus</h2><p>These pictures come from the firmware simulator. Mara Vale is made up.</p></div><ol>${screens.map(screen).join('')}</ol></section>
<section class="tk-app" aria-labelledby="tk-app-title"><div class="tk-app-text"><h2 id="tk-app-title">Make the character in a browser, play without one</h2><p>The web app previews the box’s own screen, so you can see how a character will look. Characters stay in your own browser and nothing is uploaded. Once one is on the box, it doesn’t need a phone or a network.</p><p>Sending needs Chrome or Edge. Safari and Firefox can edit and back up, but they can’t send.</p><p class="project-links"><a href="/turnkeep/app/">Open the web app ${kit.arrow}</a></p></div>${kit.figure(kit.pick('v2-app-editor'),{cls:'tk-phone',sizes:'(max-width: 760px) 80vw, 360px'})}${kit.figure(kit.pick('v2-screen-receiving'),{cls:'tk-receiving',caption:'The box, partway through receiving a character · firmware simulator',sizes:'170px'})}</section>
<section class="tk-state" aria-labelledby="tk-state-title"><h2 id="tk-state-title">Where it is now</h2><div class="tk-lists">${list('Working',works)}${list('Not yet',waiting)}<div><h3>Make your own</h3><ul class="tk-files"><li><a href="https://github.com/Tr3v0r86/turnkeep/tree/v2/v2/cad">Version 2 CAD ${kit.arrow}</a></li><li><a href="https://github.com/Tr3v0r86/turnkeep/tree/v2/firmware">Firmware and simulator ${kit.arrow}</a></li><li><a href="https://github.com/Tr3v0r86/turnkeep/tree/main/hardware">Version 1 files and build guide ${kit.arrow}</a></li></ul></div></div></section>
${kit.rest('More from the bench')}`;
}
