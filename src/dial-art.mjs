// Drawings for the radio collecting concept. Every export is a finished inline <svg> string.
const paper='#F3F1EC',card='#E6E3DB',ink='#17181C',muted='#55575E',silver='#D3D0C7',sea='#1C6B66',red='#E2552E',lime='#D4E157',shell='#7FC97A',rim='#3F7A45';

const svg=(id,w,h,title,desc,body)=>`<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-labelledby="dial-${id}-title dial-${id}-desc" font-family="Hanken, system-ui, sans-serif" fill="${ink}"><title id="dial-${id}-title">${title}</title><desc id="dial-${id}-desc">${desc}</desc>${body}</svg>`;
const rect=(x,y,w,h,r,fill,more='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"${more}/>`;
const line=(x1,y1,x2,y2,stroke=ink,width=2,more='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${width}"${more}/>`;
const circle=(x,y,r,fill,more='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"${more}/>`;
const path=(d,fill='none',more='')=>`<path d="${d}" fill="${fill}"${more}/>`;
const text=(x,y,size,value,more='')=>`<text x="${x}" y="${y}" font-size="${size}"${more}>${value}</text>`;
const mid=' text-anchor="middle"',bold=' font-weight="700"',heavy=' font-weight="800"';
const edge=(width=1,stroke=ink)=>` stroke="${stroke}" stroke-width="${width}"`;
const end=' text-anchor="end"',light=` fill="${paper}"`,dim=` fill="${silver}"`;
const phone=(screen,body)=>rect(4,4,272,552,38,ink)+rect(13,13,254,534,30,screen)+rect(112,23,56,9,4.5,ink)+body;
const ridges=(x,y,w,h,step=6)=>rect(x,y,w,h,5,silver,edge(1.5))+Array.from({length:Math.floor((w-8)/step)+1},(_,i)=>line(x+4+i*step,y+3,x+4+i*step,y+h-3,muted,1.5)).join('');

// The scanner screens are drawn over one photograph of the real receiver (1024 by 599; ATS Mini project, MIT).
// The glass is a slight trapezoid. Its four corners, measured off the photo, are filled exactly.
const glass='M189 246L647 245Q656 245 655.5 254L645 472Q644.5 481 635.5 481L214 486Q205 486 204 477L181 255Q180 246 189 246Z';
// Content is laid out 300 by 156 and fitted to the middle of the glass. Keep it 10 units clear of the sides.
const fit='matrix(1.527 0 .0417 1.526 189 245.5)';
const glow=(id,lit)=>Array.from({length:7},(_,i)=>{const a=(i*45-135)*Math.PI/180,x=(835.5+141*Math.sin(a)).toFixed(1),y=(366.5-141*Math.cos(a)).toFixed(1);return i<lit?circle(x,y,31,`url(#dial-${id}-glow)`)+circle(x,y,10,lime)+circle(x,y,4.5,'#FBFFE0'):circle(x,y,5,'#fff',' opacity=".16"');}).join('');
const real=(id,title,desc,photo,screen,lit)=>svg(id,880,430,title,desc,
 `<defs><clipPath id="dial-${id}-glass"><path d="${glass}"/></clipPath><radialGradient id="dial-${id}-glow"><stop offset=".25" stop-color="${lime}" stop-opacity=".85"/><stop offset="1" stop-color="${lime}" stop-opacity="0"/></radialGradient><linearGradient id="dial-${id}-shine" x1="0" y1="0" x2=".55" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".13"/><stop offset=".42" stop-color="#fff" stop-opacity=".045"/><stop offset=".43" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>`
 +`<image href="${photo}" width="1024" height="599"/>`
 +`<g clip-path="url(#dial-${id}-glass)">${path(glass,'#07120d')}<g transform="${fit}">${screen}</g>${path(glass,`url(#dial-${id}-shine)`)}${path(glass,'none',edge(5,'#000')+' opacity=".45"')}</g>`
 +glow(id,lit)).replace('viewBox="0 0 880 430"','viewBox="104 128 880 430"');

const heights=[14,24,18,32,12,22,38,20,28,16,42,24,20,34,14,30,22,40,16,26,12,36,22,30,14,44,18,26,34,16,24,38,20,14];
const independent=new Set([1,3,4,6,8,10,11,13,15,17,19,21,23,25,26,28,30,31,33]);

export const arriveScreen=photo=>real('arrive','The scanner opens a new band','A photograph of the receiver with a drawn screen: New band, Tokyo, and a sweep of 34 stations in the air, independent ones highlighted.',photo,
 rect(12,6,132,31,5,lime)+text(78,30,23,'New band',mid+bold)
 +text(11,89,56,'Tokyo',heavy+light)
 +heights.map((h,i)=>rect((13+i*8.1).toFixed(1),(122-h*.62).toFixed(1),5,(h*.62).toFixed(1),1,independent.has(i)?lime:muted)).join('')
 +line(12,123,288,123,silver,1.5)
 +text(12,149,25,'34 in the air',bold+light),3);

const huntX=f=>14+(f-79)/3*272;
export const huntScreen=photo=>real('hunt','The scanner hunting at 79.8','A photograph of the receiver with a drawn screen: 79.8, a faint signal, and a graph that rises toward 80.5. Two of seven lights are lit.',photo,
 text(11,50,56,'79.8',heavy+light)+text(287,29,28,'Faint',end+bold+` fill="${lime}"`)+text(287,55,23,'MHz',end+dim)
 +[8,6,10,7,9,8,12,18,28,40,52,58,52,40,28,18,13,9,11,8,10,7,9,8].map((h,i)=>rect((15+i*11.4).toFixed(1),(122-h).toFixed(1),7,h,1,i>8&&i<15?lime:muted)).join('')
 +line(14,123,286,123,silver,1.5)
 +line(huntX(79.8),62,huntX(79.8),128,red,4)
 +[79,80,81,82].map((f,i)=>text(huntX(f),150,23,String(f),(i?i<3?mid:end:'')+dim)).join(''),2);

export const catchScreen=photo=>real('catch','Catching FM Setagaya','A photograph of the receiver with a drawn screen: FM Setagaya, 42 seconds of the minute counted, and a progress bar. Five of seven lights are lit.',photo,
 text(150,30,29,'FM Setagaya',mid+bold+light)
 +text(150,94,68,'0:42',mid+heavy+light)
 +rect(16,106,268,17,8,muted)+rect(16,106,188,17,8,lime)
 +text(16,149,23,'83.4 MHz',dim)+text(284,149,23,'of 1:00',end+dim),5);

export const cardScreen=photo=>real('card','The card is saved on the scanner','A photograph of the receiver with a drawn screen: a saved card, 83.4, FM Setagaya, Setagaya, Tokyo, rare, stamped Caught. All seven lights are lit.',photo,
 rect(8,4,284,150,6,paper)
 +text(18,51,52,'83.4',heavy)
 +`<g transform="rotate(-8 228 33)">${rect(172,13,110,40,5,'none',edge(3,sea))}${text(227,41,24,'Caught',mid+heavy+` fill="${sea}"`)}</g>`
 +text(18,85,28,'FM Setagaya',bold)
 +line(18,95,282,95,ink,1.5,' stroke-dasharray="5 5"')
 +text(18,121,23,'Setagaya, Tokyo')
 +text(18,147,23,'Rare',bold+` fill="${sea}"`),7);

const mark=(y,on)=>on?rect(28,y,118,21,4,lime)+text(87,y+15.5,13,'Plays at home',mid+bold):rect(28,y,118,21,4,'none',edge(1.2,muted)+' stroke-dasharray="4 3"')+text(87,y+15.5,13,'No stream yet',mid+` fill="${muted}"`);
const cards=[['FM Setagaya','83.4',true],['College station B','80.5',true],['Community station C','87.5',false],['Community station D','89.8',true],['Independent station E','92.0',false]];
export const logbookPhone=svg('logbook',280,560,'Example logbook in a phone browser','A phone mockup of a logbook page for Tokyo, 5 of 34 caught, with station cards marked Plays at home or No stream yet, and the word Example.',phone(paper,
 rect(30,46,220,28,14,card)+text(140,65,14,'Logbook',mid+bold)
 +text(22,116,32,'Tokyo',heavy)+text(258,116,16,'5 of 34',end+bold)
 +line(22,130,258,130,red,3)
 +cards.map(([name,f,on],i)=>{const y=142+i*72;return rect(18,y,244,66,6,card,edge())+text(28,y+24,15,name,bold)+text(252,y+55,21,f,end+heavy)+mark(y+35,on);}).join('')
 +`<g transform="rotate(-4 140 522)">${rect(90,509,100,26,4,'none',edge(2,sea))}${text(140,528,16,'Example',mid+heavy+` fill="${sea}"`)}</g>`));

const dashed=edge(1.5)+' stroke-dasharray="5 3"';
const part=(x,y,w,h)=>rect(x,y,w,h,6,paper,dashed);
const marker=(x,y,n)=>circle(x,y,15,ink)+text(x,y+8,22,String(n),mid+bold+` fill="${paper}"`);
const wire=d=>path(d,'none',edge(2.5,sea));
const head=(x,y,dir)=>path({right:`M${x} ${y}l-8-5v10z`,left:`M${x} ${y}l8-5v10z`,down:`M${x} ${y}l-5-8h10z`}[dir],sea);

export const cutaway=svg('cutaway',480,340,'Plan for the inside of the radio','A see-through front view of the radio. Dashed parts: 1 computer, 2 audio board, 3 sensor at the tuning wheel, 4 switch, 5 volume control, 6 power, 7 a USB-C lead that leaves through the back to the scanner. The computer feeds the audio board and the switch. The switch picks it or the original tuner, then feeds the volume control, amplifier and speaker.',
 '<defs><pattern id="dial-cutaway-grille" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="1.3" fill="#55575E" opacity=".4"/></pattern></defs>'
 +line(76,60,196,13,ink,11,' stroke-linecap="round"')+line(76,60,196,13,silver,7,' stroke-linecap="round"')+line(190,15.4,199,12,ink,13)+circle(75,61,7,silver,edge(1.5))
 +rect(40,66,376,265,8,paper,edge(2.5))+rect(42,68,372,52,6,silver)+line(40,121,416,121,ink,1.5)
 +rect(56,78,344,32,3,paper,edge(2))+Array.from({length:25},(_,i)=>line(130+i*8,90,130+i*8,i%4?95:99,muted,1)).join('')+line(126,90,326,90,muted,1)+line(272,81,272,107,red,3)
 +rect(44,123,368,205,4,'url(#dial-cutaway-grille)')
 +rect(322,140,82,166,5,silver,edge(1.5))+ridges(332,150,62,46)+rect(346,262,34,14,3,ink)
 +path('M336 173H322V129H103V138','none',edge(1.5,muted)+' stroke-dasharray="2 4"')
 +wire('M148 160H172')+head(178,160,'right')+wire('M218 182V217')+head(218,224,'down')+wire('M148 246H172')+head(178,246,'right')+wire('M258 246H264')+head(271,246,'right')+wire('M292 268V275')+head(292,282,'down')+wire('M262 298H236')+head(228,298,'left')
 +part(58,138,90,44)+marker(80,160,1)+rect(108,148,24,24,3,ink)+[153,160,167].map(y=>line(103,y,108,y,ink,1.5)+line(132,y,137,y,ink,1.5)).join('')
 +part(178,138,80,44)+marker(200,160,2)+[150,160,170].map((y,i)=>line(224,y,248,y,ink,1.5)+circle(230+i*6,y,3,ink)).join('')
 +circle(349,173,17,paper,dashed)+marker(349,173,3)
 +part(178,224,80,44)+marker(200,246,4)+circle(228,237,3,ink)+circle(228,255,3,ink)+circle(248,246,3,ink)+line(248,246,229,238,ink,2.5)
 +part(271,224,46,44)+marker(294,246,5)
 +part(58,224,90,44)+text(103,254,22,'Tuner',mid)
 +part(262,283,58,32)+text(291,307,22,'Amp',mid)
 +circle(199,298,28,paper,dashed)+circle(199,298,17,'none',edge(1.5))+circle(199,298,6,ink)
 +path('M58 160H40','none',edge(3,ink)+' stroke-dasharray="5 3"')+path('M40 160H28Q22 160 22 154V40','none',edge(3,ink))
 +rect(16,38,12,9,1,ink)+rect(4,8,62,32,16,shell,edge(2,rim))+rect(13,15,27,18,3,ink)+circle(52,24,8,red,edge(1.5))
 +marker(22,96,7)
 +part(58,282,90,36)+marker(80,300,6)+rect(104,291,30,18,2,'none',edge(1.5))+rect(134,296,4,8,1,ink)+rect(108,295,7,10,0,ink)+rect(118,295,7,10,0,ink));

// The radio's own dial (780 by 172), with the collection drawn on it. The printed numbers stay clear.
const flag=(x,value)=>line(x,-22,x,56,paper,7)+line(x,-22,x,56,ink,3)+circle(x,56,6,ink,edge(2,paper))+rect(x-46,-68,92,48,6,paper,edge(2.5))+text(x,-32,34,value,mid+bold);
export const dialStrip=photo=>svg('strip',740,390,'The dial holding Tokyo','A photograph of the radio dial with five collected Tokyo stations flagged above it at 77.5, 80.5, 83.4, 87.5 and 92.0, a drawn pointer under FM Setagaya on 83.4, and a zone at the low end: hold for two seconds to change city.',
 rect(20,-150,740,390,10,card)
 +`<image href="${photo}" width="780" height="172"/>`
 +rect(58,56,102,68,4,lime,' fill-opacity=".55"'+edge(3)+' stroke-dasharray="9 5"')
 +path('M136 90H86m0 0l14-12m-14 12l14 12','none',edge(6))
 +line(108,126,108,190,ink,3)+text(38,224,36,'Hold 2 s, change city',bold)
 +text(38,-92,50,'Tokyo',heavy)
 +[[205,'77.5'],[305,'80.5'],[505,'87.5'],[605,'92.0']].map(([x,f])=>flag(x,f)).join('')
 +line(407.5,50,403,133,red,9)
 +line(406,-20,406,52,ink,4)+rect(358,-68,96,48,6,lime,edge(3.5))+text(406,-32,35,'83.4',mid+heavy)
 +rect(295,-134,222,50,6,ink)+text(406,-97,33,'FM Setagaya',mid+bold+light)+line(406,-84,406,-68,ink,4)
).replace('viewBox="0 0 740 390"','viewBox="20 -150 740 390"');

const node=(x,y,w,h,fill=paper)=>rect(x,y,w,h,8,fill,edge(2));
const down=(x,y)=>path(`M${x} ${y}l-7-11h14z`,ink);
export const system=svg('system',480,420,'How the parts would talk','Radio stations reach the scanner off the air. The scanner plugs into the Philips at home, or sends its catches by Bluetooth. Internet streams reach the Philips over home Wi-Fi. A phone opens the logbook.',
 node(14,8,250,58,card)+line(44,55,44,36,ink,3)+circle(44,32,4,ink)+path('M35 23q-8 9 0 18M53 23q8 9 0 18','none',edge(2))+text(162,44,21,'Radio stations',mid+bold)
 +line(44,68,44,118,ink,2.5)+down(44,126)+text(66,103,20,'off the air')
 +node(14,128,250,58)+rect(26,145,52,24,12,shell,edge(2,rim))+rect(32,150,24,14,2,ink)+circle(66,157,6,red,edge())+text(170,165,22,'Scanner',mid+bold)
 +line(44,188,44,320,ink,2.5)+down(44,328)+text(66,246,20,'plug in, or')+text(66,272,20,'Bluetooth')
 +node(310,228,156,64,card)+text(388,255,20,'Internet',mid+bold)+text(388,279,20,'streams',mid+bold)
 +path('M308 260H230V320','none',edge(2.5))+down(230,328)+text(244,312,20,'home Wi-Fi')
 +node(14,330,250,70,silver)+line(34,346,58,336,ink,3)+rect(28,345,48,40,3,ink)+rect(32,349,40,9,1,silver)+line(60,349,60,358,red,2)+text(170,372,21,'Philips at home',mid+bold)
 +line(275,365,343,365,ink,2.5)+path('M266 365l11-7v14z',ink)+path('M352 365l-11-7v14z',ink)+text(309,348,20,'logbook',mid)
 +node(354,330,112,70)+rect(364,344,24,42,5,ink)+rect(367,348,18,31,2,paper)+text(426,372,20,'Phone',mid+bold));
