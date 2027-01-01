(()=>{
 const demo=document.querySelector('.db-archive');if(!demo)return;
 const $=s=>demo.querySelector(s),$$=s=>[...demo.querySelectorAll(s)];
 const frames=$$('.db-frame'),search=$('#db-search'),count=$('.db-count'),empty=$('.db-empty'),mark=$('.db-mark'),verdict=$('.db-verdict'),state=$('.db-state'),tray=$('.db-tray ul');
 let type='all',open=frames[0];
 function review(){
  const hold=open.dataset.hold,marked='marked' in open.dataset;
  verdict.dataset.state=hold?'waiting':marked?'marked':'reviewed';
  state.querySelector('strong').textContent=hold?'Waiting for review':marked?'Marked for reuse':'Reviewed';
  state.querySelector('span').textContent=hold||(marked?'The source page and attribution go with it.':'The checks are done, so it can be shortlisted.');
  mark.disabled=!!hold;mark.textContent=marked?'Remove the mark':'Mark for reuse';
 }
 function show(frame){
  open=frame;
  for(const f of frames)f.querySelector('button').setAttribute('aria-pressed',f===frame);
  for(const el of $$('[data-field]'))el.textContent=frame.dataset[el.dataset.field];
  $('.db-preview').replaceChildren(frame.querySelector('.db-picture').cloneNode(true));
  review();
 }
 function filter(){
  const words=search.value.toLowerCase().split(/\s+/).filter(Boolean);
  const found=frames.filter(f=>{const hit=(type==='all'||f.dataset.type===type)&&words.every(w=>f.dataset.words.includes(w));f.hidden=!hit;return hit;});
  count.textContent=found.length===1?'1 record':`${found.length} records`;
  empty.hidden=!!found.length;
  if(found.length&&open.hidden)show(found[0]);
 }
 function choose(value){type=value;for(const b of $$('[data-filter]'))b.setAttribute('aria-pressed',b.dataset.filter===value);filter();}
 function list(){
  const marked=frames.filter(f=>'marked' in f.dataset);
  tray.replaceChildren(...(marked.length?marked.map(f=>`${f.dataset.title.replace(/\.$/,'')}, ${f.dataset.source.split(', ')[1]}`):['Nothing yet. Open a reviewed record to mark it.']).map(text=>Object.assign(document.createElement('li'),{textContent:text})));
 }
 for(const f of frames)f.querySelector('button').addEventListener('click',()=>show(f));
 for(const b of $$('[data-filter]'))b.addEventListener('click',()=>choose(b.dataset.filter));
 search.addEventListener('input',filter);
 $('[data-clear]').addEventListener('click',()=>{search.value='';choose('all');search.focus();});
 mark.addEventListener('click',()=>{if(open.dataset.hold)return;open.toggleAttribute('data-marked');review();list();});
 demo.classList.add('is-live');
})();
