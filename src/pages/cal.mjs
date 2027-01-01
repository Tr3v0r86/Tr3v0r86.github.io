// The invented day in the simulator captures. Hours are decimals.
const day=[
 ['Morning walk',8.5,9,'#2adb8f'],
 ['Creative work',9,10,'#b98cf2'],
 ['Design review',10.5,11,'#ff9d7c'],
 ['Lunch break',12,13,'#2adb8f'],
 ['Reading hour',14,15,'#ffd876']
];
const from=8,to=15,clock=h=>`${String(Math.floor(h)).padStart(2,'0')}:${h%1?'30':'00'}`;

const list=day.map(([name,a, ,c],i)=>{const y=18+i*66;return `<rect x="14" y="${y}" width="332" height="58" rx="16" fill="${c}"/><text x="30" y="${y+36}" class="t">${clock(a)}</text><text x="98" y="${y+37}" class="n">${name}</text>`;}).join('');
const at=(h,r)=>{const a=(h%12)/12*2*Math.PI;return `${(180+r*Math.sin(a)).toFixed(1)} ${(180-r*Math.cos(a)).toFixed(1)}`;};
const ring=Array.from({length:12},(_,h)=>`<path d="M${at(h,h%3?136:130)}L${at(h,142)}" stroke="#191a1c" stroke-width="2"/>`).join('')+day.map(([,a,b,c])=>`<path d="M${at(a+.04,160)}A160 160 0 0 1 ${at(b-.04,160)}" stroke="${c}" stroke-width="28" fill="none"/>`).join('')+'<text x="180" y="158" class="t m">08:30</text><text x="180" y="196" class="n m" font-size="29">Morning walk</text><text x="180" y="226" class="s m">and four more</text>';
const next='<circle cx="180" cy="180" r="180" fill="#2adb8f"/><text x="180" y="98" class="t m">08:30 to 09:00</text><text x="180" y="176" class="n m" font-size="62">Morning</text><text x="180" y="238" class="n m" font-size="62">walk</text><text x="180" y="290" class="s m">in 2 h 55</text>';
// [id, button, events in view, what you gain and lose, drawing, description]
const studies=[
 ['built','As built','0 1','Two events with names and times. The rest of the day is a turn of the dial away.'],
 ['list','Whole list','0 1 2 3 4','All five fit the square. The circle cuts the start times off the first and the last.',list,'Five events stacked as a list. The circular edge cuts off the first and last rows.'],
 ['edge','Around the edge','0 1 2 3 4','All five events show as lengths of time on a clock face, and only the next one keeps its name.',ring,'Five coloured arcs placed around a clock face, with Morning walk named in the middle.'],
 ['next','Next only','0','One event, in the largest type of the four. Nothing says what comes after it.',next,'Morning walk fills the whole circle.']
];

export function render(p,kit){
 const {e}=kit;
 const faces=studies.map(([id,label, , ,svg,alt],i)=>`<div class="cal-face${i?' needs-script':' is-on'}" data-face="${id}">${svg?`<figure class="case-figure"><div class="case-figure-media"><svg viewBox="0 0 360 360" role="img" aria-label="${e(alt)}"><rect width="360" height="360" fill="#fff"/>${svg}</svg></div><figcaption>${e(label)} · illustrative study drawn for this page</figcaption></figure>`:kit.hero(p.cover,{sizes:'360px'})}</div>`).join('');
 return `<div class="cal-sky" data-demo data-cal>
${kit.masthead()}
<div class="cal-disc">${faces}</div>
<section class="cal-try" aria-labelledby="try"><h2 id="try">What survives the circle?</h2>
<p>A circle keeps about 79% of the square around it. What goes missing is the corners.</p>
<div class="needs-script cal-controls">${kit.choices('study','Layout for the day',studies.map(([id,label])=>[id,label]))}<button type="button" class="control" data-square aria-pressed="false">Show the corners</button></div>
<p class="cal-result" aria-live="polite">${e(studies[0][3])}</p>
<div hidden>${studies.map(s=>`<span data-note="${s[0]}" data-shows="${s[2]}">${e(s[3])}</span>`).join('')}</div></section>
<ol class="cal-line" aria-label="The same invented day as a line">${day.map(([name,a,b,c],i)=>`<li class="${i<2?'is-in':''}" style="--x:${((a-from)/(to-from)*100).toFixed(2)}%;--w:${((b-a)/(to-from)*100).toFixed(2)}%;--c:${c}"><i></i><strong>${name}</strong><span>${clock(a)} to ${clock(b)}</span></li>`).join('')}</ol>
<p class="cal-key needs-script">Filled blocks are the events you can find on the screen. “As built” is the real app in its simulator; the other three are studies I drew for this page.</p>
</div>
${kit.intro()}
<section class="cal-pair" aria-labelledby="turn"><h2 id="turn">Turn the dial and the day moves on</h2>
<div class="cal-field cal-field--sky">${kit.figure(kit.pick('trevos-cal-next'),{sizes:'360px'})}</div>
<div class="cal-field cal-field--cream">${kit.figure(kit.pick('trevos-home'),{sizes:'360px'})}</div></section>`;
}
