(()=>{
 const demo=document.querySelector('[data-demo="papercolor"]');if(!demo)return;
 const faces=[...demo.querySelectorAll('[data-face]')],steps=[...demo.querySelectorAll('[data-step]')],said=demo.querySelector('[data-said]'),device=demo.querySelector('.pc-device');
 const today=faces.findIndex(f=>f.hasAttribute('data-today')),last=faces.length-1;
 let day=today;
 function refresh(message){
  faces.forEach((f,i)=>f.toggleAttribute('hidden',i!==day));
  demo.dataset.band=day===today?'blue':'green';
  steps.forEach(b=>b.setAttribute('aria-disabled',String(day+Number(b.dataset.step)<0||day+Number(b.dataset.step)>last)));
  const label=faces[day].getAttribute('aria-label');
  // The face already shows the day, so that message is for screen readers only.
  said.classList.toggle('is-spoken',!message);
  said.textContent=message||label[0].toUpperCase()+label.slice(1)+'.';
  demo.querySelector('[data-press]').hidden=false;
  demo.querySelector('.pc-strip').setAttribute('aria-label','A 24-hour strip with two thin marks: the daily wake-up at 04:00 and your button press at 09:12. The rest of the day the computer is powered off.');
  device.classList.remove('is-refreshing');void device.offsetWidth;device.classList.add('is-refreshing');
 }
 steps.forEach(b=>b.addEventListener('click',()=>{if(b.getAttribute('aria-disabled')==='true')return;day+=Number(b.dataset.step);refresh();}));
 demo.querySelector('[data-fetch]').addEventListener('click',()=>{
  demo.querySelectorAll('[data-updated]').forEach(t=>{t.textContent='09:12';});
  refresh('Fetched again at 09:12. Nothing has changed, and it stays on the day you were reading.');
 });
 demo.classList.add('is-live');
})();
