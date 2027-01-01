// Public description only. No hostnames, accounts, file paths or workplace detail.
// Captures use an invented set of notes. Their alt text and captions live in the catalogue.
const questionsIntro = 'I have more notes and projects than I can hold in my head. These are the four questions I open Atlas to answer.';
const questions = [
 ['What have I forgotten?',"The first screen, called Today, opens with the note where I last stopped. Below it are open promises by date, mine and other people's, with the late ones in red. A second list picks out the lines where a note says it's waiting on me.",'atlas-today-due','(max-width: 899px) 84vw, 50vw'],
 ['Where is everything?',"Each box on the Map is a folder or a file. A bigger box holds more files. Dark green changed this week, orange some time in the last year, and grey longer ago than that. A neglected corner shows up even when I'd forgotten it was there.",'atlas-map-detail','(max-width: 899px) 84vw, 50vw'],
 ['Where did I stop?','Opening a project shows the last things done, any work not yet saved to its history, and the next step as it was last written down.','atlas-project-detail','(max-width: 499px) 84vw, 420px'],
 ['Can I take this page into a chat?',"I collect pages in a tray as I read. One button hands that list to a new Claude chat in Orca, the app where I run my AI agents. I see the exact message first, and nothing goes until I press Start chat. A note typed in the tray isn't sent with the list. I copy that across myself.",'atlas-tray','(max-width: 419px) 84vw, 340px']
];
const closing = "Atlas also has a page of the standing instructions my AI agents are given, so I can check what they've been told.";
const routeIntro = 'Opening a page on my phone takes six stops. The first part of each is for anyone. The line marked "Under the hood" is for people who build these things.';
const stops = [
 ['On the phone','I tap a page.',"My phone asks for that page, and for a list of file names so I can find my way around. It doesn't keep a copy of the notes.",'Atlas is a web app written in TypeScript and Preact. It reads pages and folder lists from a small JSON API.','atlas-today-phone'],
 ['On the way home','The request takes a private road.','It travels to the computer at my house over a network that only my own devices have joined. Atlas has no address on the public internet.','Tailscale carries the request, encrypted with WireGuard, and passes it to Atlas through a Unix socket. Atlas itself opens no network port.'],
 ['At the door','Atlas checks the name.',"There's one name on the list, and it's mine. The check happens again for every request, like a doorman who never gets used to your face.",'Tailscale supplies the signed-in identity. One check runs before every route, including the ones for icons and fonts. A refusal doesn\'t say why.'],
 ['At the shelves','One keyholder fetches the file.','Only one small part of Atlas is allowed to open a file. It looks at the name and the place first. Locked folders and password files stay shut.','Every file read goes through a single function. It rejects symlinks, paths that climb out of the notes folder, locked folders and credential file names, then confirms that the file it opened is the one it checked.'],
 ['At the card drawers','The index adds what it knows.','The words come fresh from the file. Who links to the page and when it last changed come from an index, much like the card drawers in an old library. Atlas rebuilds the index each time it starts.','The index lives in memory: SQLite full-text search, a link table and dates from Git history. Atlas writes no index file. One scan of 11,918 files took about 10 seconds.'],
 ['Back on the phone','The page appears.','Anything Atlas recognises as a key or access token has already been covered up. My phone turns the plain text into the page I read.',"Known token formats are masked before text is indexed and again before it's sent. markdown-it renders the page in the browser with raw HTML switched off, so code inside a note is shown as text.",'atlas-reader-phone']
];
const limitsIntro = "Atlas can see almost everything I've written down, so I cared more about its limits than its features.";
const limits = [
 ["It can't change a file.","There's no edit button, and the computer wouldn't let Atlas save one anyway.",'the service runs in a systemd sandbox where the disk is mounted read-only, and the code has no route that edits a note.'],
 ["It can't call out.","Atlas can answer my browser. It can't contact a website or send a note to an online service by itself. If I start a Claude chat from it, Claude reads the files I listed, and Claude is an online service.",'the sandbox gives the service a private network with no way out. Fonts and scripts come from Atlas itself.'],
 ["It won't open the locked folders or password files.","I can see that they exist. Their contents aren't shown and aren't in the search.",'the file gate refuses them by path and by name. The sandbox blocks the locked storage a second time.'],
 ["It can't give an agent new orders.",'It can start a chat, but only with a list of files and one message that never changes. The message asks the agent to read the files, say where the work stopped, suggest a next step and change nothing until I reply.','a separate small program does the sending. It accepts file paths and nothing else, and it checks each path again.']
];
const spec = [
 ['Views','Today, Map, Projects, Instructions, Links, Reader and Upkeep'],
 ['Runs on','A Raspberry Pi 5 with 4 GB of memory, shared with my other home services'],
 ['Opens on','My PC, Mac and phone, in a browser'],
 ['Built with','TypeScript, Bun, Preact, SQLite, D3 and markdown-it'],
 ['Index','Kept in memory. 11,918 files scanned in about 10 seconds on 31 December 2026'],
 ['Tests','519 passed on the version 0.4 build'],
 ['Build time','About six hours from the first commit to version 0.4 going live, on 31 December 2026'],
 ['Source','Private. There is no public repository']
];
const status = ['Status: version 0.4, in use since 31 December 2026.',"It has one user, me, and it's days old, so I can't say yet whether I forget less. Claude agents planned, wrote and reviewed the code. I set the rules, decided what to build next and tried it on my own devices. Starting a chat from Atlas has worked once for real."];
export function renderAtlas(p,{image, escape: e}){
 const fig = (name, sizes) => {
  const m = p.gallery.find(m => new RegExp(`^/media/${name}-\\d`).test(m.src));
  if(!m) throw Error(`${p.slug}: gallery is missing ${name}`);
  return `<figure class="atlas-shot atlas-shot--${name.slice('atlas-'.length)}"><div class="atlas-shot-frame">${image(m,{sizes})}</div><figcaption>${e(m.caption||m.alt)}</figcaption></figure>`;
 };
 const head = (id, title, intro) => `<div class="atlas-intro"><h2 id="${id}">${e(title)}</h2>${intro?`<p>${e(intro)}</p>`:''}</div>`;
 const hood = text => `<p class="atlas-hood"><em>Under the hood:</em> ${e(text[0].toUpperCase()+text.slice(1))}</p>`;
 return `<section class="atlas" aria-labelledby="atlas-uses"><div class="atlas-part atlas-questions">${head('atlas-uses','What I use it for.',questionsIntro)}${questions.map(([t,x,name,sizes])=>`<div class="atlas-question"><div class="atlas-question-copy"><h3>${e(t)}</h3><p>${e(x)}</p></div>${fig(name,sizes)}</div>`).join('')}<p class="atlas-closing">${e(closing)}</p></div><div class="atlas-part atlas-route">${head('atlas-route','One tap, there and back.',routeIntro)}<ol class="atlas-stops">${stops.map(([place,title,text,tech,name],i)=>`<li${name?' class="atlas-stop--shot"':''}><span class="atlas-disc" aria-hidden="true">${String(i+1).padStart(2,'0')}</span><div class="atlas-stop-copy"><p class="atlas-place">${e(place)}</p><h3>${e(title)}</h3><p>${e(text)}</p>${hood(tech)}</div>${name?fig(name,'(min-width: 900px) 280px, (max-width: 359px) 60vw, 236px'):''}</li>`).join('')}</ol></div><div class="atlas-part atlas-limits">${head('atlas-limits',"What it can't do.",limitsIntro)}<div class="atlas-limit-grid">${limits.map(([t,x,tech])=>`<div><h3>${e(t)}</h3><p>${e(x)}</p>${hood(tech)}</div>`).join('')}</div></div><div class="atlas-part atlas-sheet">${head('atlas-spec','Spec sheet.')}<dl>${spec.map(([t,x])=>`<div><dt>${e(t)}</dt><dd>${e(x)}</dd></div>`).join('')}</dl><p class="atlas-status"><strong>${e(status[0])}</strong> ${e(status[1])}</p></div></section>`;
}
