const origin='https://trevorcardozo.com';
const personId=origin+'/#person';
const websiteId=origin+'/#website';
const descriptions={
 '/work/':'Every project by Trevor Cardozo in one place: objects, software, education and experiments. Some finished, some still on the bench.',
 '/about/':'Trevor Cardozo lives in Bangkok, works in education and school operations, and makes hardware, software and things for games and friends.',
 '/work/bodybrain/':'Bodybrain by Trevor Cardozo connects training, nutrition, recovery and bloodwork. A personal data system for one person, shown with illustrative concept screens.',
 '/work/custom-media-databank/':'Custom Media Databank by Trevor Cardozo turns learning publications into a searchable editorial media library, with source context, quality checks and human review.',
 '/':'Trevor Cardozo works in education in Bangkok and makes things: hardware, software, games and places to learn.',
 '/work/reggio-projects/':'Children are makers. 15 years of Reggio-inspired projects in Bangkok, supported by Trevor Cardozo: time, trust and expertise to design, make and publish.',
 '/work/learning-and-making/':'An alternative middle school concept built around making, by Trevor Cardozo, with woodshop and fablab visualisations. A learning model in development.',
 '/work/turnkeep/':'Turnkeep by Trevor Cardozo: a small printed case for dice, a mini and a character screen, with a web app. See the version 2 CAD, screens and what works so far.',
 '/work/padlano/':'Padlano by Trevor Cardozo: a live padel app for Americano rotations, scoring and shared leagues, alongside sketches for a physical scoring companion.',
 '/work/elc-portal/':'Parent Portal by Trevor Cardozo: a family app for school activities, events and calendars, with a staff editor and database behind it. Version 2 is in testing.',
 '/work/trevos/':'TrevOS by Trevor Cardozo: shared software for a round dial puck and a flat desk display, with Pomodoist, Cal and an open design system.',
 '/work/pomodoist/':'Pomodoist by Trevor Cardozo puts Todoist tasks and a focus timer on a physical desk dial. Explore the TrevOS app, firmware captures and reusable source.',
 '/work/cal/':'Cal by Trevor Cardozo: a glanceable calendar app for the TrevOS desk puck. See the firmware interface and adapt the independent calendar module.',
 '/work/project-dashboard/':'A single-file project-management dashboard by Trevor Cardozo, with priorities, progress and weekly notes. Explore the public demo and adaptable source.',
 '/work/esp32-experiments/':'TrevOS and ESP32 experiments by Trevor Cardozo: shared software for timers, calendars and desk displays, from notebook sketches to hardware prototypes.',
 '/work/second-brain-builder/':'Second Brain Builder by Trevor Cardozo: guided questions that become a plain-text AI workspace plan, and the seven versions of the personal system behind it.',
 '/work/atlas/':'Atlas by Trevor Cardozo: a private, read-only web view of a personal second brain. See what it\'s for, follow one tap to a file and back, and what it can\'t do.',
 '/work/jarvis/':'Jarvis by Trevor Cardozo: a Telegram assistant on a home Raspberry Pi that answers from a plain-text second brain. Version 2, which files notes only on a yes, is built and not yet switched on.',
 '/work/trips/':'Trips by Trevor Cardozo: small custom apps for friends and loved ones, with shared day-trip guides, stories, checklists and offline access.'
};
export function searchMetadata({title,description,path,cover}){
 if(path==='/')title='Trevor Cardozo | Alternative educator and maker, Bangkok';
 if(path==='/work/reggio-projects/')title='Reggio-inspired Projects in Bangkok | Trevor Cardozo';
 if(path==='/work/learning-and-making/')title='Alternative Middle School Concept | Trevor Cardozo';
 description=descriptions[path]||description;
 if(path==='/404.html')return {title,description,robots:'noindex, follow',jsonLd:''};
 const page={'@type':path==='/'?'ProfilePage':'WebPage','@id':origin+path+'#page',url:origin+path,name:title,description,inLanguage:'en',isPartOf:{'@id':websiteId},author:{'@id':personId}};
 if(cover)page.primaryImageOfPage={'@type':'ImageObject',contentUrl:origin+cover.src,width:cover.width,height:cover.height,caption:cover.caption||cover.alt};
 const graph=[page];
 if(path==='/'){
  page.mainEntity={'@id':personId};
  graph.push({'@type':'Person','@id':personId,name:'Trevor Cardozo',url:origin+'/',jobTitle:'School operator',description:'Trained alternative educator and school operator in Bangkok who designs and makes hardware, software and places to learn.',homeLocation:{'@type':'Place',name:'Bangkok, Thailand'},sameAs:['https://www.linkedin.com/in/tcardozo/','https://trevorcardozo.substack.com/','https://github.com/Tr3v0r86']});
  graph.push({'@type':'WebSite','@id':websiteId,url:origin+'/',name:'Trevor Cardozo',publisher:{'@id':personId},inLanguage:'en'});
 }else{
  const breadcrumbId=origin+path+'#breadcrumb';page.breadcrumb={'@id':breadcrumbId};
  graph.push({'@type':'BreadcrumbList','@id':breadcrumbId,itemListElement:[{'@type':'ListItem',position:1,name:'Trevor Cardozo',item:origin+'/'},{'@type':'ListItem',position:2,name:title.split(/ — | \| /)[0],item:origin+path}]});
 }
 // Raw script contents need JSON escaping, not HTML-entity escaping.
 const jsonLd=JSON.stringify({'@context':'https://schema.org','@graph':graph}).replace(/</g,'\\u003c');
 return {title,description,robots:'index, follow, max-image-preview:large',jsonLd};
}
