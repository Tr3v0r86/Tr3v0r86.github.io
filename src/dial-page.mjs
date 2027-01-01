import {arriveScreen,huntScreen,catchScreen,cardScreen,dialStrip,cutaway,system,logbookPhone} from './dial-art.mjs';
import {renderDialDemo} from './dial-demo.mjs';

const tag=(label,kind='mock')=>`<span class="dial-tag dial-tag--${kind}">${label}</span>`;
const figure=(art,label,caption,cls)=>`<figure${cls?` class="${cls}"`:''}>${art}<figcaption>${tag(label)} ${caption}</figcaption></figure>`;
const solid=text=>`<span class="dial-nowrap">${text}</span>`,wifi=solid('Wi-Fi');
const items=list=>list.map(text=>`<li>${text}</li>`).join('');
const linked=(m,e)=>`<a class="dial-credit" href="${e(m.credit.url)}">${e(m.credit.text)}</a>`;

const screens=[[arriveScreen,'Arrive','It sweeps the band and opens a new city.'],[huntScreen,'Hunt','The ring fills as a station gets stronger.'],[catchScreen,'Catch','Press the knob and stay for sixty seconds.'],[cardScreen,'Keep','The card is saved on the scanner. No phone needed.']];
const adds=['A station list for each city, loaded before the trip','The sweep that opens a new city','Sixty seconds, counted on the ring of lights','Cards saved on the memory card','A plug-in handover to the Philips, or a direct Bluetooth link'];
const limits=['It has no GPS, so you would choose the neighbourhood yourself.','It has no headphone jack.','A catch proves you heard the station. It does not bring the station’s sound home.'];
const parts=[`Small computer with ${wifi} and USB (ESP32-S3)`,'Audio board','Magnet and angle sensor on the tuning shaft','Switch: original tuner or collection','Into the radio’s own volume control','Power','USB-C lead for the scanner, out through the back'];
const facts=['The radio exists. The photo shows it.','The receiver is a real product. I plan to buy one.','Nothing is built.','On 1 January 2027 I checked Radio Browser, a free community database. It lists 167 working stations for Japan. Only 3 have a location within 40 km of central Tokyo.','So each city needs its own hand-made list, 30 to 40 stations to start.','The first field test is planned for Tokyo.'];
const questions=['Would you carry a small scanner for this, or would you want it on your phone?','Is sixty seconds the right effort for a catch?','Should big network stations count at all?','What should a station card keep?','What would make you switch it on in a new city?'];

// The shared frame adds <main>, the top line and related work.
export function renderDialBody(project,{escape:e,image}){
 const [dial,front,inside]=project.gallery;
 return `<div class="dial-main">
 <section class="dial-section dial-idea" aria-labelledby="dial-h-idea">
  <div class="dial-lead"><p class="dial-chip">Concept. Nothing is built yet.</p><h1 id="dial-h-idea">${e(project.title)}</h1><p class="dial-thesis">Collect local radio stations by going where they broadcast. Play them at home from the dial of an old radio.</p></div>
  <figure class="dial-hero case-hero">${image(project.cover,{eager:true})}<figcaption>${tag('Photo','real')} ${e(project.cover.caption)}</figcaption></figure>
  <div class="dial-about case-story"><ul><li><strong>Out there</strong>, a pocket scanner would catch the stations it can really hear.</li><li><strong>At home</strong>, you would plug it into the old Philips, which would play what you caught.</li><li><strong>On your phone</strong>, a logbook would show where and when.</li></ul><p class="dial-summary">${e(project.summary)}</p><dl class="dial-meta case-meta"><div><dt>Status</dt><dd>${e(project.status)}</dd></div><div><dt>When</dt><dd>${e(project.dateLabel)}</dd></div><div><dt>My part</dt><dd>${e(project.role)}</dd></div></dl></div>
  <figure class="dial-product">${image(front)}<figcaption>${tag('Photo','real')} The receiver it would start from: a LilyGO ${solid('T-Embed')} SI4732 running ${solid('open-source')} radio software. This one is not mine, and its owner added the power switch. I have not bought one yet. ${linked(front,e)}</figcaption></figure>
  <p class="dial-key">On this page, Photo means real. When I have drawn on a photo, the tag says so. Mockup and Diagram mean drawn. The idea came from a friend.</p>
 </section>
 <section class="dial-section dial-catch" aria-labelledby="dial-h-catch">
  <h2 id="dial-h-catch">Catching a station</h2>
  <p class="dial-intro">Small stations reach a small area. To catch one, you go to its neighbourhood, find it with the knob and stay with it for a minute. Try it here.</p>
  <figure class="dial-try">${renderDialDemo({escape:e})}<figcaption>${tag('Mockup')} A playable sketch. It makes no sound and finds no real signal. FM Setagaya is a real Tokyo station on 83.4; the other stations and every distance are made up. The knob face is from a photo. <span class="dial-credit">Photo: ATS Mini project.</span></figcaption></figure>
  <div class="dial-subhead"><h3>What the scanner would show</h3>${tag('Photo with my screen drawn in')}<span class="dial-credit">Photo: ATS Mini project.</span></div>
  <ol class="dial-screens">${items(screens.map(([art,name,text],n)=>`<figure>${art(front.src)}<figcaption><strong>${n+1}. ${name}.</strong> ${text}</figcaption></figure>`))}</ol>
  <p class="dial-note">Stations come in five kinds: community, college, independent commercial, network and state. The smaller the reach, the rarer the card.</p>
 </section>
 <section class="dial-section dial-plan" aria-labelledby="dial-h-scanner">
  <h2 id="dial-h-scanner">The scanner</h2>
  <div class="dial-split">
   <div class="dial-copy"><p>I plan to start from a receiver you can already buy, the LilyGO ${solid('T-Embed')} SI4732. It fits in a hand and has a tuner that covers Japan’s band, a screen, a push knob with lights round it, a speaker and a memory card slot.</p><p>Open-source radio software already runs on it and measures signal strength across the band. I would add the catching: the station list, the sixty seconds and the cards.</p><p>It would catch only what it can hear. That is the point. A phone can be told it is somewhere it is not.</p><p class="dial-idea-box"><strong>An idea to test:</strong> it has microphones, so it might record a few seconds of each catch. That could give a voice at home to stations with no internet stream.</p><figure class="dial-open">${image(inside)}<figcaption>${tag('Photo','real')} Inside one. The black board on the right carries the radio tuner. The short black wire goes to the aerial. ${linked(inside,e)}</figcaption></figure></div>
   <div class="dial-lists"><h3>What I would add</h3><ul>${items(adds)}</ul><h3>What it cannot do</h3><ul>${items(limits)}</ul><p class="dial-note">I do not have it in my hands yet. These details come from published specs.</p></div>
  </div>
 </section>
 <section class="dial-section dial-home" aria-labelledby="dial-h-home">
  <h2 id="dial-h-home">Back home, on the old dial</h2>
  <div class="dial-columns"><p>It would stay a working FM and medium wave radio. A small added switch would choose the original tuner or the collection. In radio mode the added parts would have no power, so they should add no noise.</p><p>To hand over its catches, the scanner would plug straight into the Philips with a short ${solid('USB-C')} lead. The cards would copy across and the scanner would charge. If it is just nearby, it could send them directly over Bluetooth instead. A small computer inside the radio would then fetch each station’s internet stream over home ${wifi} and play it through the radio’s own amplifier and speaker. A magnet and a sensor would read where the tuning wheel is. The tuner itself stays as it is.</p><p>The dial would hold one city at a time, with made-up static between stations. To change city, you would hold the dial at the low end for two seconds. A short voice would name the city.</p></div>
  ${figure(dialStrip(dial.src),'Photo with my idea drawn in','My radio’s own dial, holding Tokyo. Japan’s band runs from 76 to 95, so the stations do not match the printed numbers. Position shows order, not frequency.','dial-pair')}
  <div class="dial-inside">
   <figure class="dial-cutaway">${cutaway}<figcaption>${tag('Diagram')} Where the added parts would go.</figcaption><div><ol>${items(parts)}</ol><p class="dial-warning">I have not opened the radio yet. This is a plan, not a finding.</p></div></figure>
   ${figure(logbookPhone,'Mockup','The logbook, opened in a phone’s browser at home.','dial-logbook')}
  </div>
 </section>
 <section class="dial-section dial-input" aria-labelledby="dial-h-input">
  <h2 id="dial-h-input">Where it stands, and what I want to ask</h2>
  <div class="dial-split">${figure(system,'Diagram','How the parts would talk.','dial-system')}
  <div class="dial-copy"><h3>True today</h3><ul>${items(facts)}</ul><h3>Tell me what you think</h3><ol class="dial-questions">${items(questions)}</ol><p class="dial-reply"><a href="mailto:trevor.cardozo@gmail.com">Send me an email</a></p></div></div>
 </section>
 </div>`;
}
