// Parent Portal: a made-up school week to look through, then the two versions, then the staff side.
// The week is fictional. Event `ages` lists the groups it is for; an empty list means everyone.
const ages=[['all','Any age'],['3-5','Ages 3 to 5'],['6-11','Ages 6 to 11'],['12+','Ages 12 and up']];
const marks={parents:'For parents',children:'For children',closed:'No school'};
const week=[
 {id:'mon',short:'Mon',day:'Monday',date:8,events:[{title:'Swimming starts',kind:'children',ages:['6-11'],when:'9:00',where:'Pool',note:'Pack a towel and goggles.'}]},
 {id:'tue',short:'Tue',day:'Tuesday',date:9,events:[{title:'Story morning',kind:'parents',ages:['3-5'],when:'8:30',where:'Library',note:'Stay for one story after drop-off.'}]},
 {id:'wed',short:'Wed',day:'Wednesday',date:10,events:[{title:'Science evening',kind:'parents',ages:['12+'],when:'18:00',where:'Main hall',note:'Students show their experiments. Parents welcome.'}]},
 {id:'thu',short:'Thu',day:'Thursday',date:11,events:[{title:'Clay club, first session',kind:'children',ages:['6-11'],when:'15:15',where:'Art room',note:'Sign-up is open. Bring an old shirt.'},{title:'Bake stall',kind:'parents',ages:[],when:'14:30',where:'Front gate',note:'Small change is useful.'}]},
 {id:'fri',short:'Fri',day:'Friday',date:12,events:[{title:'Teacher training day',kind:'closed',ages:[],when:'All day',where:'',note:'No school for children.'}]},
 {id:'sat',short:'Sat',day:'Saturday',date:13,events:[{title:'Family football',kind:'parents',ages:[],when:'9:00',where:'Field',note:'For parents and children. All levels.'}]}
];
const today='thu';

function demo({e,choices}){
 const mark=kind=>`<span class="pp-mark pp-mark--${kind}" aria-hidden="true"></span>`;
 const forAges=ev=>e(ev.ages.join(' '));
 const label=ev=>ev.ages.length?ages.filter(([id])=>ev.ages.includes(id)).map(a=>a[1]).join(', '):'Any age';
 return `<div class="pp-app" data-demo data-portal>
  <div class="pp-bar"><p class="pp-name">Parent Portal</p><p>Sample week, made up for this page</p></div>
  <div class="pp-filter needs-script"><p id="pp-filter-label">My child is</p>${choices('age','Child’s age group',ages)}</div>
  <div class="pp-days needs-script" role="group" aria-label="Choose a day">${week.map(d=>`<button type="button" class="pp-day" data-day="${d.id}" aria-pressed="${d.id===today}"><span class="pp-day-head"><span>${d.short}</span> <strong>${d.date}</strong></span>${d.events.map(ev=>`<span class="pp-day-event" data-ages="${forAges(ev)}">${mark(ev.kind)}${e(ev.title)}</span>`).join('')}<span class="pp-day-none" hidden>Nothing on</span></button>`).join('')}</div>
  <div class="pp-below">
   <div class="pp-detail">${week.map(d=>`<section class="pp-date" data-date="${d.id}" aria-labelledby="pp-${d.id}"><h3 id="pp-${d.id}">${d.day} ${d.date}</h3><ul>${d.events.map(ev=>`<li data-ages="${forAges(ev)}"><p class="pp-event">${e(ev.title)}</p><p class="pp-where">${e([ev.when,ev.where].filter(Boolean).join(' · '))}</p><p>${e(ev.note)}</p><p class="pp-for">${mark(ev.kind)}${marks[ev.kind]} · ${e(label(ev))}</p></li>`).join('')}</ul><p class="pp-none" hidden>Nothing on for this age group.</p></section>`).join('')}</div>
   <div class="pp-signup"><h3>Open for sign-up</h3><div data-ages="6-11" data-signup><p class="pp-event">Clay club</p><p>Ages 6 to 11. Thursdays at 15:15 in the art room. Sign-up closes on Wednesday.</p><button type="button" class="control pp-go needs-script" data-show="thu">See it in the week</button></div><p class="pp-none" hidden>Nothing open for this age group this week.</p></div>
  </div>
  <p class="visually-hidden" role="status" data-portal-status></p>
 </div>`;
}

export function render(p,kit){
 const {figure,pick,section}=kit;
 const phone={sizes:'(max-width: 760px) 80vw, 24vw'};
 const versions=`<div class="pp-versions">
  <div class="pp-version pp-version--live"><div class="pp-version-text"><h3>Version 1</h3><p class="pp-state">Live now</p><p>A website parents open in a browser.</p></div>${figure(pick('portal-mobile-390'),phone)}</div>
  <div class="pp-version pp-version--next"><div class="pp-version-text"><h3>Version 2</h3><p class="pp-state">Built and tested, not released</p><p>An app for iPhone and Android from one codebase. It opens offline and has a database behind it.</p></div>${figure(pick('v2-calendar'),phone)}${figure(pick('v2-signup'),phone)}</div>
 </div>`;
 const staff=`<div class="pp-staff">${figure(pick('v2-editor'),{cls:'pp-editor',sizes:'(max-width: 1000px) 92vw, 62vw'})}
  <ol class="pp-steps"><li><h3>Edit</h3><p>Staff change an event or a page in the browser editor and save it.</p></li><li><h3>Approve</h3><p>The change goes to someone who can approve it.</p></li><li><h3>Publish</h3><p>The approver publishes it.</p></li><li class="pp-both"><h3>Both update together</h3><ul><li>The app</li><li>The calendar feeds</li></ul></li></ol></div>`;
 return kit.masthead()+kit.split(kit.hero(p.cover,{sizes:'(max-width: 760px) 80vw, 30vw'}))
  +section({id:'pp-week',title:'Look through a family’s week',lede:'This is a small sample I made for this page, styled after version 2. The school, the events and the dates are fictional.',html:demo(kit),tone:'tint',cls:'pp-week'})
  +section({id:'pp-two',title:'One version is live, the next is waiting',html:versions})
  +section({id:'pp-staff',title:'How a change reaches parents in version 2',html:staff,tone:'card'})
  +kit.rest();
}
