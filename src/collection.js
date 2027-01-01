// Progressive enhancement shared by every page: work index controls, the way back to them, image fallbacks and on-screen video.
(() => {
 // Work index. State lives in the URL (?filter=objects&view=list), so a reload, shared link or Back restores it.
 const index=document.querySelector('[data-work-index]');
 if(index){
  const list=index.querySelector('[data-entries]'),entries=[...list.querySelectorAll('[data-categories]')],result=index.querySelector('[data-result]');
  const filters=[...index.querySelectorAll('[data-filter]')],views=[...index.querySelectorAll('[data-view-option]')];
  const press=(buttons,active)=>buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===active)));
  const remember=query=>{try{sessionStorage.setItem('work-view',query);}catch{}};
  let filter,view;
  const read=()=>{
   const params=new URLSearchParams(location.search),wanted=name=>(params.get(name)||'').toLowerCase();
   filter=filters.find(b=>b.dataset.filter===wanted('filter'))||filters[0];
   view=views.find(b=>b.dataset.viewOption===wanted('view'))||views[0];
  };
  const render=()=>{
   const value=filter.dataset.filter;let count=0;
   entries.forEach(entry=>{const show=value==='all'||entry.dataset.categories.split(' ').includes(value);entry.hidden=!show;if(show)count++;});
   list.dataset.view=view.dataset.viewOption;press(filters,filter);press(views,view);
   const text=`${count} ${count===1?'project':'projects'}${value==='all'?'':` in ${filter.dataset.label}`}`;
   if(result.textContent!==text)result.textContent=text;
  };
  const save=()=>{
   const url=new URL(location.href),set=(name,value,initial)=>value===initial?url.searchParams.delete(name):url.searchParams.set(name,value);
   set('filter',filter.dataset.filter,'all');set('view',view.dataset.viewOption,'grid');
   history.replaceState(history.state,'',url);remember(url.search);
  };
  filters.forEach(b=>b.addEventListener('click',()=>{filter=b;render();save();}));
  views.forEach(b=>b.addEventListener('click',()=>{view=b;render();save();}));
  addEventListener('popstate',()=>{read();render();});
  read();render();remember(location.search);index.classList.add('is-enhanced');
 }else{
  // "All work" on a project page returns to the filter and view the visitor left.
  let query='';try{query=sessionStorage.getItem('work-view')||'';}catch{}
  if(/^\?[\w=&-]+$/.test(query))document.querySelectorAll('[data-work-return]').forEach(a=>{a.search=query;});
 }
 const failed=img=>{img.classList.add('image-failed');if(img.parentElement.querySelector('.image-fallback'))return;const label=document.createElement('span');label.className='image-fallback';label.textContent=img.alt;img.parentElement.append(label);};
 document.querySelectorAll('img').forEach(img=>{img.addEventListener('error',()=>failed(img));if(img.complete&&!img.naturalWidth)failed(img);});
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&'IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(en=>en.isIntersecting?en.target.play().catch(()=>{}):en.target.pause()),{threshold:.5});document.querySelectorAll('.case-figure video').forEach(v=>io.observe(v));}
})();
