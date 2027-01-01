// Around the 3D viewer: lets the page scroll past it and adds buttons for what dragging does. Then the StickS3 screen mockup.
(() => {
 const viewer=document.querySelector('.pf-viewer'),stage=document.getElementById('cad-stage');
 if(viewer&&stage){
  // The viewer zooms on every wheel event, which would trap the page. Only Ctrl or Cmd with the wheel gets through.
  stage.addEventListener('wheel',e=>{if(!e.ctrlKey&&!e.metaKey)e.stopPropagation();},{capture:true,passive:true});
  // The bundle has no public way to turn the model, so the buttons send it the pointer events a drag would.
  const turn=dx=>{
   const canvas=stage.querySelector('canvas');if(!canvas)return;
   const box=canvas.getBoundingClientRect(),x=box.left+box.width/2,y=box.top+box.height/2;
   const send=(type,clientX,buttons)=>canvas.dispatchEvent(new PointerEvent(type,{pointerId:99,pointerType:'mouse',button:type==='pointermove'?-1:0,buttons,clientX,clientY:y,bubbles:true}));
   canvas.setPointerCapture=canvas.releasePointerCapture=()=>{};
   send('pointerdown',x,1);send('pointermove',x+dx,1);send('pointerup',x+dx,0);
   delete canvas.setPointerCapture;delete canvas.releasePointerCapture;
  };
  const zoom=deltaY=>{const canvas=stage.querySelector('canvas');if(canvas)for(let i=0;i<4;i++)canvas.dispatchEvent(new WheelEvent('wheel',{deltaY,ctrlKey:true,bubbles:true,cancelable:true}));};
  const moves={left:()=>turn(-stage.clientHeight/12),right:()=>turn(stage.clientHeight/12),in:()=>zoom(-12),out:()=>zoom(12)};
  viewer.querySelectorAll('[data-move]').forEach(b=>b.addEventListener('click',moves[b.dataset.move]));
  viewer.classList.add('is-live');
  // Once the model is in, match the angle of the still image it replaces.
  const waiting=setInterval(()=>{if(window.pocketframeCad){window.pocketframeCad.setView('assembled');stage.classList.add('is-ready');}else if(stage.querySelector('canvas')||!stage.querySelector('img[style]'))return;clearInterval(waiting);},80);
 }

 const demo=document.querySelector('.pf-demo');
 if(!demo)return;
 const status=demo.querySelector('.pf-screen-status'),sample=demo.querySelector('.pf-sample'),capture=demo.querySelector('[data-capture]'),refresh=demo.querySelector('[data-refresh]');
 let photos=0,busy=false;
 const count=()=>String(photos).padStart(3,'0');
 // aria-disabled, so keyboard focus stays on the button while it saves.
 const wait=on=>{busy=on;[capture,refresh].forEach(b=>b.setAttribute('aria-disabled',String(on)));};
 sample.classList.add('is-empty');status.textContent='No photos · A: capture';demo.classList.add('is-live');
 capture.addEventListener('click',()=>{
  if(busy)return;
  wait(true);status.textContent=photos?'Previous / Saving':'Saving';
  setTimeout(()=>{photos++;sample.classList.remove('is-empty');status.textContent='Saved · '+count();wait(false);},600);
 });
 refresh.addEventListener('click',()=>{if(!busy)status.textContent=photos?'Latest · '+count():'No photos · A: capture';});
})();
