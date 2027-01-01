import {renderJarvisHarness} from '../jarvis-harness.mjs';

// One invented voice note, split into the question and the fact inside it. Solid lines are version 1,
// dashed lines are version 2: the same convention as the two diagrams.
const note=(lines,label)=>`<pre class="jarvis-note" role="group" aria-label="${label}"><code>${lines.join('\n')}</code></pre>`;
const thought=`<section class="jarvis-thought" aria-labelledby="jarvis-thought-title">
<div class="jarvis-thought-head"><h2 id="jarvis-thought-title">Where does a thought go?</h2><p>Follow one voice note. The note, the replies and the page are an invented example.</p></div>
<blockquote class="jarvis-said"><p><span class="jarvis-ask">When did I last repot the sage?</span> <span class="jarvis-tell">It wants less water than basil.</span></p></blockquote>
<p class="jarvis-kept">I send it on Telegram. Jarvis keeps the message first, then transcribes it with Whisper. There’s a question in it, and something worth writing down.</p>
<div class="jarvis-paths">
<div class="jarvis-path jarvis-path--one"><p class="jarvis-version">Version 1, running since August 2026</p><h3>The question gets an answer</h3><p>Jarvis looks it up in my notes, which it can read but can’t change.</p>
<div class="jarvis-reply"><p>You repotted the sage on 12 September, into the clay pot.</p></div>
<p class="jarvis-stop">Version 1 stops here. The rest of the message is kept, but it doesn’t suggest a place for it.</p>
${note(['# Inbox','','Voice note, transcribed','','> When did I last repot the sage?','> It wants less water than basil.'],'The kept message, an invented example')}</div>
<div class="jarvis-path jarvis-path--two" data-demo="jarvis"><p class="jarvis-version">Version 2, built but not yet switched on</p><h3>The fact gets a suggested place</h3><p>Jarvis names a page and waits for my reply.</p>
<div class="jarvis-reply"><p>This looks like it belongs in Garden. File it there?</p></div>
<div class="jarvis-answer needs-script"><div class="case-choices" role="group" aria-label="Reply to the example"><button type="button" class="control" data-reply="yes" aria-pressed="false">Reply yes</button><button type="button" class="control" data-reply="no" aria-pressed="false">Reply no</button></div></div>
<p class="jarvis-result" role="status" data-result>After a yes, the page has one more line.</p>
${note(['# Garden','','- 12 September: repotted the sage, clay pot','- Basil: water every morning','<span class="jarvis-added" data-added>- Sage: less water than basil</span>'],'The Garden page, an invented example')}</div>
</div></section>`;

// The gallery entry has the long description; the collection cover with the same file does not.
export const render=(p,kit)=>kit.masthead()+kit.intro()+thought+
 `<div class="jarvis-loop">${kit.hero(undefined,{sizes:'(max-width: 760px) 92vw, 88vw'})}</div>`+
 renderJarvisHarness({diagram:kit.figure(p.gallery.find(m=>m.src.includes('jarvis-owned')),{sizes:'(max-width: 760px) 92vw, 44vw'})})+kit.rest('Notes from the process');
