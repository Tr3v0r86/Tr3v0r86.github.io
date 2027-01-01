// Moves the drawn plan so the chosen room fills the frame.
(()=>{
 const demo=document.querySelector('[data-demo="plan"]');if(!demo)return;
 const frame=demo.querySelector('.lm-plan .case-figure-media'),sheet=demo.querySelector('.lm-sheet'),buttons=[...demo.querySelectorAll('[data-room]')],notes=[...demo.querySelectorAll('[data-room-notes]')];
 let room='all';
 const fit=(offset,size,space)=>size<=space?(space-size)/2:Math.min(0,Math.max(space-size,offset));
 const show=()=>{
  demo.classList.toggle('is-close',room!=='all');
  const width=frame.clientWidth,height=frame.clientHeight,sheetHeight=sheet.offsetHeight,note=notes.find(n=>n.dataset.roomNotes===room);
  const [x,y,w,h]=(note?note.dataset.area.split(' ').map(Number):[0,0,1600,791]).map(n=>n*width/1600);
  const scale=Math.min(width/w,height/h);
  sheet.style.transform=`translate(${fit(width/2-(x+w/2)*scale,width*scale,width)}px,${fit(height/2-(y+h/2)*scale,sheetHeight*scale,height)}px) scale(${scale})`;
  buttons.forEach(b=>b.setAttribute('aria-pressed',b.dataset.room===room));
  notes.forEach(n=>n.classList.toggle('is-shown',n===note));
 };
 demo.addEventListener('click',event=>{const button=event.target.closest('[data-room]');if(button){room=button.dataset.room;show();}});
 demo.classList.add('is-live');
 new ResizeObserver(show).observe(frame);
})();
