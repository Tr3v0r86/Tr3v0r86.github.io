// "Designing a place around an idea": the inquiry cycle, the drawn plan, then what one room could look like.
// The plan's equipment lists are transcribed from the handwriting. The printed cards in the photograph
// were blanked in the file because they held planning notes; these labels sit on them. This case stays anonymous.
const rooms=[
 // id, name, equipment, label box on the plan (%), area to look at in pixels of the 1600 x 791 photograph
 ['common','Common room',['Whiteboard wall','Projection wall'],[22.7,79.5,11.1,19.8],[350,395,820,396]],
 ['fablab','Fablab',['3D printers','Laser cutter','Sewing machine','Arduino','Electronics bench'],[31.5,.6,12.8,19.5],[490,0,260,450]],
 ['workshop','Workshop',['Hand tool wall','Drill set','Bandsaw','PPE and dust extraction','Drill press?','Cardboard cutters and tools'],[52.1,1.9,11.1,19.4],[800,0,570,300]],
 ['studio','Studio',['Podcast rig','Camera and tripod','Green screen','Key light','Acoustic panelling','Edit station'],[12.1,7.6,10.7,18.9],[185,55,360,360]],
 ['garden','Eco lab',['Raised beds and soil','Tool wall','Compost'],[.9,43.2,13.4,19.6],[10,335,470,456]],
];
// Numbers are the ones written beside the fablab list on the plan. Arduino, number 5, can't be picked out in the render.
const inRender=[[1,'3D printers',71,35],[2,'Laser cutter',85.5,46],[3,'Sewing machines',19.5,44],[6,'Electronics bench',44.5,46]];

export function render(p,kit){
 const {e,pick,figure,section,choices}=kit;
 const inMedia=(html,open,close)=>html.replace('<div class="case-figure-media">',`<div class="case-figure-media">${open}`).replace('></div>',`>${close}</div>`);
 const tag='<span class="lm-tag">Concept render</span>';
 const box=([l,t,w,h])=>`left:${l}%;top:${t}%;width:${w}%;height:${h}%`;
 const plan=inMedia(figure(pick('room-planning'),{cls:'lm-plan',sizes:'(max-width: 760px) 300vw, 92vw'}),'<div class="lm-sheet">',
  `${rooms.map(([,name,,label])=>`<span class="lm-card" style="${box(label)}" aria-hidden="true">${e(name)}</span>`).join('')}<span class="lm-card" style="${box([63,33.7,13.1,20])}" aria-hidden="true">Court</span></div>`);

 return `${kit.masthead()}
 <div class="lm-pair">
  ${figure(pick('school-learning'),{cls:'lm-cycle',eager:true,sizes:'(max-width: 760px) 92vw, 42vw'})}
  ${inMedia(kit.hero(p.cover,{sizes:'(max-width: 760px) 92vw, 52vw'}),tag,'')}
 </div>
 ${kit.intro()}
 ${section({id:'plan',title:'The common room sits in the middle of the plan',lede:'The studio, fablab, workshop and garden are drawn around it. I added the room labels to the photograph.',cls:'lm-plan-band',html:`<div data-demo="plan">
  <div class="needs-script lm-controls">${choices('room','Look closer at the plan',[['all','Whole plan'],...rooms.map(([id,name])=>[id,name])])}</div>
  ${plan}
  <div class="lm-rooms">${rooms.map(([id,name,kitList,,area])=>`<div data-room-notes="${id}" data-area="${area.join(' ')}"><h3>${e(name)}</h3><ul>${kitList.map(item=>`<li>${e(item)}</li>`).join('')}</ul></div>`).join('')}</div>
  </div>`})}
 ${section({id:'fablab',title:'The fablab list, drawn as a room',lede:'The numbers match the handwritten list on the plan. This is an AI-assisted picture of an idea. The room hasn’t been built.',cls:'lm-fablab',html:`
  ${inMedia(figure(pick('school-fablab'),{cls:'lm-render',sizes:'92vw'}),tag,inRender.map(([n,,x,y])=>`<span class="lm-pin" style="left:${x}%;top:${y}%" aria-hidden="true">${n}</span>`).join(''))}
  <ul class="lm-key">${inRender.map(([n,name])=>`<li><span class="lm-number">${n}</span>${e(name)}</li>`).join('')}</ul>`})}
 ${section({id:'first-ideas',title:'First spatial ideas',cls:'lm-first',html:`<div class="lm-first-grid">
  ${figure(pick('concept-desk'),{cls:'lm-desk',sizes:'(max-width: 760px) 92vw, 54vw'})}
  ${figure(pick('school-space'),{cls:'lm-space',sizes:'(max-width: 760px) 92vw, 40vw'})}</div>`})}
 ${section({id:'rules',title:'Corita Kent’s rules for an art department',cls:'lm-rules',html:`<div class="lm-poster"><p>A reference for the culture of the workshop, from the Immaculate Heart College Art Department. It’s not my work, so the poster is best read at its source.</p><p><a href="https://www.corita.org/tenrules">Read the rules at Corita Art Center ${kit.arrow}</a></p></div>`})}`;
}
