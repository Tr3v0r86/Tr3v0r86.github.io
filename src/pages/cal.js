// Cal layout studies: swap the face on the disc, mark which events survive, show the corners the circle removes.
(()=>{
 const demo=document.querySelector('[data-cal]');if(!demo)return;
 const buttons=[...demo.querySelectorAll('[data-study]')],square=demo.querySelector('[data-square]'),result=demo.querySelector('.cal-result'),events=[...demo.querySelectorAll('.cal-line li')];
 buttons.forEach(b=>b.addEventListener('click',()=>{
  const id=b.dataset.study,note=demo.querySelector(`[data-note="${id}"]`),shown=note.dataset.shows.split(' ');
  buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  demo.querySelectorAll('[data-face]').forEach(f=>f.classList.toggle('is-on',f.dataset.face===id));
  events.forEach((li,i)=>li.classList.toggle('is-in',shown.includes(String(i))));
  result.textContent=note.textContent;
 }));
 square.addEventListener('click',()=>square.setAttribute('aria-pressed',String(demo.classList.toggle('is-square'))));
 demo.classList.add('is-live');
})();
