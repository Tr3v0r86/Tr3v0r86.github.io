// Each scene is one job, answered by a round puck capture and, where one exists, a Daybook capture.
const scenes=[
 ['home','Home','trevos-home','daybook-home-1037','The puck opens on a ring of apps. Daybook opens on the day.'],
 ['calendar','Calendar','trevos-cal','daybook-home-1140','The puck shows one or two events at a time. Daybook has room for a column of hours.'],
 ['focus','Focus','trevos-focus','daybook-focus','The puck holds one task and its timer. Daybook keeps the rest of the list in view.'],
 ['settings','Settings','trevos-settings','','Brightness and idle timings on the puck. I don’t have a Daybook capture to put beside it, so that screen stays off.']
];
const family=[
 ['pomodoist','One Todoist task and its timer, on the puck'],
 ['cal','The calendar, on the puck'],
 ['daybook','Calendar and tasks together, on the flat screen'],
 ['esp32-experiments','The boards and sketches behind all of it']
];

export function render(p,kit){
 const {e}=kit,daybook=kit.projects.find(x=>x.slug==='daybook');
 const capture=part=>{const m=daybook?.gallery.find(x=>x.src.includes(part));return m&&{...m,textEquivalent:undefined};};
 const face=(html,i)=>`<div class="tv-face${i?'':' is-on'}" data-face="${scenes[i][0]}">${html}</div>`;
 const puck=scenes.map(([, ,part],i)=>face(kit.figure(kit.pick(part),{sizes:'360px'}),i)).join('');
 const flat=scenes.map(([, , ,part],i)=>{const m=part&&capture(part);return face(m?kit.figure(m,{sizes:'(max-width: 480px) 84vw, 400px'}):'<div class="tv-off"><div></div><p>No capture for this one.</p></div>',i);}).join('');
 const title=slug=>kit.projects.find(x=>x.slug===slug)?.title||slug;
 const concepts=['trevos-desk-morning','trevos-desk-evening','trevos-product'].map(part=>kit.figure(kit.pick(part),{sizes:'(max-width: 760px) 92vw, 30vw'}));

 return `<div class="tv-top">
<div class="tv-words">${kit.masthead()}${kit.story()}</div>
${kit.hero(p.cover,{fit:'cover',sizes:'(max-width: 1000px) 100vw, 44vw'})}
${kit.facts()}
</div>
<section class="tv-bench tone-dark" aria-labelledby="bench" data-demo data-trevos-bench>
<div class="case-section-head"><h2 id="bench">One question, two screens</h2><p>Pick what I’d be looking for, and see how each device answers it.</p></div>
<div class="needs-script tv-switch">${kit.choices('scene','What to show on both devices',scenes.map(([id,label])=>[id,label]))}<p class="tv-hint">You can also turn the red ring, by dragging or with the arrow keys.</p></div>
<div class="tv-devices">
<div class="tv-device tv-puck"><h3>Round dial puck</h3><p class="tv-spec">ESP32-S3-Knob-Touch-LCD-1.8</p>
<div class="tv-stack"><div class="tv-ring needs-script" role="slider" tabindex="0" aria-label="Dial" aria-orientation="horizontal" aria-valuemin="1" aria-valuemax="${scenes.length}" aria-valuenow="1" aria-valuetext="${scenes[0][1]}"></div>${puck}</div></div>
<div class="tv-device tv-flat"><h3>Daybook</h3><p class="tv-spec">ESP32-S3-RLCD-4.2</p><div class="tv-stack">${flat}</div>
<div class="tv-notes" aria-live="polite">${scenes.map(([id, , , ,note],i)=>`<p class="tv-face${i?'':' is-on'}" data-face="${id}">${e(note)}</p>`).join('')}</div></div>
</div>
<p class="tv-disclosure">The screens are simulator captures with invented tasks and events. I drew the cases around them for this page.</p>
</section>
<section class="case-section tv-family" aria-labelledby="family"><div class="case-section-head"><h2 id="family">See each part on its own</h2></div>
<ul>${family.map(([slug,note])=>`<li><a href="/work/${slug}/"><strong>${e(title(slug))}</strong><span>${e(note)}</span></a></li>`).join('')}</ul></section>
<section class="case-section tv-concepts" aria-labelledby="concepts"><div class="case-section-head"><h2 id="concepts">Concept pictures, made with AI</h2><p>The blue enclosure is illustrative. The red puck at the top of the page is the real one.</p></div>${kit.row(concepts)}</section>`;
}
