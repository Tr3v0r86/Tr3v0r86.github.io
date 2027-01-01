export function render(p,kit){
 const {e}=kit;
 const note=(title,text)=>`<div class="es-note"><h2>${e(title)}</h2><p>${e(text)}</p></div>`;
 const piece=(cls,fig,text)=>`<section class="es-piece ${cls}">${fig}${text}</section>`;
 return `${kit.masthead()}
<div class="es-mat">
${kit.hero(p.cover,{sizes:'(max-width: 760px) 92vw, 42vw'})}
<div class="es-sheet">${kit.story()}${kit.facts()}</div>
${note('A page of plans, with the boards on top','The page is stamped 20 June 2026. Arrows fan out from ESP to PuckOS, LilyGo, Todoist sync, ESPcam, a regular ESP32 board and ESP LVGL.')}
${piece('es-lamp',kit.figure(kit.pick('espdev2'),{fit:'cover',ratio:'1/1.3',sizes:'(max-width: 760px) 92vw, 36vw'}),note('Wiring under the lamp','A motion sensor, an ESP32 board and an LED strip held down with masking tape. A soldering iron is just coming into view.'))}
${piece('es-desk',kit.figure(kit.pick('espdev-clean'),{fit:'cover',ratio:'1/1.22',sizes:'(max-width: 760px) 92vw, 50vw'}),note('From a drawn circle to the screen','The sketchbook page is headed “Puck apps”. The monitor shows a round launcher drawn as a map, and the red puck sits on the desk below it.'))}
${piece('es-box',kit.figure(kit.pick('esp32-prototype-case'),{fit:'cover',ratio:'1/1',sizes:'(max-width: 760px) 92vw, 58vw'}),note('A display in a plastic box','A LilyGo display sits in foam, and the foam in the lid has a window cut in it. Two more boards wait on the mat.'))}
</div>
<div class="es-wide">${kit.figure(kit.pick('maker-workbench'),{sizes:'100vw'})}</div>
<section class="es-shared" aria-labelledby="shared"><h2 id="shared">What the boards have in common</h2>
${kit.figure(kit.pick('esp-platform'),{sizes:'(max-width: 760px) 92vw, 56vw'})}
<div class="es-launcher">${kit.figure(kit.pick('esp-launcher'),{sizes:'320px'})}</div></section>
<section class="es-on" aria-labelledby="on"><h2 id="on"><a href="/work/trevos/">See where this went: TrevOS ${kit.arrow}</a></h2><p>The red puck, its apps and the flat desk display, on one page.</p></section>`;
}
