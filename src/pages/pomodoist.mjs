// Invented tasks, the same ones the simulator captures use.
const tasks=[['Draft the next chapter','Start with the outline'],['Sketch a small idea','One page is enough'],['Read a few pages','Anything on the pile'],['Water the plants','Kitchen first']];

export function render(p,kit){
 const {e}=kit,turn=(way,label,d)=>`<button type="button" class="control pm-turn" data-turn="${way}"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>${label}</button>`;
 return `${kit.masthead()}
<div class="pm-strip">${kit.figure(kit.pick('trevos-picker'),{eager:true,sizes:'288px'})}${kit.hero(p.cover,{sizes:'288px'})}${kit.figure(kit.pick('trevos-break'),{eager:true,sizes:'288px'})}</div>
${kit.intro()}
<section class="pm-demo" aria-labelledby="dial" data-demo data-pomo data-state="pick">
<div class="pm-head"><h2 id="dial">Pick one and the rest go away</h2><p class="needs-script">Turn the dial by dragging its edge, with the arrow keys or with the two buttons.</p></div>
<ol class="pm-tasks" aria-label="Invented tasks">${tasks.map(([name,note],i)=>`<li data-note="${e(note)}"${i?'':' aria-current="true"'}>${e(name)}</li>`).join('')}</ol>
<div class="pm-side"><div class="pm-dial">
<svg viewBox="0 0 400 400" aria-hidden="true"><circle class="pm-ticks" cx="200" cy="200" r="191" pathLength="120"/><circle class="pm-plate" cx="200" cy="200" r="176"/><circle class="pm-track" cx="200" cy="200" r="168"/><circle class="pm-arc" cx="200" cy="200" r="168" pathLength="100" stroke-dasharray="25 100"/></svg>
<div class="pm-knob needs-script" role="slider" tabindex="0" aria-label="Task dial" aria-valuemin="1" aria-valuemax="${tasks.length}" aria-valuenow="1" aria-valuetext="${e(tasks[0][0])}"></div>
<div class="pm-face"><p class="pm-over">1 of ${tasks.length}</p><p class="pm-big">${e(tasks[0][0])}</p><p class="pm-under">${e(tasks[0][1])}</p>
<div class="pm-press needs-script"><button type="button" data-second hidden>Tasks</button><button type="button" data-press>Pick</button></div></div>
</div>
<div class="pm-turns needs-script">${turn(-1,'Turn back','M4 9h10a6 6 0 0 1 0 12h-3M4 9l5-5M4 9l5 5')}${turn(1,'Turn on','M20 9H10a6 6 0 0 0 0 12h3M20 9l-5-5M20 9l-5 5')}</div>
</div>
<div class="pm-foot"><p class="pm-status needs-script" role="status"></p><p>I redrew the interface for this page, with invented tasks. The captures at the top show the real one.</p></div>
<span class="pm-said" aria-live="polite"></span>
</section>`;
}
