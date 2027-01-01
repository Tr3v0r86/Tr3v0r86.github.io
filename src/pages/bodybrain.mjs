// Opens on the interface concept, then widens into the week behind it. The week is a radio group styled by
// bodybrain.css, so it works without a script.
//
// The sample week agrees with public/prototypes/bodybrain/: 52 + 73 + 61 = 186 minutes in 3 of 4 sessions,
// protein averages 128 g and steps average 7,840. Change one and the other has to follow.
const plan={done:'logged',missed:'planned, not logged',rest:'no session planned'};
const days=[
 {id:'mon',day:'Monday',min:52,plan:'done',protein:119,sleep:7.5,steps:5240,title:'A normal start',note:'The first session is logged, after one of the longer nights.',next:'Keep this session.'},
 {id:'tue',day:'Tuesday',plan:'rest',protein:135,sleep:7.2,steps:7580,title:'A rest day, as planned',note:'Protein, sleep and steps all sit close to the week’s average.',next:'Stays a rest day.'},
 {id:'wed',day:'Wednesday',min:73,plan:'done',protein:109,sleep:6.4,steps:9100,title:'The longest session',note:'It also has the lowest protein of the week, on a shorter night.',next:'Keep this session.'},
 {id:'thu',day:'Thursday',plan:'missed',protein:149,sleep:5.9,steps:5790,title:'The session that didn’t happen',note:'In a training app this is one missed workout. Next to the other lines, it follows the longest session and the shortest night.',next:'Move this session.'},
 {id:'fri',day:'Friday',min:61,plan:'done',protein:123,sleep:6.3,steps:10750,title:'Back in, and on my feet',note:'The third session is logged, on the day with the most steps.',next:'Keep this session.'},
 {id:'sat',day:'Saturday',plan:'rest',protein:135,sleep:8,steps:9520,title:'Room in the day',note:'Nothing was planned, and it follows the longest night of the week.',next:'Takes Thursday’s session.'},
 {id:'sun',day:'Sunday',plan:'rest',protein:126,sleep:7.7,steps:6900,title:'A quiet end',note:'No session, and fewer steps than average.',next:'Stays a rest day.'}
];
const chosen='thu';
const thousands=n=>n.toLocaleString('en-GB');
const lane=(name,total,detail)=>`<div class="bb-lane"><strong>${name}</strong><span>${total}</span><span class="bb-lane-detail">${detail}</span></div>`;
const cell=(name,value,share,text)=>`<span class="bb-cell bb-${name}"><span class="bb-plot" aria-hidden="true"><span class="bb-mark" style="--v:${share.toFixed(3)}"></span></span><span class="bb-value"><span class="bb-sr">, ${text} </span>${value}</span></span>`;

function week(){
 const column=d=>`<label class="bb-day bb-day--${d.plan}"><input type="radio" name="bb-day" id="bb-${d.id}"${d.id===chosen?' checked':''}><span class="bb-name"><span aria-hidden="true">${d.day.slice(0,3)}</span><span class="bb-sr">${d.day}</span></span>${
  cell('training',d.min?`${d.min} min`:d.plan==='missed'?'missed':'rest',(d.min||0)/80,`training, ${plan[d.plan]}:`)}${
  cell('protein',`${d.protein} g`,(d.protein-90)/70,'protein')}${
  cell('sleep',`${d.sleep.toFixed(1)} h`,d.sleep/9,'sleep the night before')}${
  cell('steps',thousands(d.steps),d.steps/12000,'steps')}</label>`;
 return `<fieldset class="bb-week"><legend class="bb-sr">Choose a day to read</legend><div class="bb-lanes">${
  lane('Training','186 min','in 3 of 4 planned sessions')}${lane('Protein','128 g','a day on average')}${lane('Sleep','7.0 h','a night on average')}${lane('Steps','7,840','a day on average')}</div>${days.map(column).join('')}</fieldset>`;
}
const reading=()=>`<div class="bb-reading" aria-live="polite">${days.map(d=>`<div class="bb-read" data-day="${d.id}"><h3>${d.day}: ${d.title.charAt(0).toLowerCase()+d.title.slice(1)}</h3><p>${d.note}</p><p class="bb-next"><span>For next week</span> ${d.next}</p></div>`).join('')}</div>`;
function decision(){
 const word={done:'Logged',missed:'Missed',rest:'Rest',planned:'Planned'};
 const row=(label,states)=>`<tr><th scope="row">${label}</th>${states.map(s=>`<td><span class="bb-dot bb-dot--${s}" aria-hidden="true"></span><span class="bb-sr">${word[s]}</span></td>`).join('')}</tr>`;
 const next=days.map(d=>d.id==='thu'?'rest':d.id==='sat'||d.plan==='done'?'planned':'rest');
 return `<div class="bb-decision"><h3>One decision: move Thursday’s session to Saturday</h3><table><caption class="bb-sr">Sessions this week and next week, by day</caption><thead><tr><td></td>${days.map(d=>`<th scope="col" abbr="${d.day}"><span aria-hidden="true">${d.day[0]}</span><span class="bb-sr">${d.day}</span></th>`).join('')}</tr></thead><tbody>${row('This week',days.map(d=>d.plan))}${row('Next week',next)}</tbody></table><p>The rest of the block stays as it was. One week can’t show a cause, so it’s one change and then another look. Once a block is agreed, Bodybrain can write it into Hevy.</p></div>`;
}

export function render(p,kit){
 const phone={fit:'cover',sizes:'(max-width: 760px) 92vw, 32vw'};
 return `<div class="bb-open">${kit.masthead({title:'Body<span>brain</span>'})}${kit.hero(p.cover,phone)}${kit.story()}${kit.facts()}</div>`
 +kit.section({id:'bb-week-title',title:'The same week, read across',lede:'Choose a day to read its training, food, sleep and movement together. This is an illustrative week and every number is fictional.',cls:'bb-band',html:`<div class="bb-demo">${week()}<div class="bb-outcome"><div class="bb-said">${reading()}<p class="bb-small">This is a way of looking at data. It isn’t health advice.</p></div>${decision()}</div></div>`})
 +kit.section({id:'bb-sources',title:'Five sources for one person',lede:'These concept screens still say Google Fit. Bodybrain now connects to Google Health.',html:`<div class="bb-sources">${kit.figure(kit.pick('bodybrain-intersection'),{sizes:'(max-width: 760px) 92vw, 62vw'})}${kit.figure(kit.pick('bodybrain-detail'),{...phone,sizes:'(max-width: 760px) 92vw, 26vw'})}</div>`})
 +kit.section({id:'bb-coaching',title:'Coaching other people isn’t built',lede:'This is only an idea for a weekly review with somebody else. Today Bodybrain has one user, and that’s me.',tone:'tint',cls:'bb-coaching',html:kit.figure(kit.pick('bodybrain-coaching'),{sizes:'(max-width: 1000px) 92vw, 60vw'})})
 +kit.rest();
}
