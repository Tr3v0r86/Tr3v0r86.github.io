// TrevOS bench: one choice sets both devices. Buttons and the red ring drive the same state.
(()=>{
 const demo=document.querySelector('[data-trevos-bench]');if(!demo)return;
 const ring=demo.querySelector('.tv-ring'),buttons=[...demo.querySelectorAll('[data-scene]')],faces=[...demo.querySelectorAll('[data-face]')];
 const step=90,last=buttons.length-1;let at=0,drag=null;
 const turn=deg=>demo.style.setProperty('--turn',deg+'deg');
 const show=i=>{
  at=Math.max(0,Math.min(last,i));const id=buttons[at].dataset.scene;
  buttons.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===at)));
  faces.forEach(f=>f.classList.toggle('is-on',f.dataset.face===id));
  ring.setAttribute('aria-valuenow',at+1);ring.setAttribute('aria-valuetext',buttons[at].textContent);turn(at*step);
 };
 buttons.forEach((b,i)=>b.addEventListener('click',()=>show(i)));
 ring.addEventListener('keydown',ev=>{
  const to={ArrowRight:at+1,ArrowUp:at+1,ArrowLeft:at-1,ArrowDown:at-1,Home:0,End:last}[ev.key];
  if(to===undefined)return;ev.preventDefault();show(to);
 });
 const angle=ev=>{const r=ring.parentElement.getBoundingClientRect(),size=ring.offsetWidth;return Math.atan2(ev.clientY-r.top-size/2,ev.clientX-r.left-r.width/2)*180/Math.PI;};
 ring.addEventListener('pointerdown',ev=>{ring.setPointerCapture(ev.pointerId);drag={from:angle(ev),moved:0,start:at};});
 ring.addEventListener('pointermove',ev=>{
  if(!drag)return;let d=angle(ev)-drag.from;d-=360*Math.round(d/360);drag.from=angle(ev);drag.moved+=d;
  const to=Math.max(0,Math.min(last,drag.start+Math.round(drag.moved/45)));if(to!==at)show(to);
 });
 const end=()=>{drag=null;};ring.addEventListener('pointerup',end);ring.addEventListener('pointercancel',end);
 demo.classList.add('is-live');show(0);
})();
