import media from '../content/moss-media.json' with {type:'json'};

const thresholds={common:[1,5,15,30],rare:[2,10,30,60],legendary:[3,15,45,90]};

// Growth first, then what Moss is, the two families of creatures with the build between them.
export function renderMossBody(project,{e,image,facts,story}){
 const species=media.species,first=species[0];
 const previewData=species.map(s=>({slug:s.slug,name:s.name,tier:s.tier,stages:s.stages,thresholds:thresholds[s.tier],habitat:s.habitat.src}));
 const habitats=[...species,...media.legendaries];
 const shortName=s=>s.name.replace(' spirit','');
 const pixel=(src,alt,cls='')=>`<img src="${e(src)}" width="64" height="64" alt="${e(alt)}" class="moss-pixel${cls?' '+cls:''}" loading="lazy" decoding="async">`;
 const habitat=(s,cls='')=>`<img src="${e(s.habitat.src)}" width="360" height="360" alt="${e(s.habitat.alt)}" class="moss-pixel${cls?' '+cls:''}" loading="lazy" decoding="async">`;
 const options=(list,value,label)=>list.map((s,i)=>`<option value="${e(value(s,i))}"${i===0?' selected':''}>${e(label(s))}</option>`).join('');
 return `<section class="moss-hero" id="moss-preview" aria-labelledby="moss-title">
  <div class="moss-hero-grid" data-moss-preview data-paused="true">
   <header class="moss-title"><h1 id="moss-title">Moss</h1><p>${e(project.descriptor)}</p></header>
   <div class="moss-device-wrap"><div class="moss-device"><div class="moss-device-screen"><img class="moss-preview-habitat moss-pixel" data-preview-habitat src="${e(first.habitat.src)}" width="360" height="360" alt=""><span class="moss-device-label" data-preview-name>${e(first.name)}</span><img class="moss-preview-sprite moss-pixel" data-preview-sprite src="${e(first.stages[0].frames[0])}" width="64" height="64" alt="${e(first.name)} Hatchling"><span class="moss-device-stage" data-preview-stage>Hatchling</span></div></div><p>Round-screen study with the actual game sprites</p></div>
   <div class="moss-grow">
    <div class="moss-enhancement" hidden>
     <button type="button" class="moss-button" data-complete>Complete a preview session</button>
     <p class="moss-preview-status" data-preview-status role="status">1 completed session · Hatchling</p>
     <div class="moss-growth-track" aria-hidden="true"><span data-growth-fill></span></div>
     <p class="moss-next-stage" data-next-stage>4 more sessions to Youngster.</p>
     <div class="moss-selects"><label>Companion species<select data-species aria-label="Companion species">${options(species,s=>s.slug,shortName)}</select></label><label>Growth stage<select data-stage aria-label="Growth stage">${options(first.stages,(s,i)=>String(i),s=>s.name)}</select></label><label>Habitat artwork<select data-habitat aria-label="Habitat artwork">${habitats.map(s=>`<option value="${e(s.slug)}" data-src="${e(s.habitat.src)}">${e(shortName(s))}</option>`).join('')}</select></label></div>
     <div class="moss-small-controls"><button type="button" data-motion>Play sprite animation</button><button type="button" data-chime>Hear the three-note chime</button></div>
     <p class="moss-audio-status" data-audio-status role="status"></p>
    </div>
    <p class="moss-noscript" data-preview-fallback>Enable JavaScript to try the local preview.</p>
    <p class="moss-preview-note" data-preview-note>Illustrative preview. It skips the 25-minute timer, runs only in your browser and doesn’t connect to a device or the farm. Changing the habitat is an art study. Collecting and applying backgrounds in the game is still planned.</p>
   </div>
  </div>
  <script type="application/json" id="moss-preview-data">${JSON.stringify(previewData).replaceAll('<','\\u003c')}</script>
 </section>
 <section class="moss-about" aria-label="About the project">
  <div class="moss-introduction">${story()}${facts()}</div>
  <figure class="moss-garden">${image(media.hero,{sizes:'100vw'})}<figcaption>The working web farm, shown with test creatures. AI-assisted native pixel art.</figcaption></figure>
 </section>
 <section class="moss-section" id="moss-guide" aria-labelledby="moss-guide-title">
  <div class="moss-section-intro"><h2 id="moss-guide-title">The five woodland companions</h2><p>All five are common, and each has its own silhouette. They grow through four stages: Hatchling, Youngster, Guardian and Mature.</p></div>
  <div class="moss-field-guide" data-moss-field-guide>${species.map(s=>`<figure class="moss-species"><div class="moss-scene">${habitat(s)}${pixel(s.stages[3].frames[0],`${s.name} in its Mature form`,'moss-resident')}</div><figcaption><h3>${e(s.name)}</h3><div class="moss-life-strip">${s.stages.map(stage=>pixel(stage.frames[0],`${s.name} ${stage.name}`)).join('')}</div><p>${e(s.description)}</p></figcaption></figure>`).join('')}</div>
  <p class="moss-small-note">Native game sprites shown on habitat artwork. Applying these backgrounds in the game is planned.</p>
 </section>
 <section class="moss-section moss-notebook" id="moss-notebook" aria-labelledby="moss-notebook-title">
  <div class="moss-section-intro"><h2 id="moss-notebook-title">How the device and the farm work</h2><p>The round device holds one companion. The web farm gives the growing collection somewhere to live.</p></div>
  <div class="moss-device-evidence">${media.deviceViews.map(view=>`<figure>${image(view,{sizes:'(max-width: 760px) 70vw, 28vw'})}<figcaption>${e(view.caption)}</figcaption></figure>`).join('')}</div>
  <div class="moss-build-notes"><div><h3>On the desk</h3><p>A 360 × 360 round touch display on a Waveshare 1.85B board, powered by an ESP32-S3.</p></div><div><h3>Time earns growth</h3><p>The timer runs on the device itself. Interruptions don’t take growth away.</p></div><div><h3>Progress survives a restart</h3><p>The companion’s growth is saved on the device, so it’s still there after the power has been off.</p></div><div><h3>Moving to the farm is one-way</h3><p>Once a companion moves, it’s designed to stay there while the device starts again with a new egg. The device checks each creature pack before accepting it.</p></div></div>
  <div class="moss-state"><div><h3>Working in the prototype</h3><p>The device, the invite-only farm, native sprites, focus screens, saved growth and the completion chime.</p></div><div><h3>Still being tested</h3><p>Longer focus sessions on the physical device, and the full journey from device to farm.</p></div><div><h3>Planned</h3><p>Collecting habitat backgrounds and applying them in the game.</p></div></div>
 </section>
 <section class="moss-section moss-elementals" id="moss-next" aria-labelledby="moss-next-title">
  <div class="moss-section-intro"><h2 id="moss-next-title">Seven rare elementals</h2><p>They’ve been playable on the device and in the farm since October 2026. A rare takes twice as many sessions to mature as a common.</p></div>
  <div class="moss-legendaries" data-moss-legendaries>${media.legendaries.map(s=>`<figure class="moss-legendary"><div class="moss-scene">${habitat(s)}${pixel(s.forms[3].src,`${s.name} Mature artwork`,'moss-resident')}</div><figcaption><h3>${e(s.element)}</h3><div class="moss-life-strip">${s.forms.map(f=>pixel(f.src,`${s.name} ${f.name}`)).join('')}</div></figcaption></figure>`).join('')}</div>
  <p class="moss-small-note">Creature and habitat artwork, generated with AI and prepared as native pixel game art.</p>
 </section>`;
}
