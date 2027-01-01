(()=>{
const demo=document.querySelector('[data-demo="trip"]');if(!demo)return;
const $$=s=>[...demo.querySelectorAll(s)];
const links=$$('[data-stop]'),items=$$('[data-item]'),visits=$$('[data-visit]'),seen=new Set();
const status=demo.querySelector('[data-status]'),onward=demo.querySelector('[data-onward]');
let at=0;
function show(){
 demo.dataset.at=at;
 for(const a of links){const n=+a.dataset.stop;if(n===at)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');a.classList.toggle('is-visited',seen.has(n));}
 items.forEach((li,n)=>li.classList.toggle('is-here',n===at));
 visits.forEach((b,n)=>{b.firstElementChild.textContent=seen.has(n)?'Visited. Undo':'Mark as visited';b.classList.toggle('is-visited',seen.has(n));});
 onward.textContent=at===items.length-1?'Back to the first stop':'Next stop';
 status.textContent=`Stop ${at+1} of ${items.length}. ${seen.size} visited.`;
}
for(const a of links)a.addEventListener('click',event=>{event.preventDefault();at=+a.dataset.stop;show();});
visits.forEach((b,n)=>b.addEventListener('click',()=>{seen.has(n)?seen.delete(n):seen.add(n);show();}));
onward.addEventListener('click',()=>{at=(at+1)%items.length;show();});
show();demo.classList.add('is-live');
})();
