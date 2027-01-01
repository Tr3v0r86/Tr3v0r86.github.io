(()=>{
 const demo=document.querySelector('[data-demo="jarvis"]');
 if(!demo)return;
 const added=demo.querySelector('[data-added]'),result=demo.querySelector('[data-result]'),replies=[...demo.querySelectorAll('[data-reply]')];
 // The written page shows the line filed. With a script, it waits for the visitor's reply.
 added.hidden=true;
 result.textContent='Waiting for a reply. Nothing is filed yet.';
 for(const button of replies)button.addEventListener('click',()=>{
  const yes=button.dataset.reply==='yes';
  for(const b of replies)b.setAttribute('aria-pressed',b===button);
  added.hidden=!yes;
  result.textContent=yes?'Filed. The page has one more line.':'Not filed. The message itself is still kept.';
 });
 demo.classList.add('is-live');
})();
