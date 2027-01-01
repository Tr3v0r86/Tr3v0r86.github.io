// The sample dashboard. Nothing is stored: a reload or the reset button brings the sample back.
(() => {
 const demo=document.querySelector('[data-dashboard]');if(!demo)return;
 const find=selector=>demo.querySelector(selector),rows=[...demo.querySelectorAll('[data-row]')],form=find('form'),status=find('[data-status]');
 const render=()=>{
  let sum=0;const levels=[0,0,0,0];
  rows.forEach(row=>{
   const done=Number(row.querySelector('[data-done]').value),level=row.querySelector('[data-level]').value,name=row.querySelector('[data-name]').value.trim()||'Unnamed project';
   sum+=done;levels[level]++;row.dataset.priority=level;row.classList.toggle('is-done',done===100);
   row.querySelector('[data-percent]').textContent=done+'%';
   row.querySelector('[data-level]').setAttribute('aria-label',`Priority for ${name}`);
   row.querySelector('[data-done]').setAttribute('aria-label',`Complete, ${name}`);row.querySelector('[data-done]').setAttribute('aria-valuetext',done+'%');
   row.querySelector('[data-done]').style.setProperty('--done',done+'%');
  });
  const total=Math.round(sum/rows.length)+'%';
  find('[data-total]').textContent=total;find('[data-bar]').style.width=total;
  find('[data-attention]').textContent=`${levels[0]||'None'} blocked or at risk, ${levels[1]||'none'} ${levels[1]===1?'needs':'need'} attention`;
  return total;
 };
 form.addEventListener('submit',e=>e.preventDefault());
 form.addEventListener('input',render);
 form.addEventListener('change',e=>{if(!e.target.matches('[data-name]'))status.textContent=`${render()} complete overall. ${find('[data-attention]').textContent}.`;});
 form.addEventListener('reset',()=>setTimeout(()=>{status.textContent=`Sample restored. ${render()} complete overall.`;}));
 demo.classList.add('is-live');render();
})();
