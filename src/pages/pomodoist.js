// The Pomodoist dial: choose a task, choose a length, focus, break. In focus and break a minute passes every second.
(()=>{
 const demo=document.querySelector('[data-pomo]');if(!demo)return;
 const $=s=>demo.querySelector(s),knob=$('.pm-knob'),arc=$('.pm-arc'),over=$('.pm-over'),big=$('.pm-big'),under=$('.pm-under'),press=$('[data-press]'),second=$('[data-second]'),status=$('.pm-status'),said=$('.pm-said');
 const items=[...demo.querySelectorAll('.pm-tasks li')],turns=[...demo.querySelectorAll('[data-turn]')],calm=matchMedia('(prefers-reduced-motion:reduce)');
 const lengths=Array.from({length:12},(_,i)=>5*(i+1)),rest=5;
 let state='pick',task=0,length=4,left=0,timer=0,spin=0;
 const name=()=>items[task].textContent,clock=m=>String(m).padStart(2,'0')+':00';
 const fill=n=>arc.setAttribute('stroke-dasharray',`${n*100} 100`);
 const running=()=>timer!==0;
 function draw(){
  const turning=state==='pick'||state==='length',time=state!=='pick';
  demo.dataset.state=state==='length'?'length':state;
  items.forEach((li,i)=>i===task?li.setAttribute('aria-current','true'):li.removeAttribute('aria-current'));
  big.classList.toggle('is-time',time);
  turns.forEach(b=>{b.disabled=!turning;});
  knob.setAttribute('aria-disabled',String(!turning));
  const slider=(label,max,now,text)=>{knob.setAttribute('aria-label',label);knob.setAttribute('aria-valuemin',state==='focus'||state==='break'?0:1);knob.setAttribute('aria-valuemax',max);knob.setAttribute('aria-valuenow',now);knob.setAttribute('aria-valuetext',text);};
  if(state==='pick'){
   over.textContent=`${task+1} of ${items.length}`;big.textContent=name();under.textContent=items[task].dataset.note;
   press.textContent='Pick';second.hidden=true;fill((task+1)/items.length);slider('Task dial',items.length,task+1,name());
  }else if(state==='length'){
   over.textContent=name();big.textContent=clock(lengths[length]);under.textContent='Turn for more or less';
   press.textContent='Start';second.textContent='Tasks';second.hidden=false;fill(lengths[length]/60);slider('Length dial',lengths.length,length+1,lengths[length]+' minutes');
  }else if(state==='focus'){
   over.textContent=name();big.textContent=clock(left);under.textContent=running()?'Focus':'Paused';
   press.textContent=running()?'Pause':'Resume';second.textContent='Skip ahead';second.hidden=false;fill(left/lengths[length]);slider('Focus timer',lengths[length],left,left+' minutes left');
  }else{
   over.textContent='Step away';big.textContent=clock(left);under.textContent=running()?'Breathe':'Paused';
   press.textContent='End break';second.hidden=true;fill(left/rest);slider('Break timer',rest,left,left+' minutes left');
  }
 }
 const tell=text=>{status.textContent=text;};
 const stop=()=>{clearInterval(timer);timer=0;};
 const fast='In this demo a minute passes every second.';
 function tick(){left--;if(left>0)return draw();stop();state==='focus'?takeBreak():choose();}
 const run=()=>{stop();timer=setInterval(tick,1000);};
 function choose(){stop();state='pick';tell('Choose one of four invented tasks.');draw();}
 function pick(){state='length';tell('One task left. Now set how long to stay with it.');draw();}
 function focus(){state='focus';left=lengths[length];if(!calm.matches)run();tell(running()?'Focus is running. '+fast:'The timer is waiting because your device asks for less motion. Press Resume to run it. '+fast);draw();}
 function takeBreak(){stop();state='break';left=rest;if(!calm.matches)run();tell('Break. '+(running()?fast:'The timer is standing still because your device asks for less motion.'));draw();}
 function push(){
  if(state==='pick')pick();else if(state==='length')focus();else if(state==='break')choose();
  else{running()?stop():run();tell(running()?'Focus is running. '+fast:'Paused. Take as long as you like.');draw();}
 }
 // say: announce the change when the slider itself does not have focus
 function turn(by,say){
  if(state==='pick')task=(task+by+items.length)%items.length;
  else if(state==='length')length=Math.max(0,Math.min(lengths.length-1,length+by));
  else return;
  spin+=by*12;demo.style.setProperty('--turn',spin+'deg');draw();
  if(say)said.textContent=knob.getAttribute('aria-valuetext');
 }
 press.addEventListener('click',push);
 second.addEventListener('click',()=>{state==='length'?choose():takeBreak();if(second.hidden)press.focus();});
 turns.forEach(b=>b.addEventListener('click',()=>turn(+b.dataset.turn,true)));
 knob.addEventListener('keydown',ev=>{
  const by={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[ev.key];
  if(by){ev.preventDefault();turn(by);}
  else if((ev.key==='Enter'||ev.key===' ')&&!ev.repeat){ev.preventDefault();push();}
 });
 let drag=null;
 const angle=ev=>{const r=knob.getBoundingClientRect();return Math.atan2(ev.clientY-r.top-r.height/2,ev.clientX-r.left-r.width/2)*180/Math.PI;};
 knob.addEventListener('pointerdown',ev=>{knob.setPointerCapture(ev.pointerId);drag={at:angle(ev),sum:0};});
 knob.addEventListener('pointermove',ev=>{
  if(!drag)return;const now=angle(ev);let d=now-drag.at;d-=360*Math.round(d/360);drag.at=now;drag.sum+=d;
  while(Math.abs(drag.sum)>=24){const by=Math.sign(drag.sum);drag.sum-=by*24;turn(by);}
 });
 const end=()=>{drag=null;};knob.addEventListener('pointerup',end);knob.addEventListener('pointercancel',end);
 demo.classList.add('is-live');choose();
})();
