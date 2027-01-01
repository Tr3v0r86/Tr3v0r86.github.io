(()=>{
 const demo=name=>document.querySelector(`.minutes [data-demo="${name}"]`);
 const recorder=demo('recorder'),laptop=demo('laptop'),review=demo('approve');
 if(!recorder||!laptop||!review)return;
 recorder.querySelector('[data-try]').addEventListener('click',()=>{
  recorder.querySelector('[data-result]').textContent='Still locked. A public key can lock a recording. Only the matching private key opens it, and the laptop has that.';
 });
 // The written page shows the laptop already open. With a script, the visitor opens it.
 const open=laptop.querySelector('[data-open]'),heard=laptop.querySelector('[data-result]');
 laptop.classList.add('is-locked');
 open.addEventListener('click',()=>{
  const locked=laptop.classList.toggle('is-locked');
  open.textContent=locked?'Open it on the laptop':'Lock it again';
  heard.textContent=locked?'Locked.':'Open. “Let’s move the launch to Friday.”';
 });
 const approve=review.querySelector('[data-approve]'),filed=review.querySelector('[data-filed]'),note=review.querySelector('[data-result]');
 filed.textContent='Not yet';
 approve.addEventListener('click',()=>{
  const done=filed.textContent==='Not yet';
  filed.textContent=done?'Yes, approved':'Not yet';
  approve.textContent=done?'Start again':'Approve the transcript';
  note.textContent=done?'Approved, so the transcript is filed.':'Back to waiting. Nothing is filed.';
 });
 for(const el of [recorder,laptop,review])el.classList.add('is-live');
})();
