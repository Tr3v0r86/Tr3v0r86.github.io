// The demo redraws the Home screen on the real 400 by 300 grid: 38 units to the hour, seven hours tall.
// The whole day is in the HTML. The script moves it behind the clip and updates what is past, current and next.
const HOUR=38,TOP=30.5,NOW=14*60+20;
const EVENTS=[[9,0,60,'Creative work'],[10,30,30,'Design review'],[12,0,60,'Lunch break'],[14,0,60,'Reading hour'],[16,0,60,'Weekly plan'],[18,30,60,'Evening walk']];
const clock=m=>`${String(Math.floor(m/60)).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`;
const y=minutes=>TOP+minutes/60*HOUR;
const circles=(n,cy)=>Array.from({length:n},(_,i)=>`<circle class="db-ring" cx="${382-i*10}" cy="${cy}" r="3.2"/>`).join('');

function screen(e){
 const start=Math.floor(NOW/60)*60-60;
 const hours=Array.from({length:18},(_,i)=>i+7).map(h=>`<text x="4" y="${y(h*60)+4}" class="db-hour">${String(h).padStart(2,'0')}</text><path class="db-dots" d="M24 ${y(h*60)}H124"/>`).join('');
 const blocks=EVENTS.map(([h,m,length,title])=>{const from=h*60+m,state=from+length<=NOW?'past':from<=NOW?'current':'next',top=y(from);
  return `<g class="db-event" data-from="${from}" data-to="${from+length}" data-title="${e(title)}" data-state="${state}"><rect x="28.5" y="${top}" width="95" height="${length/60*HOUR}" rx="2"/><text x="34" y="${top+14}" class="db-title">${e(title)}</text>${length>30?`<text x="34" y="${top+29}" class="db-when">${state==='current'?`${from+length-NOW} min left`:clock(from)}</text>`:''}</g>`;}).join('');
 return `<svg class="db-screen" viewBox="0 0 400 300" role="img" aria-label="Recreated Daybook Home screen. The left column shows seven hours of calendar around the time on the slider. On the right, Draft the next chapter and Sketch a small idea come first, then Also today: Read a few pages and Water the plants.">
<defs><clipPath id="db-hours"><rect y="20" width="132" height="267"/></clipPath><clipPath id="db-events"><rect y="30" width="132" height="270"/></clipPath></defs>
<rect class="db-paper" width="400" height="300"/><text x="12" y="18" class="db-head">Mon 23 Nov</text><text x="389" y="18" class="db-head" text-anchor="end" data-clock>${clock(NOW)}</text>
<g clip-path="url(#db-hours)"><g data-scroll transform="translate(0 ${-start/60*HOUR})">${hours}</g></g><g clip-path="url(#db-events)"><g data-scroll transform="translate(0 ${-start/60*HOUR})">${blocks}<g class="is-covered" data-now transform="translate(0 ${y(NOW)})"><path class="db-now" d="M26 0H128"/><circle class="db-dot" cx="21.5" r="3.6"/></g></g></g>
<path class="db-rule" d="M133.5 25V300"/>
<rect class="db-ink" x="140" y="32" width="254" height="27" rx="3"/><circle class="db-paper" cx="152" cy="45.5" r="4"/><text x="164" y="50.5" class="db-task db-onink">Draft the next chapter</text><g class="db-onink">${circles(3,45.5)}</g>
<circle class="db-open" cx="152" cy="72" r="3"/><text x="164" y="77.5" class="db-task">Sketch a small idea</text>${circles(1,72.5)}
<text x="148" y="102" class="db-also">Also today</text><path class="db-rule" d="M226 97.5H394"/><text x="146" y="123" class="db-also">Read a few pages</text><text x="146" y="143" class="db-also">Water the plants</text>${circles(2,137.5)}
<text x="148" y="290" class="db-when">4 tasks, 3 focus blocks done</text></svg>`;
}

export function render(p,kit){
 const {e}=kit,half='(max-width: 760px) 92vw, 34vw';
 return `<div class="db-nameplate">${kit.masthead()}</div>
<div class="db-lead">${kit.hero(p.cover,{fit:'cover',ratio:'8/5',sizes:'(max-width: 760px) 92vw, 56vw'})}${kit.intro()}</div>
<section class="db-day" data-demo="daybook" aria-labelledby="db-day-title"><h2 id="db-day-title">Seven hours at a glance</h2>
<div class="db-stage"><div class="db-reading"><p class="db-time" data-time>${clock(NOW)}</p><p class="db-says" data-says>Reading hour, 40 min left</p><p class="db-window">On screen: <span data-window>13:00 to 20:00</span></p></div><div class="db-device">${screen(e)}</div></div>
<div class="db-slider needs-script"><label for="db-range">Move through the day</label><input id="db-range" type="range" min="480" max="1080" step="5" value="${NOW}" aria-valuetext="${clock(NOW)}, Reading hour, 40 min left"><div class="db-ticks" aria-hidden="true">${[8,9,10,11,12,13,14,15,16,17,18].map(h=>`<span>${String(h).padStart(2,'0')}</span>`).join('')}</div></div>
<p class="db-note">An illustrative recreation of the Home screen. The tasks and events are fictional.</p></section>
<section class="db-pair" aria-labelledby="db-pair-title"><h2 id="db-pair-title">During a meeting, and 40 minutes after it</h2><div class="db-pair-grid">${kit.figure(kit.pick('home-1037'),{sizes:half})}${kit.figure(kit.pick('home-1140'),{sizes:half})}</div></section>
<section class="db-focus" aria-labelledby="db-focus-title"><h2 id="db-focus-title">In focus time, the task list takes the whole screen</h2>${kit.figure(kit.pick('focus-1200'),{sizes:'(max-width: 760px) 92vw, 600px'})}</section>${kit.rest()}`;
}
