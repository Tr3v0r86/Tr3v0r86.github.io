// Sample rotation. Whoever has rested least sits out, so rests never drift more than one apart.
// A latecomer is credited with the highest rest count so far, as if they had just rested. That keeps it
// true after they join and puts them last in line to sit out.
(()=>{
const demo=document.querySelector('[data-demo="rotation"]');if(!demo)return;
const $=s=>demo.querySelector(s),$$=s=>[...demo.querySelectorAll(s)];
const names=['Ada','Ben','Cleo','Dev','Eli','Fay','Gus','Hana','Ivo','Jun'];
const words=['','one more player','two more players','three more players'];
const still=matchMedia('(prefers-reduced-motion: reduce)');
const halves=$$('[data-court]'),bench=$('[data-bench]'),board=$('[data-board]');
const tokens=new Map($$('.pd-player').map(el=>[el.textContent,el]));
let size=7,booked=2,round,people,together,against,games;

const key=(a,b)=>a.name<b.name?a.name+b.name:b.name+a.name;
const add=(map,a,b)=>map.set(key(a,b),(map.get(key(a,b))||0)+1);
// Pairing cost: repeated partners first, repeated opponents second.
const cost=([a,b,c,d])=>20*((together.get(key(a,b))||0)**2+(together.get(key(c,d))||0)**2)+[[a,c],[a,d],[b,c],[b,d]].reduce((n,[x,y])=>n+(against.get(key(x,y))||0)**2,0);
const best=options=>options.reduce((a,b)=>b.cost<a.cost?b:a);
const four=([a,b,c,d])=>best([[a,b,c,d],[a,c,b,d],[a,d,b,c]].map(g=>({games:[g],cost:cost(g)})));
function draw(on){
 if(on.length===4)return four(on).games;
 const [first,...others]=on,options=[];
 for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)for(let k=j+1;k<7;k++){
  const mates=[i,j,k],a=four([first,...mates.map(n=>others[n])]),b=four(others.filter((_,n)=>!mates.includes(n)));
  options.push({games:[...a.games,...b.games],cost:a.cost+b.cost});
 }
 return best(options).games;
}
const join=(name,joined,level)=>({name,joined,level,played:0,rested:0,lastRest:joined-1});
const rests=p=>p.rested+p.level;
function restingNext(){
 const resting=people.length-4*Math.min(booked,Math.floor(people.length/4));
 const order=[...people].sort((a,b)=>rests(a)-rests(b)||a.lastRest-b.lastRest||b.played-a.played||people.indexOf(b)-people.indexOf(a));
 return new Set(order.slice(0,resting));
}
function next(){
 const off=restingNext();
 round++;
 games=draw(people.filter(p=>!off.has(p)));
 for(const p of people)if(off.has(p)){p.rested++;p.lastRest=round;}else p.played++;
 for(const [a,b,c,d] of games){add(together,a,b);add(together,c,d);for(const x of [a,b])for(const y of [c,d])add(against,x,y);}
}
function token(p){
 if(!tokens.has(p.name)){const el=document.createElement('li');el.className='pd-player';tokens.set(p.name,el);}
 const el=tokens.get(p.name);el.textContent=p.name;
 if(!p.played&&!p.rested){const s=document.createElement('small');s.textContent=restingNext().has(p)?'just arrived':'just arrived, plays next';el.append(s);}
 return el;
}
function show(message){
 const from=new Map([...tokens].filter(([,el])=>el.isConnected).map(([n,el])=>[n,el.getBoundingClientRect()]));
 const on=new Set(games.flat());
 halves.forEach((half,i)=>{
  const game=games[i],pairs=half.querySelectorAll('.pd-pair'),empty=half.querySelector('[data-empty]');
  half.hidden=i>=booked;half.classList.toggle('is-empty',!game);
  pairs[0].replaceChildren(...(game?[token(game[0]),token(game[1])]:[]));pairs[1].replaceChildren(...(game?[token(game[2]),token(game[3])]:[]));
  if(empty){const short=8-people.length;empty.hidden=!!game;empty.textContent=short>0?`Empty. Needs ${words[short]}.`:'Free from the next round.';}
 });
 const off=people.filter(p=>!on.has(p)).map(token);
 if(!off.length){const li=document.createElement('li');li.className='pd-none';li.textContent='Nobody. Everyone’s on court.';off.push(li);}
 bench.replaceChildren(...off);
 $('[data-round]').textContent=round;
 board.style.setProperty('--n',people.length);
 board.replaceChildren(...people.map(p=>{const li=document.createElement('li');li.classList.toggle('is-on',on.has(p));li.innerHTML=`<strong>${p.name}</strong><span><b>${p.played}</b> played</span><span><b>${p.rested}</b> rested</span>`;return li;}));
 const starters=people.filter(p=>p.joined===1),counts=starters.map(p=>p.rested),lo=Math.min(...counts),hi=Math.max(...counts);
 const who=starters.length<people.length?'Everyone who started':'Everyone';
 $('[data-status]').textContent=message||(hi===0?'Nobody has to rest.':lo===hi?`${who} has played ${starters[0].played} and rested ${lo}.`:`${who} has rested ${lo} or ${hi} rounds, never more than one apart.`);
 $('[data-late]').setAttribute('aria-disabled',people.length>=names.length);
 if(still.matches)return;
 for(const [name,a] of from){
  const el=tokens.get(name);if(!el.isConnected)continue;
  const b=el.getBoundingClientRect(),x=a.left-b.left,y=a.top-b.top;
  if(x||y)el.animate([{transform:`translate(${x}px,${y}px)`},{transform:'none'}],{duration:420,easing:'cubic-bezier(.2,.7,.2,1)'});
 }
}
function start(){round=0;together=new Map();against=new Map();people=names.slice(0,size).map(n=>join(n,1,0));next();}

$('[data-next]').addEventListener('click',()=>{next();show();});
$('[data-reset]').addEventListener('click',()=>{start();show();});
$('[data-late]').addEventListener('click',()=>{
 if(people.length>=names.length)return show('Ten is the most this sample takes.');
 const p=join(names[people.length],round+1,Math.max(...people.map(rests)));people.push(p);
 show(`${p.name} has arrived and ${restingNext().has(p)?'waits for a place':`plays in round ${round+1}`}.`);
});
for(const name of ['players','courts'])$$(`[data-${name}]`).forEach((button,_,all)=>button.addEventListener('click',()=>{
 all.forEach(b=>b.setAttribute('aria-pressed',b===button));
 if(name==='players')size=+button.dataset.players;else booked=+button.dataset.courts;
 start();show();
}));
start();show();demo.classList.add('is-live');
})();
