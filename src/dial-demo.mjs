// The playable scanner on the concept page. The server renders a complete picture; dial.js brings it to life.
export const dialPlaces=['Setagaya','Shinjuku','Kichijoji'];
const station=(id,name,mhz,kind,rarity,radiusKm,distanceKm)=>({id,name,mhz,kind,rarity,radiusKm,distanceKm});
export const dialStations=[
 station('a','Network station A',77.5,'Network','Common',60,[18,12,24]),
 station('b','College station B',80.5,'College','Rare',10,[4,13,12]),
 station('setagaya','FM Setagaya',83.4,'Community','Rare',10,[2.1,11,11]),
 station('c','Community station C',87.5,'Community','Rare',10,[14,6,13]),
 station('d','Community station D',89.8,'Community','Rare',10,[15,14,1.5]),
 station('e','Independent station E',92,'Independent','Uncommon',60,[9,5,15])
];
const pct=mhz=>`${((mhz-76)/19*100).toFixed(2)}%`;

export function renderDialDemo({escape}){
 const start=dialStations[2];
 const data=JSON.stringify({places:dialPlaces,stations:dialStations}).replace(/</g,'\\u003c');
 const places=dialPlaces.map((name,i)=>`<label><input type="radio" name="dial-place" value="${i}"${i?'':' checked'}><span>${escape(name)}</span></label>`).join('');
 const numerals=[76,80,84,88,92,95].map(n=>`<span style="left:${pct(n)}">${n}</span>`).join('');
 const slots=dialStations.map(s=>`<li class="dial-slot" data-slot="${s.id}"><span class="dial-empty"><span aria-hidden="true">?</span><span class="dial-sr">Not caught yet</span></span><span class="dial-card" hidden><strong>${escape(s.name)}</strong><span>${s.mhz.toFixed(1)} MHz</span><span>${s.kind} · ${s.rarity}</span><span data-where></span><span class="dial-stamp">Caught</span></span></li>`).join('');
 const flags=dialStations.map(s=>`<i class="dial-flag" data-flag="${s.id}" style="left:${pct(s.mhz)}" hidden></i>`).join('');
 const angle=((start.mhz-76)/19*270-135).toFixed(1);
 const notch=`<i class="dial-notch" data-notch aria-hidden="true" style="rotate:${angle}deg"></i>`;
 const lights=[-135,-90,-45,0,45,90,135].map(turn=>`<i class="dial-light dial-lit" style="--turn:${turn}deg" aria-hidden="true"></i>`).join('');
 return `<div class="dial-demo" data-dial-demo>
<p class="dial-nojs" data-nojs>Turn on JavaScript to play with the dial.</p>
<div data-live hidden><fieldset class="dial-places"><legend>Where are you?</legend><div>${places}</div></fieldset></div>
<div class="dial-device">
<i class="dial-aerial" aria-hidden="true"></i>
<div class="dial-case">
<div class="dial-screen">
<div class="dial-band"><div><p class="dial-city">Tokyo</p><p class="dial-hood" data-hood>${escape(dialPlaces[0])}</p></div><div class="dial-tally"><p class="dial-bandchip" data-band>New band</p><p data-bandcount>0 of 6 caught</p></div></div>
<div class="dial-tuner">
<div class="dial-scale"><div class="dial-static" data-static style="opacity:0" aria-hidden="true"></div><div class="dial-track" aria-hidden="true">${numerals}${flags}<i class="dial-pointer" data-pointer style="left:${pct(start.mhz)}"></i></div><span class="dial-bigstamp" data-bigstamp aria-hidden="true" hidden>Caught</span></div>
<div class="dial-readout"><p class="dial-freq"><span data-freq>${start.mhz.toFixed(1)}</span> <small>MHz</small></p><p class="dial-name" data-name aria-hidden="true">${escape(start.name)}</p></div>
<div class="dial-arrive" data-arrive aria-hidden="true" hidden><div class="dial-wipe"></div><p class="dial-arriveplace"><span data-arriveplace></span></p><p><span data-arrivecount></span></p></div>
</div>
<p class="dial-state" id="dial-state" data-state>Tuned in</p>
<div class="dial-progress"><div class="dial-bar" aria-hidden="true"><i data-ring></i></div><p><span data-time>0:00 of 1:00</span> <small>Sped up ten times here.</small></p></div>
</div>
<div class="dial-turn">
<div class="dial-strip"><i class="dial-thumb" data-still style="--at:${((start.mhz-76)/19).toFixed(3)}" aria-hidden="true"></i><div data-live hidden><input id="dial-tune" type="range" min="76" max="95" step="0.1" value="${start.mhz}" aria-describedby="dial-state" aria-valuetext="${start.mhz} megahertz, ${escape(start.name)}, tuned in"></div></div>
<label for="dial-tune">Turn the knob or slide here</label>
</div>
<div class="dial-knobbox" data-knobbox>${lights}
<div class="dial-knob" data-still>${notch}<span>Listen</span></div>
<div data-live hidden><button type="button" class="dial-knob" data-listen aria-disabled="false">${notch}<span data-label>Listen</span></button></div>
</div>
</div>
</div>
<p class="dial-status" role="status" data-status></p>
<p class="dial-hint" data-hint></p>
<div class="dial-book">
<div class="dial-bookhead"><p>Logbook</p><p data-count>0 of 6</p></div>
<ol class="dial-slots" aria-label="Logbook cards">${slots}</ol>
<div data-live hidden><button type="button" class="dial-again" data-again hidden>Start again</button></div>
</div><script type="application/json" id="dial-demo-data">${data}</script></div>`;
}
