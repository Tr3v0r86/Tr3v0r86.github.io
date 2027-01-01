// Project dashboard: a tiny working sample first, then the whole tool drawn as the one file it is.
// Priorities are the public template's own four. Projects and figures are sample data.
const priorities=['Blocked / At risk','Needs attention','On track','Low focus'];
const sample=[['Website redesign',2,70],['Annual conference',1,45],['Budget review',0,20],['Staff handbook',3,65]];
const average=Math.round(sample.reduce((n,row)=>n+row[2],0)/sample.length);

export function render(p,kit){
 const {e,pick,figure}=kit;
 const row=([name,priority,done],i)=>`<li data-row data-priority="${priority}"><label class="pd-name"><span class="pd-label">Project ${i+1}</span><input type="text" value="${e(name)}" maxlength="40" autocomplete="off" data-name></label><label class="pd-priority"><span class="pd-label">Priority</span><select data-level autocomplete="off">${priorities.map((text,n)=>`<option value="${n}"${n===priority?' selected':''}>${e(text)}</option>`).join('')}</select></label><label class="pd-done"><span class="pd-label">Complete <output data-percent>${done}%</output></span><input type="range" min="0" max="100" step="5" value="${done}" autocomplete="off" data-done></label></li>`;
 const demo=`<section class="pd-demo" aria-labelledby="pd-demo-title" data-demo data-dashboard>
  <div class="pd-overall"><h2 id="pd-demo-title">Change a project, and the total follows</h2><p class="pd-total"><strong data-total>${average}%</strong> <span>complete overall</span></p><div class="pd-bar" aria-hidden="true"><span data-bar style="width:${average}%"></span></div><p class="pd-attention" data-attention>1 blocked or at risk, 1 needs attention</p></div>
  <form class="pd-rows needs-script"><ul>${sample.map(row).join('')}</ul><button type="reset" class="control">Put the sample back</button></form>
  <table class="pd-static"><caption>Sample projects</caption><thead><tr><th scope="col">Project</th><th scope="col">Priority</th><th scope="col">Complete</th></tr></thead><tbody>${sample.map(([name,n,done])=>`<tr><th scope="row">${e(name)}</th><td>${e(priorities[n])}</td><td>${done}%</td></tr>`).join('')}</tbody></table>
  <p class="pd-note">A small sample I made for this page, with made-up projects. It forgets everything when you leave. The <a href="${e(p.links[0].href)}">full public demo</a> has the rest: owners, filters, weekly notes and export.</p>
  <p class="pd-status" role="status" data-status></p>
 </section>`;
 const file=`<section class="pd-file-band" aria-labelledby="pd-file-title"><h2 id="pd-file-title">This is all of it</h2>
  <div class="pd-file"><p class="pd-file-name">index.html</p><dl><div><dt>&lt;style&gt;</dt><dd>how it looks</dd></div><div><dt>&lt;body&gt;</dt><dd>what’s on the page</dd></div><div><dt>&lt;script&gt;</dt><dd>what it does</dd></div></dl></div>
  <p class="pd-file-note">Your projects stay in your browser’s own storage. The basic version has no server to set up.</p></section>`;
 const full=`<section class="case-section pd-full" aria-labelledby="pd-full-title"><div class="case-section-head"><h2 id="pd-full-title">The full tool, with sample projects</h2></div><div class="pd-screens"><div>${figure(p.cover,{cls:'case-hero',fit:'cover',ratio:'960/440',sizes:'(max-width: 760px) 92vw, 62vw'})}${figure(pick('dashboard-weekly'),{fit:'cover',ratio:'960/560',sizes:'(max-width: 760px) 92vw, 62vw'})}</div>${figure(pick('dashboard-mobile'),{sizes:'(max-width: 760px) 70vw, 24vw'})}</div></section>`;
 return kit.masthead()+demo+kit.intro()+file+full+kit.rest();
}
