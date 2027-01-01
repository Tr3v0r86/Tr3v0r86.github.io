(()=>{
 const demo=document.querySelector('[data-dial-demo]');
 if(!demo)return;
 const {places,stations}=JSON.parse(document.getElementById('dial-demo-data').textContent);
 const $=name=>demo.querySelector(`[data-${name}]`);
 const range=demo.querySelector('input[type=range]'),arrive=$('arrive'),listen=$('listen'),again=$('again'),status=$('status'),stamp=$('bigstamp'),knobbox=$('knobbox'),notch=listen.querySelector('[data-notch]'),lights=demo.querySelectorAll('.dial-light');
 const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
 const caught=new Map();
 let place=Number(demo.querySelector('input[type=radio]:checked').value),listening,timer,stampTimer,arriveTimer,arrived=false,caughtId,lost=false,dragging=false,turn,spun=false;
 const clock=seconds=>seconds===60?'1:00':`0:${String(seconds).padStart(2,'0')}`;
 const write=(element,text)=>{if(element.textContent!==text)element.textContent=text;};
 const inReach=s=>s.distanceKm[place]<=s.radiusKm;
 const reachNow=()=>{const reach=stations.filter(inReach);return {count:reach.length,fresh:reach.filter(s=>!caught.has(s.id)).length};};
 // Stations sit more than 1.8 MHz apart, so at most one is ever within 0.9 of the pointer.
 const read=()=>{
  const mhz=Number(range.value),near=stations.find(s=>Math.abs(mhz-s.mhz)<.9);
  const far=Boolean(near)&&!inReach(near);
  const signal=near&&!far?1-Math.abs(mhz-near.mhz)/.9:0;
  return {mhz,near,far,signal,heard:signal>=.15,tuned:signal>.8};
 };
 // The ring of lights shows signal while tuning and the count while listening.
 const light=count=>lights.forEach((element,i)=>element.classList.toggle('dial-lit',i<count));
 const ring=seconds=>{
  $('ring').style.width=`${seconds/.6}%`;
  if(listening)light(Math.round(seconds*7/60));
  write($('time'),`${clock(seconds)} of 1:00`);
 };
 const render=()=>{
  const {mhz,near,far,signal,heard,tuned}=read(),frequency=mhz.toFixed(1),done=tuned&&caught.has(near.id);
  $('pointer').style.left=`${(mhz-76)/19*100}%`;
  $('static').style.opacity=1-signal;
  write($('freq'),frequency);
  notch.style.rotate=`${(mhz-76)/19*270-135}deg`;
  write($('name'),heard?near.name:'');
  $('name').style.opacity=tuned?1:.3+signal*.6;
  write($('state'),far?`Something is here, but too weak to catch. It reaches ${near.radiusKm} km and you are ${near.distanceKm[place]} km away.`:tuned?'Tuned in':heard?'Faint signal':'Static');
  $('state').classList.toggle('dial-far',far);
  range.setAttribute('aria-valuetext',`${frequency} megahertz, ${far?'something is here but too weak to catch':heard?`${near.name}, ${tuned?'tuned in':'faint signal'}`:'static'}`);
  write($('label'),listening?'Listening':done?'Caught':tuned?'Listen':'Find a station first');
  listen.setAttribute('aria-disabled',String(Boolean(listening)||done||!tuned));
  ring(listening?listening.seconds:done?60:0);
  if(!listening)light(done?7:heard?Math.ceil(signal*7):0);
  for(const s of stations){
   const slot=demo.querySelector(`[data-slot="${s.id}"]`),where=caught.get(s.id);
   slot.querySelector('.dial-card').hidden=!where;
   slot.querySelector('.dial-empty').hidden=Boolean(where);
   write(slot.querySelector('[data-where]'),where?`Caught in ${where}`:'');
  }
  write($('count'),`${caught.size} of ${stations.length}`);
  write($('bandcount'),`${caught.size} of ${stations.length} caught`);
  // The chip keeps its space when hidden, so the header never moves.
  const all=caught.size===stations.length;
  write($('band'),all?'Complete':'New band');
  $('band').style.visibility=caught.size&&!all?'hidden':'';
  write($('hood'),places[place]);
  for(const flag of demo.querySelectorAll('[data-flag]'))flag.toggleAttribute('hidden',!caught.has(flag.dataset.flag));
  again.hidden=!caught.size;
  const {count,fresh}=reachNow();
  // The status line already says when the band is complete.
  write($('hint'),all?'':!fresh?`You have everything in reach of ${places[place]}. Try another neighbourhood.`:arrived?`You are in ${places[place]}. ${count} ${count===1?'station':'stations'} in reach, ${fresh} of them new to you.`:tuned&&!done?'Press the knob and stay for a minute to keep this station.':'Turn the knob to find another station.');
 };
 const stop=()=>{clearInterval(timer);listening=undefined;};
 const unstamp=()=>{clearTimeout(stampTimer);stamp.hidden=true;knobbox.classList.remove('dial-pulse');};
 // One status line: a catch stays until the dial leaves that station, a loss until the next tune-in.
 const say=(text,id,isLost=false)=>{status.textContent=text;caughtId=id;lost=isLost;};
 const lose=why=>{
  const at=clock(listening.seconds);stop();
  say(`You lost it at ${at}. ${why}`,undefined,true);
 };
 // A new neighbourhood gets its own screen for a moment. Any tuning or press clears it.
 const dismiss=()=>{clearTimeout(arriveTimer);arrive.hidden=true;};
 const greet=()=>{
  const {count,fresh}=reachNow();
  dismiss();
  write($('arriveplace'),places[place]);
  write($('arrivecount'),`${count} in reach, ${fresh} new`);
  // Reading the width lets the static wipe start over.
  void arrive.offsetWidth;arrive.hidden=false;
  arriveTimer=setTimeout(dismiss,1600);
 };
 const tune=mhz=>{range.value=mhz;range.dispatchEvent(new Event('input'));};
 // A drag or tap that ends close to a station in reach settles on it. Keyboard steps never do.
 const settle=()=>{
  dragging=false;
  const mhz=Number(range.value),station=stations.find(s=>Math.abs(mhz-s.mhz)<.501&&inReach(s));
  if(station&&mhz!==station.mhz)tune(station.mhz);
 };
 const tick=()=>{
  // Sixty counted seconds pass in six real ones.
  const passed=Math.min(60,Math.floor((performance.now()-listening.start)/100));
  listening.seconds=reducedMotion.matches?passed-passed%10:passed;
  if(passed<60){ring(listening.seconds);return;}
  const {station}=listening;stop();
  caught.set(station.id,places[place]);
  say(`Caught ${station.name} in ${places[place]}. ${caught.size} of ${stations.length}.${caught.size===stations.length?' Band complete. It took three neighbourhoods.':''}`,station.id);
  unstamp();stamp.hidden=false;knobbox.classList.add('dial-pulse');stampTimer=setTimeout(unstamp,1200);
  render();
 };
 range.addEventListener('input',()=>{
  const now=read();
  arrived=false;dismiss();
  // A held drag may wander inside the settling zone without losing the catch.
  if(listening){if(dragging?Math.abs(now.mhz-listening.station.mhz)>.501:!now.tuned||now.near!==listening.station)lose('Tune back in.');}
  else if((lost&&now.tuned)||(caughtId&&!(now.tuned&&now.near.id===caughtId)))say('');
  render();
 });
 demo.addEventListener('change',event=>{
  if(event.target.type!=='radio')return;
  place=Number(event.target.value);
  if(listening)lose('You moved away.');else say('');
  arrived=true;
  render();greet();
 });
 demo.querySelector('.dial-device').addEventListener('pointerdown',dismiss);
 range.addEventListener('pointerdown',()=>{
  dragging=true;
  const up=()=>{
   removeEventListener('pointerup',up);removeEventListener('pointercancel',up);
   // A tap can set the value just after the pointer lifts.
   setTimeout(settle);
  };
  addEventListener('pointerup',up);addEventListener('pointercancel',up);
 });
 // Dragging round the knob turns the range through the same 270 degrees as the notch.
 const bearing=event=>{
  const box=listen.getBoundingClientRect(),x=event.clientX-box.x-box.width/2,y=event.clientY-box.y-box.height/2;
  // Too near the middle to have a direction.
  return Math.hypot(x,y)<16?undefined:Math.atan2(y,x)*180/Math.PI;
 };
 listen.addEventListener('pointerdown',event=>{
  if(event.button)return;
  spun=false;turn={id:event.pointerId,x:event.clientX,y:event.clientY};
  listen.setPointerCapture(event.pointerId);
 });
 listen.addEventListener('pointermove',event=>{
  if(event.pointerId!==turn?.id)return;
  const angle=bearing(event);
  if(!spun){
   if(Math.hypot(event.clientX-turn.x,event.clientY-turn.y)<6)return;
   spun=dragging=true;turn.value=Number(range.value);
  }else if(angle!==undefined&&turn.angle!==undefined){
   const step=(angle-turn.angle+540)%360-180;
   turn.value=Math.min(95,Math.max(76,turn.value+step*19/270));
   tune(turn.value.toFixed(1));
  }
  turn.angle=angle;
 });
 const release=event=>{
  if(event.pointerId!==turn?.id)return;
  turn=undefined;
  if(spun)settle();
 };
 listen.addEventListener('pointerup',release);
 listen.addEventListener('pointercancel',release);
 listen.addEventListener('click',event=>{
  dismiss();
  // The click that ends a turn is not a press. Keyboard clicks have no detail.
  if(spun&&event.detail){spun=false;return;}
  if(listen.getAttribute('aria-disabled')==='true')return;
  say('');unstamp();
  listening={station:read().near,start:performance.now(),seconds:0};
  timer=setInterval(tick,100);
  render();
 });
 again.addEventListener('click',()=>{
  stop();unstamp();dismiss();caught.clear();say('');arrived=false;
  range.focus();render();
 });
 const leave=()=>{if(listening){lose('Press the knob to try again.');render();}};
 document.addEventListener('visibilitychange',()=>{if(document.hidden)leave();});
 addEventListener('pagehide',()=>{unstamp();leave();});
 demo.querySelectorAll('[data-live]').forEach(element=>{element.hidden=false;});
 demo.querySelectorAll('[data-still],[data-nojs]').forEach(element=>{element.hidden=true;});
 render();
})();
