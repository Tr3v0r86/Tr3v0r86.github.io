// The shared frame: document head, header and footer, plus the two small pages (About and 404).
import {createHash} from 'node:crypto';
import {existsSync,readFileSync} from 'node:fs';
import {home,work} from './exhibition.mjs';
import {renderProject} from './cases.mjs';
import {escape,image,links,arrow} from './case-kit.mjs';
import {pageAssets} from './pages.mjs';
import {searchMetadata} from './seo.mjs';
import about from '../content/about.json' with {type:'json'};
export {escape,image};
const e=escape;
const email='mailto:trevor.cardozo@gmail.com';
const profiles=[{label:'GitHub',href:'https://github.com/Tr3v0r86'},{label:'LinkedIn',href:'https://www.linkedin.com/in/tcardozo/'},{label:'Substack',href:'https://trevorcardozo.substack.com/'}];

const header=path=>{
 const item=(href,label)=>`<a href="${href}"${path===href?' aria-current="page"':path.startsWith(href)?' aria-current="true"':''}>${label}</a>`;
 return `<a class="skip" href="#main">Skip to content</a><header class="site-header"><a class="signature" href="/" aria-label="Trevor Cardozo home">Trevor Cardozo <span class="signature-mark" aria-hidden="true">[tc]</span></a><nav aria-label="Main">${item('/work/','Work')}${item('/about/','About')}<a href="${email}">Say hello ${arrow}</a></nav></header>`;
};
const footer=`<footer class="site-footer"><p>© ${new Date().getUTCFullYear()} Trevor Cardozo, Bangkok</p><nav aria-label="Elsewhere">${links(profiles)}<a href="${email}">Email ${arrow}</a><a href="#top">Back up <span aria-hidden="true">↑</span></a></nav></footer>`;

// The tag changes with the file, so a returning visitor never gets a new page with an old stylesheet.
const asset=f=>{const file=['./','./pages/'].map(d=>new URL(d+f,import.meta.url)).find(existsSync);return `/assets/${e(f)}?v=${createHash('sha256').update(readFileSync(file)).digest('hex').slice(0,10)}`;};
function document({title,description,path,cover,body,kind='home',styles=[],scripts=[]}){
 const seo=searchMetadata({title,description,path,cover});title=seo.title;description=seo.description;
 const sheets=['styles.css',...(kind.startsWith('case')?['cases.css']:['exhibition.css']),...styles];
 return `<!doctype html><html lang="en" id="top"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#f5f3ee"><title>${e(title)}</title><meta name="description" content="${e(description)}"><meta name="robots" content="${seo.robots}"><meta name="author" content="Trevor Cardozo">${seo.jsonLd?`<script type="application/ld+json">${seo.jsonLd}</script>`:''}<link rel="canonical" href="https://trevorcardozo.com${path}"><meta property="og:type" content="website"><meta property="og:title" content="${e(title)}"><meta property="og:description" content="${e(description)}"><meta property="og:url" content="https://trevorcardozo.com${path}">${cover?`<meta property="og:image" content="https://trevorcardozo.com${e(cover.src)}"><meta property="og:image:alt" content="${e(cover.alt)}">`:''}<meta name="twitter:card" content="summary_large_image"><link rel="icon" href="/favicon.png" type="image/png" sizes="32x32"><link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="preload" href="/fonts/trevor-hand-bold.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/fonts/hanken-grotesk.woff2" as="font" type="font/woff2" crossorigin>${sheets.map(f=>`<link rel="stylesheet" href="${asset(f)}">`).join('')}${['collection.js',...scripts].map(f=>`<script src="${asset(f)}" defer></script>`).join('')}</head><body class="${e(kind)}">${header(path)}${body}${footer}</body></html>`;
}

export function renderHome(projects){return document({title:'Trevor Cardozo',description:'Hardware, software, games and places to learn.',path:'/',cover:projects[0].collectionCover||projects[0].cover,body:home(projects,image,about)});}
export function renderWork(projects){return document({title:'Work | Trevor Cardozo',description:'Every project in the collection.',path:'/work/',cover:projects[0].cover,kind:'work',body:work(projects,image)});}
export function renderCase(p,projects){
 const assets=pageAssets(p.slug);
 return document({title:`${p.title} | Trevor Cardozo`,description:p.summary,path:`/work/${p.slug}/`,cover:p.cover,kind:`case case--${p.slug}`,...assets,body:renderProject(p,projects)});
}
export const render404=()=>document({title:'Piece not found | Trevor Cardozo',description:'Return to the collection.',path:'/404.html',kind:'not-found-page',body:`<main id="main" class="not-found"><p class="not-found-code">404</p><h1>This piece isn’t here.</h1><p>It may have moved, or I never made it. These do exist:</p><ul class="not-found-routes"><li><a href="/work/turnkeep/">A case for the gaming table</a></li><li><a href="/work/moss/">A creature that grows while you focus</a></li><li><a href="/work/reggio-projects/">15 years of making things with children</a></li></ul><p class="not-found-foot"><a href="/work/">All the work ${arrow}</a> <a href="/">Home</a></p></main>`});

// About. Three short notes with pictures already cleared for the project pages, then how to get in touch.
export function renderAbout(projects){
 const media=(slug,part)=>{const p=projects.find(x=>x.slug===slug);return [p.cover,...p.gallery].find(m=>m.src.includes(part));};
 const notes=[
  ['Education',media('reggio-projects','reggioprojects8'),'My days include projects with children and colleagues, looking after school spaces, helping families find what they need and making tools for school teams.','/work/reggio-projects/','Reggio projects'],
  ['Making',media('esp32-experiments','maker-workbench'),'This is my workbench: a 3D printer, a cutting mat and whichever boards I’m in the middle of.','/work/esp32-experiments/','Notes from the bench'],
  ['Everyday life',media('papercolor-cal','papercolor-cal-face'),'Some of what I make is for home and for friends. This calendar lives on our fridge.','/work/papercolor-cal/','The fridge calendar']
 ];
 const bench=projects.filter(p=>p.featured&&p.status==='In development');
 return document({title:'About | Trevor Cardozo',description:'About Trevor Cardozo.',path:'/about/',cover:about.portrait,kind:'about',body:`<main id="main" class="about-main"><section class="about-layout" aria-labelledby="about-title"><div class="about-story"><h1 id="about-title">A little about me.</h1><p class="about-lead">I’m Trevor. I live in Bangkok and work in education and school operations.</p><p>For 15 years I’ve been involved in Reggio-inspired projects, interested in what happens when children have the time, materials and expertise to make things of their own. Somewhere along the way, I started making more things myself.</p><p>Some of them solve problems at school. Some live on my desk or on the fridge. Others exist because my friends and I wanted to play a game or plan a trip. This site brings them together, including the ones I’m still figuring out.</p></div><figure class="about-portrait">${image(about.portrait,{eager:true,sizes:'(max-width: 760px) 92vw, 38vw'})}<figcaption>${e(about.portrait.caption)}</figcaption></figure></section><section class="about-notes" aria-labelledby="about-notes-title"><h2 id="about-notes-title">A few things that shape how I work</h2><div class="about-notes-grid">${notes.map(([title,m,text,href,label])=>`<article><div class="about-note-media">${image(m,{sizes:'(max-width: 760px) 92vw, 30vw'})}</div><h3>${title}</h3><p>${text}</p><a href="${href}">${label} ${arrow}</a></article>`).join('')}</div></section><section class="about-now" aria-labelledby="about-now-title"><h2 id="about-now-title">Still in development</h2><ul>${bench.map(p=>`<li><a href="/work/${e(p.slug)}/">${e(p.title)}</a><span>${e(p.descriptor)}</span></li>`).join('')}</ul></section><section class="about-contact" aria-labelledby="about-contact-title"><h2 id="about-contact-title">Get in touch.</h2><p><a href="${email}">Email ${arrow}</a>${links(profiles)}</p></section></main>`});
}
