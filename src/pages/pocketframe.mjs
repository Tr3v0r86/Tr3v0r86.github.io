// Pocketframe: designing a camera from the inside out. CAD, dimensions and open questions come first, the concept render last.
// The 3D viewer is public/work/pocketframe/assets/viewer.bundle.js. It needs #cad-stage, #cad-status, #reset-view,
// [data-view] and .cad-toolbar .hint, and it swaps the stage for a still image when WebGL is missing.

// Two drawings in millimetres, from the numbers in public/work/pocketframe/cad/pocketframe.cjs. Update both together.
const line=(x1,y1,x2,y2,cls='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"${cls?` class="${cls}"`:''}/>`;
const rect=(x,y,w,h,cls,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}"${r?` rx="${r}"`:''} class="${cls}"/>`;
const label=(x,y,text,cls='')=>`<text x="${x}" y="${y}"${cls?` class="${cls}"`:''}>${text}</text>`;
const across=(x1,x2,y,text)=>`<g class="pf-dim">${line(x1,y,x2,y)}${line(x1,y-1.6,x1,y+1.6)}${line(x2,y-1.6,x2,y+1.6)}${label((x1+x2)/2,y+5,text,'mid')}</g>`;
const upright=(x,y1,y2,text)=>`<g class="pf-dim">${line(x,y1,x,y2)}${line(x-1.6,y1,x+1.6,y1)}${line(x-1.6,y2,x+1.6,y2)}<text class="mid" transform="translate(${x-2} ${(y1+y2)/2}) rotate(-90)">${text}</text></g>`;
const sheet=(title,desc,body)=>`<svg viewBox="-47 -44 94 84" role="img" aria-label="${title}. ${desc}">${body}</svg>`;

const front=sheet('Front view',"Body 64 millimetres wide and 52 high. The 12 millimetre lens opening sits left of centre, the shutter above it and the viewfinder on top at the right. A dashed outline marks the 27 by 40 millimetre camera board.",
 rect(10.5,-39,19,15,'shell',1.5)+rect(13,-36.5,14,9,'hole')+rect(-24.5,-29,9,3,'shutter')+rect(-32,-26,64,52,'shell',3)
 +[[-27.5,-21.5],[27.5,-21.5],[-27.5,21.5],[27.5,21.5]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.2" class="hole"/>`).join('')
 +rect(-20.5,-20,27,40,'reserve')+`<circle cx="-7" cy="-2" r="6" class="hole"/><circle cx="-7" cy="-2" r="5.5" class="lens"/>`
 +label(9,-1,'Lens')+label(9,3.6,'Ø 12')+label(9,12.4,'Board')+label(9,17,'27 × 40')
 +across(-32,32,31,'64')+upright(-37,-26,26,'52'));

const side=sheet('Section through the lens','Body 32 millimetres deep including the lid. From back to front: rear lid, USB dock, header pins, camera board and lens. The USB and SD openings on the side wall are dashed.',
 `<g transform="translate(-14)">`+rect(7,-39,22,15,'beyond',1.5)+rect(7,-36.5,22,9,'hole')+rect(13.5,-29,9,3,'shutter')
 +`<path class="shell" d="M0 -26H27a3 3 0 0 1 3 3V-8H28V-23a1 1 0 0 0 -1 -1H0Z M0 26H27a3 3 0 0 0 3 -3V4H28V23a1 1 0 0 1 -1 1H0Z"/>`
 +rect(-2,-26,2,52,'lid',.7)+rect(8,-18,14.2,36,'pins')+rect(6.2,-20,1.6,40,'board')+rect(22.2,-20,1.6,40,'board')+rect(28.5,-7.5,5,11,'lens')
 +rect(4.5,9,7,10,'opening')+rect(10.5,-14,3,18,'opening')
 +across(-2,30,31,'32')+`</g>`
 +`<g class="pf-lead">${line(24,-2,19.8,-2)}${line(24,-16,9.9,-16)}${line(24,5,-2,0)}${line(24,12,-2.6,14)}${line(-24,-16,-15,-16)}${line(-24,-3,-7,-3)}</g>`
 +label(25,-1,'Lens')+label(25,-15,'Camera')+label(25,-10.6,'board')+label(25,6,'SD slot')+label(25,13,'USB port')+label(-25,-15,'Lid','end')+label(-25,-2,'USB','end')+label(-25,2.4,'dock','end')+upright(-38,-26,26,'52'));

const credited=(src,width,height,alt,caption,text,url)=>({src,width,height,alt,caption,credit:{text,url}});
const camera=credited('references/espcam-mb-reference.jpg',913,691,'Reference photograph of an ESP32-CAM ribbon-camera board next to its ESP32-CAM-MB micro-USB dock','Reference hardware photo, not my unit.','Photo: xiaolaba','https://github.com/xiaolaba/ESP32-CAM_V1.6_V1.9_MB');
const stick=credited('references/sticks3-photo.webp',1200,1200,'Official photograph of the black M5Stack StickS3 with its blue front button and color display','Manufacturer reference photo, not a working Pocketframe screen.','Photo: M5Stack','https://docs.m5stack.com/en/core/StickS3');

const questions=[
 ['Where exactly is the USB connector?','10 × 7 mm opening','A placeholder until I’ve measured the dock.'],
 ['Can the SD card slide in and out?','18 × 3 mm slot','Also a placeholder. I need to check how far the card travels.'],
 ['Do the two boards fit, plugged together?','27 × 40 mm each','The blocks in the model only reserve the space.'],
 ['How do the boards stay put?','No mounts yet','Mounts and clearances need the real hardware in front of me.']
];
const roadmap=[
 ['Make the camera work','Local shutter, reliable SD storage and USB power. Useful even with the Stick switched off.'],
 ['Connect the pair','Direct Wi-Fi, remote capture and a matching thumbnail. No phone or internet in the loop.'],
 ['Make it handheld','Measure the hardware, refine the printed case and viewfinder, then integrate LiPo power.']
];
const leaf='<svg viewBox="0 0 160 120" role="img" aria-label="Illustrated leaf used as a sample captured frame"><rect width="160" height="120" fill="#e8eadf"/><ellipse cx="84" cy="92" rx="42" ry="6" fill="#cbd0bd"/><path d="M43 90 C33 45 68 15 130 24 C130 72 91 98 43 90Z" fill="#6f8a43"/><path d="M40 98 Q73 61 118 33" fill="none" stroke="#d0dba4" stroke-width="2"/><path d="M64 73 L56 47 M82 60 L79 35 M98 47 L98 30 M65 73 L94 78 M83 59 L114 62" fill="none" stroke="#aebd79"/></svg>';

export function render(p,kit){
 const {e}=kit;
 const assembled=kit.pick('pocketframe-assembled'),exploded=kit.pick('pocketframe-exploded');
 // The still is the stage until the model has loaded, and stays there without JavaScript or WebGL.
 const still=kit.figure(assembled,{cls:'case-hero',eager:true,sizes:'100vw'}).replace('<div class="case-figure-media">','<div class="case-figure-media" id="cad-stage">');
 const view=(value,text,on)=>`<button type="button" class="control" data-view="${value}" aria-pressed="${on}">${text}</button>`;
 const move=(value,text,name)=>`<button type="button" class="control" data-move="${value}" aria-label="${name}">${text}</button>`;
 const viewer=`<section class="pf-viewer" data-demo aria-label="CAD study">${kit.masthead()}${still}<div class="pf-panel"><p id="cad-status" aria-live="polite">Assembled study: 64 × 52 × 32 mm body, excluding lens and viewfinder.</p><div class="cad-toolbar needs-script"><div class="case-choices" role="group" aria-label="Enclosure views">${view('assembled','Assembled',true)}${view('exploded','Exploded',false)}${view('inside','See inside',false)}</div><div class="case-choices" role="group" aria-label="Move the model">${move('left','←','Turn left')}${move('right','→','Turn right')}${move('in','+','Move closer')}${move('out','−','Move away')}<button type="button" class="control" id="reset-view">Reset view</button></div><p class="hint">Drag sideways to turn it. <span>Hold Ctrl and scroll to zoom.</span></p></div></div></section>`;

 const drawing=kit.section({id:'pf-drawing',cls:'pf-drawing',title:'Room for two boards in one shell',lede:'The camera board and its USB dock plug together, and the shell leaves space for the pair. Each grid square is 5 mm.',
  html:`<div class="pf-sheets"><figure>${front}<figcaption>From the front. Dimensions in mm.</figcaption></figure><figure>${side}<figcaption>Cut through the lens, back of the camera on the left. Dashed shapes are openings I still have to check.</figcaption></figure></div>`});

 const parts=`<section class="pf-parts" aria-labelledby="pf-parts-title">${kit.figure(exploded,{sizes:'(max-width: 760px) 92vw, 736px'})}<div><h2 id="pf-parts-title">Take the model and change it</h2><p>Rounded shell, removable rear lid, blue shutter and an open framing viewfinder. This draft isn’t ready for a fit-critical print.</p><ul class="pf-downloads"><li><a href="cad/pocketframe.cjs" download>Editable CAD</a><span>.cjs, for JSCAD</span></li><li><a href="cad/pocketframe-shell.stl" download>Shell STL</a><span>.stl</span></li><li><a href="cad/pocketframe-rear-lid.stl" download>Lid STL</a><span>.stl</span></li></ul></div></section>`;

 const open=kit.section({id:'pf-questions',cls:'pf-questions',title:'What I still have to measure',html:`<dl>${questions.map(([q,value,note])=>`<div><dt>${e(q)}</dt><dd><span class="pf-value">${e(value)}</span>${e(note)}</dd></div>`).join('')}</dl>`});

 const hardware=`<section class="pf-hardware" aria-labelledby="pf-hardware-title"><h2 id="pf-hardware-title">Two devices I’m starting from</h2><div class="pf-device pf-device--camera">${kit.figure(camera)}<h3>The camera</h3><p>ESP32-CAM and its USB dock. The photograph shows the boards apart; they plug together. A separate shutter button is planned.</p></div><div class="pf-device pf-device--stick">${kit.figure(stick)}<h3>The clicker and screen</h3><p>M5Stack StickS3. Press to capture remotely, then check a small preview of the exact photo saved on the camera.</p></div></section>`;

 const demo=`<section class="pf-demo" data-demo aria-labelledby="pf-demo-title"><div class="pf-demo-text"><h2 id="pf-demo-title">One press saves one frame</h2><p>The Stick shows what was captured. Refreshing the screen won’t take another photo.</p><div class="case-choices needs-script"><button type="button" class="control" data-capture>A · Take photo</button><button type="button" class="control" data-refresh>B · Refresh</button></div><p class="pf-note">Interactive screen mockup. No device is connected.</p></div><figure><div class="pf-stick"><div class="pf-screen"><div class="pf-sample">${leaf}</div><p class="pf-screen-status" role="status">Saved · 001</p></div><span class="pf-key" aria-hidden="true"></span></div><figcaption class="pf-note">Proposed landscape layout. Sample image is an illustration.</figcaption></figure></section>`;

 const plan=kit.section({id:'pf-plan',cls:'pf-plan',title:'From the bench to a pocket',lede:'Design is underway. Firmware and physical fit are next.',html:`<ol>${roadmap.map(([title,text])=>`<li><h3>${e(title)}</h3><p>${e(text)}</p></li>`).join('')}</ol>`});

 const concept=`<section class="pf-concept" aria-labelledby="pf-concept-title"><div><h2 id="pf-concept-title">The finished camera, imagined</h2><p>Enclosure and remote-screen concept. It’s an AI-generated render, not a finished prototype.</p><details><summary>About these images and this preview</summary><p>The picture here is an AI-generated concept and the 3D view is an editable draft, not a completed Pocketframe. The planned hardware is an ESP32-CAM with its ESP32-CAM-MB USB dock and an M5Stack StickS3 remote. Hardware photographs are credited reference images used with permission, not photographs of my completed build. Firmware behavior is proposed; the screen demonstration is simulated.</p></details></div>${kit.figure(p.cover,{sizes:'(max-width: 1000px) 92vw, 58vw'})}</section>`;

 return viewer+kit.intro()+drawing+open+parts+hardware+demo+plan+kit.rest('More from the bench')+concept+'<script type="module" src="assets/viewer.bundle.js"></script>';
}
