// "The question that became a thing": four investigations told through photographs and the children's own words.
// Quoted words are transcribed from handwriting visible in the photographs. Children's first names were
// removed from the photograph files themselves, so check any new photograph before adding it.
export function render(p,kit){
 const {e,pick,figure,section}=kit;
 const shared=p.cover.credit.text;
 // Most photographs carry the same credit, so each section prints it once. Any other credit stays with its image.
 const photo=(part,cls,{note='',...options}={})=>{
  const m=pick(part),own=m.credit?.text===shared?{...m,credit:undefined}:m;
  return figure(own,{cls,caption:note?`${m.caption}. ${note}`:m.caption,...options});
 };
 const credit=`<p class="rp-credit">${e(shared)}</p>`;
 const words=(quote,source)=>`<blockquote class="rp-words"><p>${e(quote)}</p><footer>${e(source)}</footer></blockquote>`;
 const investigations=[['living','Living systems and sensors'],['light','Light and construction'],['machines','Drawings and machines'],['newspaper','A Year 6 newspaper critique']];

 return `<div class="rp-open">
  <div class="rp-open-text">${kit.masthead()}${kit.story()}</div>
  ${kit.hero(p.cover,{sizes:'(max-width: 760px) 100vw, 46vw'})}
 </div>
 <div class="rp-table">
  ${photo('reggioprojects2-','rp-table-photo',{sizes:'(max-width: 760px) 92vw, 38vw'})}
  <div class="rp-table-text">${kit.facts()}
   <nav class="rp-follow" aria-labelledby="rp-follow"><h2 id="rp-follow">Follow one investigation</h2><ul>${investigations.map(([id,name])=>`<li><a href="#${id}">${e(name)}</a></li>`).join('')}</ul></nav>
  </div>
 </div>
 ${section({id:'living',title:'Living systems and sensors',cls:'rp-living',html:`<div class="rp-living-grid">
  ${photo('reggioprojects5-','rp-terrarium',{note:'The display reads 72 for humidity and 29 °C.',sizes:'(max-width: 760px) 92vw, 56vw'})}
  ${photo('reggioprojects3-','rp-soil',{note:'The annotated sheet plans a sensor for nitrogen, phosphorus and potassium.',sizes:'(max-width: 760px) 80vw, 30vw'})}
  ${words('Turns unreadable language into readable language','Written beside the pH sensor’s circuit board, on the children’s diagram')}
  ${photo('reggioprojects9-','rp-ph',{note:'The notes at the bottom right decide what the screen should say, from alkaline to strongly acidic.',sizes:'(max-width: 760px) 135vw, 110vw'})}
 </div>${credit}`})}
 ${section({id:'light',title:'Light and construction',tone:'dark',cls:'rp-light',html:`
  ${photo('reggioprojects-1000','rp-house',{note:'An Arduino and a small red propeller hang in the roof. A digital caliper rests on a book of houses.',sizes:'(max-width: 760px) 92vw, 50vw'})}
 ${photo('reggioprojects6-','rp-strip',{note:'The strip is mounted on woven tape with a battery, an Arduino and a distance sensor.',sizes:'100vw'})}${credit}`})}
 ${section({id:'machines',title:'Drawings and machines',cls:'rp-machines',html:`
  ${photo('arduino-object-18','rp-drawing',{sizes:'(max-width: 760px) 100vw, 1000px'})}
  <div class="rp-machines-grid">
  ${words('Connects the eyes to the brain','From the labels on a robot design. The Arduino is called the brain on two of the sensor diagrams too.')}
  ${photo('reggioprojects7-','rp-robot',{sizes:'(max-width: 760px) 92vw, 48vw'})}
  ${photo('reggioprojects8-','rp-wings',{note:'The motors are labelled “wings” and the sensor is labelled “nose”.',sizes:'(max-width: 760px) 92vw, 62vw'})}
  ${photo('reggioprojects4-','rp-apart',{sizes:'(max-width: 760px) 80vw, 32vw'})}
  </div>${credit}`})}
 ${section({id:'newspaper',title:'A Year 6 newspaper critique',cls:'rp-newspaper',html:`<div class="rp-newspaper-grid">
  ${figure({...pick('ai-critique')},{cls:'rp-critique',sizes:'(max-width: 760px) 92vw, 640px'})}
  <p class="rp-note">Claude made the website draft. The children wrote down what was wrong with it: colours that feel random, a logo that should be their own and a sticky note that looks stereotypical.</p>
 </div>`})}`;
}
