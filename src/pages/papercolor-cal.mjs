// The demo face follows the layout constants of the real firmware (400 by 600, same regions and row pitch).
// Every face is in the HTML; the script only chooses which one is visible.
const DAYS=[
 {date:'Thursday 1 October',num:'01',weekday:'THURSDAY',word:'YESTERDAY',timed:[['07:30','blue','Swimming'],['18:30','red','Pasta night']]},
 {date:'Friday 2 October',num:'02',weekday:'FRIDAY',word:'TODAY',today:true,allday:[['yellow','Library books due']],timed:[['08:15','red','Dentist'],['16:00','blue','Piano lesson'],['19:00','green','Film night']]},
 {date:'Saturday 3 October',num:'03',weekday:'SATURDAY',word:'TOMORROW',timed:[['09:00','green','Market'],['11:00','blue','Bike ride'],['15:30','red','Birthday party']]},
 {date:'Sunday 4 October',num:'04',weekday:'SUNDAY',word:'IN 2 DAYS',timed:[]},
 {date:'Monday 5 October',num:'05',weekday:'MONDAY',word:'IN 3 DAYS',timed:[['07:00','green','Bins out'],['17:30','blue','Swimming lesson'],['20:00','red','Call Grandma']]}
];
const SEGMENTS={a:'6,0 47,0 39,9 14,9',b:'53,5 53,42 48,45 44,41 44,13',c:'48,46 53,49 53,86 44,78 44,50',d:'14,82 39,82 47,91 6,91',e:'5,46 9,50 9,78 0,86 0,49',f:'0,5 9,13 9,41 5,45 0,42',g:'8,45.5 13,41 40,41 45,45.5 40,50 13,50'};
const LIT=['abcdef','bc','abged','abgcd','fgbc','afgcd','afgedc','abc','abcdefg','abcdfg'];
const digit=(n,x)=>`<g transform="translate(${x} 18)">${[...LIT[n]].map(s=>`<polygon points="${SEGMENTS[s]}"/>`).join('')}</g>`;
const plural=n=>`${n} ${n===1?'event':'events'}`;

function face(day,index,e){
 const allday=day.allday||[],count=allday.length+day.timed.length,ink=day.today?'pc-white':'pc-ink';
 const rule=y=>`<rect class="pc-ink" x="20" y="${y+30}" width="360" height="2"/>`;
 const rows=allday.map(([colour,title],i)=>{const y=172+i*32;return `<rect class="pc-${colour}" x="20" y="${y+6}" width="76" height="18"/><text x="104" y="${y+22}" class="pc-small">${e(title)}</text>${rule(y)}`;}).join('')
  +day.timed.map(([time,colour,title],i)=>{const y=236+i*32;return `<text x="20" y="${y+23}" class="pc-text">${time}</text><rect class="pc-${colour}" x="90" y="${y+6}" width="6" height="18"/><text x="104" y="${y+22}" class="pc-small">${e(title)}</text>${rule(y)}`;}).join('');
 const list=[...allday.map(([,title])=>`${title}, all day`),...day.timed.map(([time,,title])=>`${time} ${title}`)].join('; ')||'nothing scheduled';
 return `<svg class="pc-face" data-face="${index}"${day.today?' data-today':' hidden'} viewBox="0 0 400 600" role="img" aria-label="${e(`${day.word.toLowerCase()}, ${day.date} 2026: ${list}`)}">
<rect class="pc-white" width="400" height="600"/><rect class="pc-${day.today?'blue':'green'}" width="400" height="172"/>
<g class="${ink}">${digit(+day.num[0],20)}${digit(+day.num[1],84)}<text x="153" y="43" class="pc-big">${day.weekday}</text><text x="153" y="80" class="pc-big">OCTOBER</text><text x="153" y="109" class="pc-text">2026</text><text x="20" y="153" class="pc-big">${day.word}</text></g>
<g class="pc-ink">${rows||'<text x="200" y="404" class="pc-text" text-anchor="middle">NOTHING SCHEDULED</text>'}
<rect y="556" width="400" height="2"/><text x="20" y="584" class="pc-small">${plural(count).toUpperCase()}</text><text x="134" y="584" class="pc-small">UPDATED FRI <tspan data-updated>04:00</tspan></text><text x="380" y="584" class="pc-small" text-anchor="end">95%</text></g></svg>`;
}

const at=(h,m=0)=>((h*60+m)/14.4).toFixed(3)+'%';
const strip=()=>`<div class="pc-night"><h3>Awake at four, then off</h3>
<div class="pc-strip" role="img" aria-label="A 24-hour strip. One thin mark at 04:00 shows the daily wake-up. The rest of the day the computer is powered off."><div class="pc-strip-bar"><i style="left:${at(4)}"></i><i class="pc-press" data-press hidden style="left:${at(9,12)}"></i></div>
<div class="pc-strip-hours">${[0,4,8,12,16,20,24].map(h=>`<span style="left:${at(h)}"${h%8?' class="pc-odd"':''}>${String(h).padStart(2,'0')}:00</span>`).join('')}</div></div>
<p>The yellow mark is the whole working day, drawn wider than life so you can see it.<span class="needs-script"> Press a button and this sample wakes again, at 09:12.</span></p></div>`;

export function render(p,kit){
 const {e}=kit;
 return `<section class="pc-open" aria-label="About the project">${kit.hero(kit.pick('fridge-1128'),{fit:'cover',ratio:'1128/1640',sizes:'(max-width: 760px) 100vw, 470px'})}<div class="pc-open-text">${kit.masthead()}${kit.story()}${kit.facts()}</div></section>
<section class="pc-demo" data-demo="papercolor" data-band="blue" aria-labelledby="pc-demo-title"><div class="pc-demo-grid">
<div class="pc-demo-text"><h2 id="pc-demo-title">Blue means today. Any other day is green.</h2>
<div class="needs-script"><div class="pc-buttons" role="group" aria-label="The calendar’s three buttons"><button type="button" class="control" data-step="-1">Back a day</button><button type="button" class="control" data-step="1">Forward a day</button><button type="button" class="control" data-fetch>Fetch again</button></div><p class="pc-said" role="status" data-said></p></div>
<p class="pc-note">An illustrative recreation of the calendar’s face. The events are fictional and the colours are matched by eye.</p></div>
<div class="pc-device">${DAYS.map((d,i)=>face(d,i,e)).join('')}</div></div>${strip()}</section>
<section class="pc-look" aria-labelledby="pc-look-title"><h2 id="pc-look-title">The panel has six flat colours</h2><div class="pc-look-grid">${kit.figure(kit.pick('face-720'),{sizes:'(max-width: 760px) 92vw, 500px'})}<ul class="pc-inks" aria-label="The six colours">${['Black','White','Yellow','Red','Blue','Green'].map(c=>`<li class="pc-ink-${c.toLowerCase()}">${c}</li>`).join('')}</ul></div></section>
<section class="pc-cradle" aria-labelledby="pc-cradle-title"><div class="pc-cradle-head"><h2 id="pc-cradle-title">A cradle for the fridge door</h2><p>Retainers hold the calendar in from the front. Four magnet pockets, 6 × 2 mm each, sit in the back.</p></div>${kit.figure(kit.pick('cradle-1600'),{fit:'cover',ratio:'16/9',sizes:'(max-width: 760px) 128vw, 60vw'})}<p class="project-links">${kit.links(p.links.filter(l=>l.label==='Cradle files').map(l=>({...l,label:'Print the cradle'})))}</p></section>${kit.rest()}`;
}
