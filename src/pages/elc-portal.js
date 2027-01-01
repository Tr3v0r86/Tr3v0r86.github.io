// The sample week: choose a day, filter by age group, jump to the open sign-up.
(() => {
 const demo=document.querySelector('[data-portal]');if(!demo)return;
 const all=(selector,root=demo)=>[...root.querySelectorAll(selector)];
 const days=all('[data-day]'),dates=all('[data-date]'),filters=all('[data-age]'),status=demo.querySelector('[data-portal-status]');
 let day=days.find(b=>b.getAttribute('aria-pressed')==='true').dataset.day,age='all';
 const fits=node=>age==='all'||!node.dataset.ages||node.dataset.ages.split(' ').includes(age);
 // Hides what is not for this age group and says so when nothing is left.
 const sift=(box,empty)=>{const items=all('[data-ages]',box),left=items.filter(node=>{node.hidden=!fits(node);return !node.hidden;}).length;box.querySelector(empty).hidden=left>0;return left;};
 const render=()=>{
  days.forEach(b=>{b.setAttribute('aria-pressed',String(b.dataset.day===day));sift(b,'.pp-day-none');});
  filters.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.age===age)));
  let count=0;dates.forEach(section=>{count+=sift(section,'.pp-none');section.hidden=section.dataset.date!==day;});
  return {count,open:sift(demo.querySelector('.pp-signup'),'.pp-none')};
 };
 const choose=value=>{day=value;render();status.textContent=dates.find(d=>!d.hidden).innerText.replace(/\s+/g,' ');};
 days.forEach(b=>b.addEventListener('click',()=>choose(b.dataset.day)));
 filters.forEach(b=>b.addEventListener('click',()=>{age=b.dataset.age;const {count,open}=render();status.textContent=`${b.textContent}: ${count} things on this week, ${open||'no'} open sign-up${open===1?'':'s'}.`;}));
 demo.querySelector('[data-show]').addEventListener('click',e=>{choose(e.currentTarget.dataset.show);const target=days.find(b=>b.dataset.day===day);target.focus({preventScroll:true});target.scrollIntoView({block:'nearest'});});
 demo.classList.add('is-live');render();
})();
