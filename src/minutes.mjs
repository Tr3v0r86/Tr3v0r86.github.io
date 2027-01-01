// Public description only. No hostnames, accounts, file paths or workplace detail.
// Step screenshots use demo data only. Never mention voice learning.
const v = (name, widths) => widths.map(([w, h]) => ({src: `/media/${name}-${w}-${h}.webp`, width: w, type: 'image/webp'}));
export const stepMedia = {
 screen: {src:'/media/minutes-screen-recording-600-b571215f4e.webp',width:600,height:600,variants:v('minutes-screen-recording',[[480,'3e2937c8f1'],[600,'b571215f4e']]),pixel:true,
  alt:'E-paper screen with a red RECORDING band and STARTED 14:05 below it'},
 menu: {src:'/media/minutes-menu-transcribing-600-13a1ba102c.webp',width:600,height:380,variants:v('minutes-menu-transcribing',[[480,'4aa02d770f'],[600,'13a1ba102c']]),
  alt:'Mac menu-bar popover reading Transcribing a recording, about 11 min left, then Recorder 81 percent, about 6 h of recording left, 10 h when full'},
 review: {src:'/media/minutes-review-window-1100-10929f4a20.webp',width:1100,height:810,variants:v('minutes-review-window',[[480,'94ab37dde7'],[960,'aad26bbc15'],[1100,'10929f4a20']]),
  alt:'Review window for a meeting called Weekly Ops with guests Alice, Bob and Carol. Two yellow cards ask: Is this Carol, with Yes and No, and Who is this, with Alice, Bob and Carol buttons and a box to type a name'}
};
const locked = 'kP0vR7xJq2mT9bYc+Ew4LzN8sAhU/3dGfQ1oVi6XtB5rKyMZ';
const copy = {
 rec:['Press REC','I press REC once the room has agreed. The e-paper screen turns to a red RECORDING band and stays still until I stop; it’s the only sign that it’s recording. The recorder writes 16 kHz mono to its card, up to three hours.'],
 lock:['Locked on device','Each minute is encrypted with age, an open standard, as it’s written, using a public key only. The recorder holds nothing that can decrypt it, so it can lock a recording but never unlock it.'],
 cable:['Copy, then transcribe','One USB cable to one paired laptop. It copies and checks each recording before the recorder deletes anything.'],
 laptop:'The laptop unlocks the recording with its Secure Enclave key, then transcribes it locally with Whisper. The menu bar shows progress, recorder battery and a learned estimate of recording time left.',
 review:['Review and approve','Speakers arrive pre-named from the invite guests and the introductions. Where it’s unsure, it asks “Is this Carol?” or “Who is this?” with short clips, and I tap an answer. Nothing is filed until I approve.']
};
const spec = [
 ['Board','Waveshare ESP32-S3 with 8 MB flash and 8 MB PSRAM, audio codec, onboard microphone, real-time clock and TF card slot'],
 ['Screen','1.54 in e-paper, 200 × 200 pixels, four colours'],
 ['Recording','16 kHz mono to the TF card, saved a minute at a time, three-hour cap. One REC button, one power button'],
 ['Battery','Single-cell LiPo, charged over USB-C. Designed to sleep between meetings and wake on a button press. Runtime not yet measured, so no figure is claimed'],
 ['Privacy','Encrypted with age. Transcribed by an open-source speech model on the laptop itself. Audio is never uploaded to any service'],
 ['Transfer','Over the USB cable only. The firmware contains no Wi-Fi code, which can be checked in the binary'],
 ['Laptop app','A menu-bar app and background helper for the Mac. After approval it files a private transcript and a private cloud copy. The recording-time estimate learns from the recorder’s battery readings after a few recordings']
];
// One invented sentence, shown in each place the recording goes. Recorder and cable show the same
// locked text because it is the same file. The laptop is the only place with the private key.
export function renderMinutes({image, escape: e}){
 const shot = (key, caption) => `<figure class="minutes-shot minutes-shot--${key}"><div class="minutes-shot-frame">${image(stepMedia[key],{sizes:key==='review'?'(max-width: 760px) 92vw, 640px':'380px'})}</div><figcaption>${e(caption)}</figcaption></figure>`;
 const where = rows => `<dl class="minutes-where">${rows.map(([t,x,hook])=>`<div><dt>${e(t)}</dt><dd${hook?` ${hook}`:''}>${e(x)}</dd></div>`).join('')}</dl>`;
 const words = (text='“Let’s move the launch to Friday.”') => `<p class="minutes-words">${text}</p>`;
 const cipher = `<p class="minutes-cipher"><span class="minutes-hidden">Locked: nothing here can be read.</span><span aria-hidden="true">${locked}</span></p>`;
 const text = ([title,body]) => `<div class="minutes-step-copy"><h3>${e(title)}</h3><p>${e(body)}</p></div>`;
 return `<section class="minutes" aria-labelledby="minutes-how"><div class="minutes-intro"><h2 id="minutes-how">Follow one sentence out of the room.</h2><p>Red is recording, black is locked, white is open. The sentence is invented, and the locked text stands in for encrypted audio.</p></div><ol class="minutes-steps">
<li><div class="minutes-band minutes-band--rec">${where([['Where it is','In the room'],['Who can read it','Anyone who was there'],['Key here','None needed']])}${words()}<div class="minutes-detail">${text(copy.rec)}${shot('screen','The recording screen · rendered from the firmware')}</div></div></li>
<li><div class="minutes-band minutes-band--locked" data-demo="recorder">${where([['Where it is','On the recorder'],['Who can read it','No one'],['Key here','Public key only, which locks']])}${cipher}<div class="minutes-detail">${text(copy.lock)}<div class="minutes-try needs-script"><button type="button" class="control" data-try>Try to open it on the recorder</button><p role="status" data-result></p></div></div></div></li>
<li><div class="minutes-band minutes-band--locked minutes-band--cable">${where([['Where it is','On the USB cable'],['Who can read it','No one'],['Key here','None']])}${cipher}<div class="minutes-detail">${text(copy.cable)}</div></div>
<div class="minutes-band minutes-band--open" data-demo="laptop">${where([['Where it is','On the paired laptop'],['Who can read it','Only this laptop can open it'],['Key here','Private key, in the Secure Enclave']])}<div class="minutes-swap">${words()}${cipher}</div><div class="minutes-detail"><div class="minutes-step-copy"><p>${e(copy.laptop)}</p><div class="minutes-try needs-script"><button type="button" class="control" data-open>Open it on the laptop</button><p class="minutes-hidden" role="status" data-result></p></div></div>${shot('menu','Transcribing, with recording time left · screenshot, demo data')}</div></div></li>
<li><div class="minutes-band minutes-band--open minutes-band--transcript" data-demo="approve">${where([['Where it is','In a transcript, still on the laptop','data-place'],['Who can read it','Me, to check it'],['Filed','Only after I approve','data-filed']])}${words('<span class="minutes-speaker">Alice</span> Let’s move the launch to Friday.')}<div class="minutes-detail">${text(copy.review).replace(/<\/div>$/,'<div class="minutes-try needs-script"><button type="button" class="control" data-approve>Approve the transcript</button><p role="status" data-result></p></div></div>')}${shot('review','Two questions to answer · screenshot, demo data')}</div></div></li>
</ol><div class="minutes-sheet"><h2 id="minutes-spec">Spec sheet</h2><dl>${spec.map(([t,x])=>`<div><dt>${t}</dt><dd>${x}</dd></div>`).join('')}</dl><p class="minutes-status"><strong>Status: version 0.2 in use, November 2026.</strong> Encryption on the device, transfer over the cable and transcription on the laptop are tested end to end on the bench. I’m preparing it as an open-source project that anyone can fork and reuse, with a walkthrough of the hardware and the software. The repository is not public yet.</p></div></section>`;
}
