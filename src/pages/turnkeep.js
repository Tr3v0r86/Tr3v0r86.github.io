// Finds a part of the case in the illustration. Choosing the same part again shows the whole case.
(() => {
 const demo=document.querySelector('.tk-case[data-demo]');
 if(!demo)return;
 const buttons=[...demo.querySelectorAll('[data-part]')],shapes=[...demo.querySelectorAll('[data-shape]')];
 let active='';
 const choose=id=>{
  active=active===id?'':id;
  buttons.forEach(b=>{const on=b.dataset.part===active;b.setAttribute('aria-pressed',String(on));b.parentElement.classList.toggle('is-active',on);});
  demo.classList.toggle('has-part',!!active);
  shapes.forEach(s=>s.classList.toggle('is-active',s.dataset.shape===active));
 };
 buttons.forEach(b=>b.addEventListener('click',()=>choose(b.dataset.part)));
 shapes.forEach(s=>s.querySelector('.tk-line').addEventListener('click',()=>choose(s.dataset.shape)));
 demo.classList.add('is-live');
})();
