(()=>{
 const demo=document.querySelector('[data-demo="daybook"]');if(!demo)return;
 const HOUR=38,TOP=30.5,find=name=>demo.querySelector(`[data-${name}]`),range=demo.querySelector('input');
 const events=[...demo.querySelectorAll('.db-event')].map(el=>({el,from:+el.dataset.from,to:+el.dataset.to,title:el.dataset.title,when:el.querySelector('.db-when')}));
 const clock=m=>`${String(Math.floor(m/60)).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`;
 const gap=m=>m<60?`${m} min`:`${Math.floor(m/60)} h${m%60?` ${m%60} min`:''}`;
 function draw(){
  // The window starts one full hour before the current hour, as on the device.
  const now=+range.value,start=Math.floor(now/60)*60-60,current=events.find(v=>v.from<=now&&now<v.to),next=events.find(v=>v.from>now);
  for(const v of events){
   v.el.dataset.state=v.to<=now?'past':v===current?'current':'next';
   if(v.when)v.when.textContent=v===current?`${v.to-now} min left`:v===next&&v.from-now<60?`in ${v.from-now} min`:clock(v.from);
  }
  const says=current?`${current.title}, ${current.to-now} min left`:`${next.title} in ${gap(next.from-now)}`;
  demo.querySelectorAll('[data-scroll]').forEach(g=>g.setAttribute('transform',`translate(0 ${-start/60*HOUR})`));
  find('now').setAttribute('transform',`translate(0 ${TOP+now/60*HOUR})`);
  find('now').classList.toggle('is-covered',Boolean(current));
  find('clock').textContent=find('time').textContent=clock(now);
  find('says').textContent=says;
  find('window').textContent=`${clock(start)} to ${clock(start+420)}`;
  range.setAttribute('aria-valuetext',`${clock(now)}, ${says}`);
 }
 range.addEventListener('input',draw);
 draw();demo.classList.add('is-live');
})();
