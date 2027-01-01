import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,readdir,mkdtemp,rm,writeFile,mkdir} from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import {gzipSync} from 'node:zlib';
import {validateCatalog,safeURL,verifyMedia} from '../scripts/build.mjs';
import {renderCase,renderHome,renderWork} from '../src/templates.mjs';
import {curated,tier,related,kinds,tiers,signatureLimit} from '../src/curation.mjs';
import {pageSlugs,pageAssets} from '../src/pages.mjs';
import {stepMedia} from '../src/minutes.mjs';
import {existsSync,readdirSync} from 'node:fs';
const catalog=JSON.parse(await readFile(new URL('../content/projects.json',import.meta.url),'utf8'));
const changed=fn=>{const c=structuredClone(catalog);fn(c);return c;};
test('real catalog includes the complete requested collection and decoded media',async()=>{const p=validateCatalog(catalog);assert.deepEqual(p.map(p=>p.slug),catalog.expectedSlugs);assert(p.some(p=>p.slug==='second-brain-builder'));assert(p.some(p=>p.slug==='trips'));assert(!p.some(p=>/face-tracking|espcam/.test(p.slug)));await verifyMedia(p);});
test('invalid content fails with an actionable field',()=>{
 for(const [change,match] of [
  [c=>c.projects[1].slug=c.projects[0].slug,/slug/],
  [c=>c.projects[0].summary='word '.repeat(91),/summary/],
  [c=>c.projects[0].summary='line\nline',/summary/],
  [c=>c.projects[0].cover.src='/media/../secret.png',/cover.src/],
  [c=>c.projects[0].gallery=[],/gallery/],
  [c=>c.projects[0].links[0].href='javascript:alert(1)',/href/],
  [c=>c.projects[0].privateNotes='do not publish',/unknown\/private/],
  [c=>c.projects[0].status='Shipped to thousands',/status/],
  [c=>c.projects.find(p=>p.slug==='learning-and-making').dateLabel='2026',/anonymous/],
  [c=>c.projects.find(p=>p.slug==='learning-and-making').summary='A school at ELC',/anonymous/],
  [c=>c.projects.find(p=>p.slug==='learning-and-making').links=[{label:'x',href:'https://example.com/'}],/anonymous/],
  [c=>c.projects.pop(),/manifest/],
  [c=>delete c.projects[0].tier,/tier/],
  [c=>c.projects[0].layout='carousel',/layout/],
  [c=>c.projects[0].categories=[],/categories/],
  [c=>c.projects[0].categories=['Gadgets'],/categories/],
  [c=>c.projects[0].related=[c.projects[1].slug],/related/],
  [c=>c.projects[0].related=[c.projects[1].slug,'not-a-project'],/invalid related project: not-a-project/],
  [c=>c.projects[0].related=[c.projects[0].slug,c.projects[1].slug],/invalid related project/],
  [c=>{for(const p of c.projects)p.tier='Signature';},/maximum 8 Signature/],
  [c=>c.projects[0].collectionFrame='poster',/collectionFrame/],
  [c=>c.projects[0].collectionTint='magenta',/collectionTint/],
  [c=>{const p=c.projects.find(p=>p.collectionFrame==='screen');delete p.collectionTint;},/collectionTint.*required/]
 ])assert.throws(()=>validateCatalog(changed(change)),match);
});
test('unsafe URL forms fail closed',()=>{for(const url of ['//bad.test','/x/../secret','/x/%2e%2e/secret','https://name:pass@x.test','https://x.test/" onload="x','javascript:alert(1)','http://x.test','data:text/html,x'])assert.equal(safeURL(url),false,url);for(const url of ['/turnkeep/','/#work','https://padlano.com/'])assert.equal(safeURL(url),true,url);});
test('text is escaped, attribution and accessible equivalents survive templates',()=>{const p=structuredClone(catalog.projects[0]);p.title='<img src=x onerror=alert(1)>';p.gallery[0].credit={text:'A & B',url:'https://example.org/'};p.gallery[0].textEquivalent='The wire connects <two> components.';const html=renderCase(p,[p]);assert(!html.includes('<img src=x'));assert(html.includes('&lt;img src=x onerror=alert(1)&gt;'));assert(html.includes('A &amp; B'));assert(html.includes('The wire connects &lt;two&gt; components.'));});
test('native links and case navigation do not depend on JavaScript',()=>{const home=renderHome(catalog.projects);for(const p of catalog.projects)assert.equal(home.includes(`href="/work/${p.slug}/"`),p.featured,p.slug);const first=renderCase(catalog.projects[0],catalog.projects);assert(first.includes('href="/turnkeep/"'));assert(first.includes('href="/about/"'));assert(!first.includes('Previous piece'));assert(!first.includes('history.back'));});
test('cover attribution URL and accessible derivative are usable links',()=>{const p=structuredClone(catalog.projects[0]);p.cover.credit={text:'Artifact author',url:'https://example.org/author'};p.cover.accessibleLink={label:'Read the diagram',href:'/media/diagram.svg'};const html=renderCase(p,[p]);assert(html.includes('href="https://example.org/author"'));assert(html.includes('href="/media/diagram.svg"'));});
test('missing or corrupt files stop media validation',async()=>{const tmp=await mkdtemp(path.join(os.tmpdir(),'portfolio-test-'));try{const p=structuredClone(catalog.projects[0]);p.cover={...p.cover,src:'/media/broken.webp',variants:[]};await assert.rejects(verifyMedia([p],tmp),/invalid or missing/);await mkdir(path.join(tmp,'media'));await writeFile(path.join(tmp,'media/broken.webp'),'not an image');await assert.rejects(verifyMedia([p],tmp),/invalid or missing/);}finally{await rm(tmp,{recursive:true,force:true});}});
test('first-party scripts and styles stay inside transfer budgets',async()=>{const size=async name=>gzipSync(await readFile(new URL('../src/'+name,import.meta.url)).catch(()=>readFile(new URL('../src/pages/'+name,import.meta.url)))).length;const sum=async names=>(await Promise.all(names.map(size))).reduce((a,b)=>a+b,0);
 const shared=await sum(['styles.css','cases.css']);assert(await sum(['styles.css','exhibition.css'])<30000,'home styles');
 for(const p of catalog.projects){const {styles,scripts}=pageAssets(p.slug);assert(shared+await sum(styles)<30000,p.slug+' styles');assert(await sum(['collection.js',...scripts])<20000,p.slug+' scripts');}const fonts=await Promise.all(['trevor-hand-bold','hanken-grotesk'].map(n=>readFile(new URL('../public/fonts/'+n+'.woff2',import.meta.url))));assert(fonts.reduce((n,b)=>n+b.length,0)<180000);});
test('gallery video needs a poster, stays out of covers and renders as video',()=>{const tk=c=>c.projects.find(p=>p.slug==='turnkeep');const v=tk(catalog).gallery.find(m=>m.poster);assert(v);
 assert.throws(()=>validateCatalog(changed(c=>delete tk(c).gallery.find(m=>m.poster).poster)),/poster/);
 assert.throws(()=>validateCatalog(changed(c=>tk(c).cover={...v})),/gallery/);
 const html=renderCase(tk(catalog),catalog.projects);assert(html.includes(`<video src="${v.src}" poster="${v.poster}"`));assert(!html.includes('autoplay'));});
test('curated home and work index expose every project through native links',()=>{const home=renderHome(catalog.projects),work=renderWork(catalog.projects);for(const heading of ['Selected work','The collection','On the workbench','A little about me.'])assert(home.includes(`>${heading}</h2>`),heading);for(const p of catalog.projects){assert.equal(home.includes(`href="/work/${p.slug}/"`),p.featured,p.slug);assert(work.includes(`href="/work/${p.slug}/"`),p.slug);}assert(!home.includes('carousel-controls'));assert(home.includes('/fonts/trevor-hand-bold.woff2'));assert(home.includes('/fonts/hanken-grotesk.woff2'));});
test('Jarvis case stays public-safe and renders its bespoke section',()=>{
 const p=catalog.projects.find(p=>p.slug==='jarvis'),priv=/\belc\b|(?<![-\w])\d{9,}(?![\w])|\/srv\/|\btail[0-9a-f]{4,}\b|ts\.net|tailnet|gbrain|\bssh\b|token/i;
 assert(p);assert.equal(p.status,'In development');assert.deepEqual(p.links,[]);assert.equal(p.featured,true);
 assert.doesNotMatch(JSON.stringify(p),priv);
 const html=renderCase(p,validateCatalog(catalog)),section=html.match(/<section class="jarvis-harness"[\s\S]*?<\/section>/)[0];
 assert(section.includes('Version 2 is built and not yet switched on.'));
 assert(!section.includes('—'));assert(!section.includes('!'));assert.doesNotMatch(section,priv);
 assert(!renderCase(catalog.projects.find(p=>p.slug==='second-brain-builder'),validateCatalog(catalog)).includes('jarvis-harness'));
});
test('Minutes case stays public-safe and renders its steps and spec sheet',()=>{
 const p=catalog.projects.find(p=>p.slug==='minutes'),priv=/\belc\b|school|vault|jarvis|gbrain|\/srv\/|\/users\/|192\.168|tailnet|token|hr\b/i;
 assert(p);assert.equal(p.status,'Hardware/software prototype');assert.deepEqual(p.links,[]);
 assert.doesNotMatch(JSON.stringify(p),priv);
 const html=renderCase(p,validateCatalog(catalog)),section=html.match(/<section class="minutes"[\s\S]*?<\/section>/)[0];
 for(const s of ['Press REC','Locked on device','Copy, then transcribe','Review and approve','Board','Screen','Battery','Privacy','never unlock','USB cable','Audio is never uploaded','version 0.2 in use','demo data'])assert(section.includes(s),s);
 assert(!section.includes('—'));assert.doesNotMatch(section,priv);assert(!p.summary.includes('—'));
 for(const t of [section,p.summary,p.descriptor])assert.doesNotMatch(t,/by voice|voiceprint|voice learning|recognis/i);
 for(const m of Object.values(stepMedia))for(const v of m.variants)assert(existsSync('public'+v.src),v.src);
});

test('the catalogue curates itself: tiers stay in order, no category is empty and every recommendation resolves',()=>{
 const ordered=validateCatalog(catalog),count=name=>ordered.filter(p=>tier(p)===name).length;
 assert.equal(ordered.length,catalog.expectedSlugs.length);assert.equal(new Set(ordered.map(p=>p.slug)).size,ordered.length);
 assert.equal(count('Signature'),signatureLimit);assert(count('Selected')>=7);assert(count('Workbench')>=5);
 const ranks=ordered.map(p=>tiers.indexOf(tier(p)));assert.deepEqual(ranks,[...ranks].sort((a,b)=>a-b));
 for(const kind of kinds)assert(ordered.some(p=>p.categories.includes(kind)),kind);
 for(const p of ordered)assert.equal(related(p,ordered).length,2,p.slug);
});
test('a new project joins the collection from its catalogue entry alone',()=>{
 const c=changed(c=>{const p=structuredClone(c.projects.find(p=>p.slug==='daybook'));Object.assign(p,{slug:'test-piece',title:'Test piece',order:99,tier:'Selected',featured:false,related:['trevos','moss']});c.projects.push(p);c.expectedSlugs.push(p.slug);});
 const ordered=validateCatalog(c),p=ordered.find(p=>p.slug==='test-piece');
 assert.equal(ordered.findLastIndex(x=>x.tier==='Selected'),ordered.indexOf(p));
 assert(renderWork(ordered).includes('href="/work/test-piece/"'));assert(!renderHome(ordered).includes('href="/work/test-piece/"'));
 const html=renderCase(p,ordered);for(const part of ['<h1>Test piece</h1>','case-hero','case-story','case-meta','Related work','Something different'])assert(html.includes(part),part);
});
test('every project page keeps the parts a visitor needs and shows every picture in the catalogue',()=>{
 const ordered=curated(catalog.projects);for(const slug of pageSlugs())assert(ordered.some(p=>p.slug===slug),slug);
 for(const p of ordered){
  const html=renderCase(p,ordered),count=re=>(html.match(re)||[]).length,ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(count(/<main /g),1,p.slug);assert.equal(count(/<h1[ >]/g),1,p.slug+' h1');assert.equal(new Set(ids).size,ids.length,p.slug+' ids');
  assert(!html.includes('undefined'),p.slug);assert(!html.includes('—'),p.slug+' em-dash');
  for(const l of p.links)assert(html.includes(`href="${l.href}"`),p.slug+' '+l.href);
  for(const m of [p.cover,...p.gallery])assert(html.includes(`src="${m.src}"`)||html.includes(`<image href="${m.src}"`),p.slug+' '+m.src);
  if(p.slug==='moss')continue;
  for(const part of ['case-hero','case-story','case-meta'])assert.equal(count(new RegExp(`class="[^"]*\\b${part}\\b`,'g')),1,p.slug+' '+part);
 }
});
test('page modules stay free of private detail',async()=>{
 const folder=new URL('../src/pages/',import.meta.url);
 for(const f of readdirSync(folder)){const text=await readFile(new URL(f,folder),'utf8');assert.doesNotMatch(text,/\belc\.ac\.th|tauquil|payal|ts\.net|tailnet|192\.168|\/srv\/|\/users\//i,f);}
});
test('Atlas case renders its questions, six stops, limits and spec sheet',()=>{
 const p=catalog.projects.find(p=>p.slug==='atlas');
 assert(p);assert.equal(p.status,'Internal working tool');assert.deepEqual(p.links.map(l=>l.href),['/work/second-brain-builder/']);
 const html=renderCase(p,validateCatalog(catalog)),section=html.match(/<section class="atlas"[\s\S]*?<\/section>/)[0];
 for(const s of ['Views','Runs on','Opens on','Built with','Index','Tests','Build time','Source'])assert(section.includes(`<dt>${s}</dt>`),s);
 assert.deepEqual([...section.matchAll(/class="atlas-place">([^<]+)</g)].map(m=>m[1]),['On the phone','On the way home','At the door','At the shelves','At the card drawers','Back on the phone']);
 assert.equal(section.match(/Under the hood:<\/em>/g).length,10);
 for(const m of [p.cover,...p.gallery])assert.equal(html.split(`<img src="${m.src}"`).length-1,1,m.src);
 assert.equal(p.descriptor,'A private page that shows me all my notes and projects');
 assert.equal(p.cover.caption,'Each box is a folder or file, coloured by age. Demo data.');
 assert(p.cover.textEquivalent.endsWith('This demo shows 1,085 files and hides 682 more in folders of build output and dependencies.'));
 for(const s of ['open promises by date, mine and other people','orange some time in the last year, and grey longer ago than that','as it was last written down.','so I can check what they','for a list of file names','reads pages and folder lists','by itself. If I start a Claude chat','give an agent new orders.','suggest a next step and change nothing','My PC, Mac and phone, in a browser','tried it on my own devices','Open promises by date, late ones first. Demo data.'])assert(section.includes(s),s);
 assert(!html.includes('A closer look'));assert(/href="\/assets\/atlas\.css\?v=\w{10}"/.test(html));assert(html.includes('href="/work/second-brain-builder/"'));
 assert(!section.includes('—'));assert(!section.includes('!'));assert(!p.summary.includes('—'));
 assert.throws(()=>renderCase({...p,gallery:p.gallery.slice(1)},catalog.projects),/missing atlas-today-due/);
});
test('Atlas and Second Brain pages and the V7 diagram carry nothing private',async()=>{
 const names=/\bschool/i;
 const machine=[/\b(?:\d{1,3}\.){3}\d{1,3}\b/,/[a-z\].]:\d{2,5}\b/i,/tailnet|\btail[0-9a-f]{4,}\b|\.ts\.net/i,/[a-z0-9-]\.local\b/i,/\/srv\/|\/home\/|\/users\/|\b[a-z]:\\/i,/\bssh\b/i,
  /\b(?:sk-[\w-]{16,}|gh[pousr]_[A-Za-z0-9]{20,}|github_pat_\w{20,}|tskey-[\w-]{10,}|AKIA[0-9A-Z]{16}|xox[baprs]-[\w-]{10,}|eyJ[\w-]{10,}\.[\w-]{10,}|[0-9a-f]{32,})/];
 const mail=/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g,header='trevor.cardozo@gmail.com';
 const found=text=>[...machine.filter(r=>r.test(text)).map(String),...(text.match(mail)||[]).filter(a=>a!==header)];
 // Invented samples prove each pattern can fail.
 for(const bad of ['10.0.0.99','host.example:4321','box.tail0000.ts.net','my tailnet','printer.local','/srv/example','/home/someone/x','/Users/someone','C:\\example','ssh into it','ghp_'+'a'.repeat(36),'0f'.repeat(20),'someone@example.com','pat@invented-academy.example'])assert(found(bad).length,bad);
 assert.match('a school',names);
 const projects=validateCatalog(catalog),texts=await Promise.all(['brain-v7.svg','brain-v7-portrait.svg'].map(async f=>[f,await readFile(new URL('../src/illustrations/'+f,import.meta.url),'utf8')]));
 for(const slug of ['atlas','second-brain-builder']){
  // Icon path data reads like addresses. The shared footer and the neighbouring project links are not part of these pages' own copy.
  const html=renderCase(projects.find(p=>p.slug===slug),projects).replace(/<svg class="icon[\s\S]*?<\/svg>/g,'');
  texts.push([slug,html]);
  assert.doesNotMatch(html.replace(/<footer[\s\S]*?<\/footer>/,''),names,slug);
 }
 for(const [name,text] of texts){assert.deepEqual(found(text),[],name);if(name.endsWith('.svg'))assert.doesNotMatch(text,names,name);}
});
test('dial page assets stay inside transfer budgets',async()=>{
 const size=async name=>gzipSync(await readFile(new URL('../src/'+name,import.meta.url))).length;
 const [js,css,demo,collection,styles]=await Promise.all(['dial.js','dial.css','dial-demo.css','collection.js','styles.css'].map(size));
 assert(js<4000,'dial.js');assert(css+demo<7000,'dial css');assert(collection+js<20000,'scripts');assert(styles+css+demo<30000,'styles');
});
test('the borrowed photographs keep their licence notice',async()=>{
 const credits=await readFile(new URL('../public/icon-credits.txt',import.meta.url),'utf8');
 for(const s of ['https://github.com/esp32-si4732/ats-mini','Copyright (c) 2025 ESP32-SI4732 Radio','Permission is hereby granted, free of charge','The above copyright notice and this permission notice shall be included'])assert(credits.includes(s),s);
 const files=(await readdir(new URL('../public/media/',import.meta.url))).filter(f=>f.startsWith('lilygo-'));
 assert.equal(files.length,5);
 for(const f of files)assert(credits.includes(f),f);
});
test('dial concept page stays honest, public-safe and renameable',()=>{
 const p=catalog.projects.find(p=>p.slug==='station-keeper'),priv=/\belc\b|school|vault|\/srv\/|\/users\/|tailnet|gbrain|token/i;
 assert(p);assert.equal(p.status,'Concept');assert.equal(p.featured,false);assert.deepEqual(p.links,[]);
 const main=q=>renderCase(q,validateCatalog(catalog)).match(/<main[\s\S]*<\/main>/)[0];
 const html=main(p);
 assert.equal(html.match(/<section\b[^>]*aria-labelledby=/g).length,5);assert.equal(html.match(/<section\b/g).length,5);assert.equal(html.match(/<h1\b/g).length,1);
 assert.equal(html.match(/<ol class="dial-questions">([\s\S]*?)<\/ol>/)[1].match(/<li>/g).length,5);
 for(const s of ['Nothing is built','not opened','Mockup'])assert(html.includes(s),s);
 // The photo credit is the only address on the page.
 const source='https://github.com/esp32-si4732/ats-mini',unlinked=html.replaceAll(`href="${source}"`,'');
 assert(html.includes(`href="${source}"`));
 for(const banned of ['—','!','http'])assert(!unlinked.includes(banned),banned);
 assert.doesNotMatch(html+JSON.stringify(p),/February/);
 const photos=p.gallery.filter(m=>/lilygo/.test(m.src));
 assert.equal(photos.length,2);
 for(const m of photos){assert.deepEqual(m.credit,{text:'Photo: ATS Mini project, MIT licence',url:source});assert(html.includes(m.src),m.src);}
 assert.equal(html.match(/href="https:[^"]*">Photo: ATS Mini project, MIT licence</g).length,2);
 // The radio is my own photo and must not carry their credit.
 assert.doesNotMatch(html.match(/<figure class="dial-pair">[\s\S]*?<\/figure>/)[0],/ATS Mini/);
 // Every tag is one of five, and every drawn-on photo says so.
 for(const [,label] of html.matchAll(/class="dial-tag [^"]*">([^<]*)</g))assert(['Photo','Photo with my screen drawn in','Photo with my idea drawn in','Mockup','Diagram'].includes(label),label);
 for(const label of ['Photo with my screen drawn in','Photo with my idea drawn in'])assert(html.includes(`>${label}<`),label);
 assert.doesNotMatch(html+JSON.stringify(p),/hunter|\bQR\b|web app|hosted|\bprice|battery life/i);
 assert.match(html,/<h2 id="dial-h-scanner">The scanner<\/h2>/);assert.equal(html.match(/<ol class="dial-screens">([\s\S]*?)<\/ol>/)[1].match(/<figure>/g).length,4);
 // Scanner screens are introduced by one tag for the whole list.
 const single=html.replace(/<ol class="dial-screens"[^>]*>[\s\S]*?<\/ol>/g,'');
 for(const figure of single.match(/<figure\b[\s\S]*?<\/figure>/g))assert.match(figure,/<figcaption><span class="dial-tag dial-tag--(real|mock)">/);
 assert.doesNotMatch(html,priv);assert.doesNotMatch(JSON.stringify(p),priv);
 const renamed=main({...p,title:'Renamed piece'});
 assert(renamed.match(/<h1\b[^>]*>([^<]*)<\/h1>/)[1]==='Renamed piece');assert(!renamed.includes(p.title));
});
