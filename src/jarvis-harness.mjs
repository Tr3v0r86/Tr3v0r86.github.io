// Public description only. Hostnames, accounts, file paths and private infrastructure stay out of this artifact.
const parts = [
 ['What it does','Besides text and voice notes, it reads photos. It suggests the page where a message belongs, and each conversation becomes a page I can pick up again.'],
 ['What stays with me','My notes, each conversation page and a log with a line for every turn are plain Markdown files. The model reads them for a turn and never holds the only copy.'],
 ['Why it’s model-agnostic','Jarvis talks to the model through one narrow seam, and today OpenAI’s Codex CLI sits behind it. If I switch models, the tools, the notes and the conversation pages stay where they are.']
];
export function renderJarvisHarness({diagram=''}={}){return `<section class="jarvis-harness" aria-labelledby="jarvis-harness-title"><div class="jarvis-harness-intro"><h2 id="jarvis-harness-title">What changes in version 2</h2><p>Version 2 is built and not yet switched on. This is how it is designed to work.</p></div>${diagram}<ul class="jarvis-harness-parts">${parts.map(([title,text])=>`<li><h3>${title}</h3><p>${text}</p></li>`).join('')}</ul></section>`;}
