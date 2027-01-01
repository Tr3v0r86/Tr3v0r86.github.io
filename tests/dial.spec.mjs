import {test,expect} from '@playwright/test';
import {readFile} from 'node:fs/promises';

const {projects}=JSON.parse(await readFile(new URL('../content/projects.json',import.meta.url),'utf8'));
const {title}=projects.find(project=>project.slug==='station-keeper');
const parts=page=>({
 dial:page.getByRole('slider',{name:'Turn the knob or slide here'}),
 state:page.locator('[data-state]'),
 freq:page.locator('[data-freq]'),
 status:page.locator('[data-dial-demo]').getByRole('status'),
 count:page.locator('[data-count]'),
 listen:page.locator('[data-listen]'),
 place:name=>page.getByRole('radio',{name})
});

test('the dial tunes from the keyboard',async({page})=>{
 await page.goto('/work/station-keeper/');
 await expect(page.getByRole('heading',{level:1})).toHaveText(title);
 const {dial,state,freq}=parts(page);
 await expect(state).toHaveText('Tuned in');
 await dial.focus();
 await page.keyboard.press('ArrowRight');
 await expect(freq).toHaveText('83.5');
 await expect(dial).toHaveAttribute('aria-valuetext','83.5 megahertz, FM Setagaya, tuned in');
 await page.keyboard.press('Home');
 await expect(freq).toHaveText('76.0');
 await expect(state).toHaveText('Static');
 await expect(dial).toHaveAttribute('aria-valuetext','76.0 megahertz, static');
});

test('a station out of reach comes in from another neighbourhood',async({page})=>{
 await page.goto('/work/station-keeper/');
 const {dial,state,listen,place}=parts(page);
 await expect(state).toHaveText('Tuned in');
 await dial.fill('87.5');
 await expect(state).toHaveText('Something is here, but too weak to catch. It reaches 10 km and you are 14 km away.');
 await expect(listen).toHaveAttribute('aria-disabled','true');
 await expect(listen).toHaveText('Find a station first');
 await place('Shinjuku').check();
 await expect(state).toHaveText('Tuned in');
 await expect(listen).toHaveText('Listen');
});

test('catching a station fills its card and keeps focus',async({page})=>{
 await page.goto('/work/station-keeper/');
 const {dial,status,count,listen}=parts(page);
 await listen.click();
 await expect(listen).toHaveText('Listening');
 await expect(status).toHaveText('Caught FM Setagaya in Setagaya. 1 of 6.',{timeout:10000});
 await expect(count).toHaveText('1 of 6');
 await expect(page.locator('[data-slot="setagaya"]')).toContainText('Caught in Setagaya');
 await expect(listen).toHaveText('Caught');
 await expect(listen).toBeFocused();
 await page.getByRole('button',{name:'Start again'}).click();
 await expect(count).toHaveText('0 of 6');
 await expect(dial).toBeFocused();
});

test('tuning away or moving loses the station',async({page})=>{
 await page.goto('/work/station-keeper/');
 const {dial,status,count,listen,place}=parts(page),time=page.locator('[data-time]');
 await listen.click();
 await expect(time).not.toHaveText('0:00 of 1:00');
 await dial.fill('85');
 await expect(status).toHaveText(/^You lost it at 0:\d\d\. Tune back in\.$/);
 await expect(time).toHaveText('0:00 of 1:00');
 await dial.fill('83.4');
 await listen.click();
 await expect(status).toHaveText('');
 await place('Shinjuku').check();
 await expect(status).toHaveText(/^You lost it at 0:\d\d\. You moved away\.$/);
 await expect(count).toHaveText('0 of 6');
});

test('the whole band takes three neighbourhoods',async({page})=>{
 await page.clock.install();
 await page.goto('/work/station-keeper/');
 const {dial,status,count,listen,place}=parts(page),hint=page.locator('[data-hint]');
 const catchAt=async mhz=>{await dial.fill(mhz);await listen.click();await page.clock.runFor(6200);await expect(listen).toHaveText('Caught');};
 for(const mhz of ['77.5','80.5','83.4','92'])await catchAt(mhz);
 await expect(hint).toHaveText('You have everything in reach of Setagaya. Try another neighbourhood.');
 await place('Shinjuku').check();await catchAt('87.5');
 await place('Kichijoji').check();await catchAt('89.8');
 await expect(count).toHaveText('6 of 6');
 await expect(status).toContainText('Band complete. It took three neighbourhoods.');
});

test('reduced motion still catches, counting in steps of ten',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto('/work/station-keeper/');
 const {status,listen}=parts(page);
 await listen.click();
 await expect(page.locator('[data-time]')).toHaveText(/^0:[1-5]0 of 1:00$/);
 await expect(status).toContainText('1 of 6',{timeout:10000});
});

test('the demo makes no sound and stays on this site',async({page,baseURL})=>{
 const outside=[];
 page.on('request',request=>{const url=new URL(request.url());if(url.protocol.startsWith('http')&&url.origin!==new URL(baseURL).origin)outside.push(url.href);});
 await page.addInitScript(()=>{
  window.audioContextsCreated=0;
  for(const name of ['AudioContext','webkitAudioContext']){
   const Native=window[name];
   if(Native)window[name]=class extends Native{constructor(...args){super(...args);window.audioContextsCreated++;}};
  }
 });
 await page.goto('/work/station-keeper/');
 const {status,listen}=parts(page);
 await listen.click();
 await expect(status).toContainText('1 of 6',{timeout:10000});
 expect(await page.evaluate(()=>window.audioContextsCreated)).toBe(0);
 await expect(page.locator('audio,video')).toHaveCount(0);
 expect(outside).toEqual([]);
});

test('the page is a complete picture without JavaScript',async({browser,baseURL})=>{
 const context=await browser.newContext({javaScriptEnabled:false,baseURL});
 const page=await context.newPage();await page.goto('/work/station-keeper/');
 await expect(page.locator('.dial-main > section')).toHaveCount(5);
 await expect(page.locator('[data-dial-demo]')).toBeVisible();
 await expect(page.locator('[data-pointer]')).toBeVisible();
 await expect(page.locator('[data-state]')).toHaveText('Tuned in');
 await expect(page.getByText('Turn on JavaScript to play with the dial.')).toBeVisible();
 await expect(page.locator('#dial-tune')).toBeHidden();
 await expect(page.locator('[data-listen]')).toBeHidden();
 await expect(page.locator('.dial-knob[data-still]')).toBeVisible();
 await expect(page.locator('.dial-light.dial-lit')).toHaveCount(7);
 await context.close();
});

test('the demo header names the band and counts the catches',async({page})=>{
 await page.clock.install();
 await page.goto('/work/station-keeper/');
 const {dial,listen,place}=parts(page),band=page.locator('[data-band]'),bandCount=page.locator('[data-bandcount]');
 await expect(band).toHaveText('New band');
 await expect(page.locator('.dial-city')).toHaveText('Tokyo');
 await expect(bandCount).toHaveText('0 of 6 caught');
 const catchAt=async mhz=>{await dial.fill(mhz);await listen.click();await page.clock.runFor(6200);};
 for(const mhz of ['77.5','80.5','83.4','92'])await catchAt(mhz);
 await expect(bandCount).toHaveText('4 of 6 caught');
 await place('Shinjuku').check();await catchAt('87.5');
 await place('Kichijoji').check();await catchAt('89.8');
 await expect(bandCount).toHaveText('6 of 6 caught');
 await expect(band).toHaveText('Complete');
 await expect(band).toBeVisible();
});

test('arriving says what is in reach until the dial moves',async({page})=>{
 await page.goto('/work/station-keeper/');
 const {dial,place}=parts(page),hint=page.locator('[data-hint]');
 await place('Shinjuku').check();
 await expect(hint).toHaveText('You are in Shinjuku. 3 stations in reach, 3 of them new to you.');
 await expect(page.locator('[data-arrive]')).toBeVisible();
 await expect(page.locator('.dial-arrive .dial-wipe')).toHaveCSS('animation-name','dial-wipe');
 await dial.fill('84');
 await expect(hint).toHaveText('Turn the knob to find another station.');
});

test('a catch stamps the scale, plants a flag and clears when the dial leaves',async({page})=>{
 await page.clock.install();
 await page.goto('/work/station-keeper/');
 const {dial,status,listen}=parts(page),flags=page.locator('[data-flag]:not([hidden])'),stamp=page.locator('[data-bigstamp]');
 await expect(flags).toHaveCount(0);
 await listen.click();await page.clock.runFor(6200);
 await expect(flags).toHaveCount(1);
 await expect(stamp).toBeVisible();
 await page.clock.runFor(1300);
 await expect(stamp).toBeHidden();
 await dial.fill('83.5');
 await expect(status).toContainText('Caught FM Setagaya');
 await dial.fill('85');
 await expect(status).toHaveText('');
 await expect(flags).toHaveCount(1);
});

const lit=page=>page.locator('.dial-light.dial-lit');

test('the ring of lights shows signal, then the count, then all seven',async({page})=>{
 await page.clock.install();
 await page.goto('/work/station-keeper/');
 const {dial,listen}=parts(page),knobbox=page.locator('[data-knobbox]');
 await expect(page.locator('.dial-light')).toHaveCount(7);
 await expect(lit(page)).toHaveCount(7);
 await dial.fill('83.9');
 await expect(lit(page)).toHaveCount(4);
 await dial.fill('85');
 await expect(lit(page)).toHaveCount(0);
 await dial.fill('87.5');
 await expect(lit(page)).toHaveCount(0);
 await dial.fill('83.4');
 await listen.click();
 await expect(lit(page)).toHaveCount(0);
 await page.clock.runFor(3000);
 const midway=await lit(page).count();
 expect(midway).toBeGreaterThan(1);
 expect(midway).toBeLessThan(6);
 await page.clock.runFor(3200);
 await expect(lit(page)).toHaveCount(7);
 await expect(knobbox).toHaveClass(/dial-pulse/);
 await page.clock.runFor(1300);
 await expect(knobbox).not.toHaveClass(/dial-pulse/);
});

test('the knob is a named button that turns with the dial',async({page})=>{
 await page.goto('/work/station-keeper/');
 const {dial,listen}=parts(page),notch=listen.locator('[data-notch]');
 await expect(listen).toHaveAccessibleName('Listen');
 const before=await notch.getAttribute('style');
 await dial.fill('92');
 expect(await notch.getAttribute('style')).not.toBe(before);
 await dial.fill('85');
 await expect(listen).toHaveAccessibleName('Find a station first');
 await dial.fill('92');
 await listen.focus();
 await page.keyboard.press('Enter');
 await expect(listen).toHaveAccessibleName('Listening');
});

test('dragging the strip puts the thumb under the pointer',async({page})=>{
 await page.goto('/work/station-keeper/');
 const {dial,freq}=parts(page);
 await dial.scrollIntoViewIfNeeded();
 const pointer=await page.locator('[data-pointer]').boundingBox(),strip=await dial.boundingBox();
 await page.mouse.click(pointer.x+pointer.width/2,strip.y+strip.height/2);
 await expect(freq).toHaveText('83.4');
 expect(strip.height).toBeGreaterThanOrEqual(44);
});

for(const [width,height] of [[390,844],[1440,900]])test(`place, scale, knob and status share one screen at ${width}`,async({page})=>{
 await page.setViewportSize({width,height});
 await page.goto('/work/station-keeper/');
 await page.locator('.dial-places').evaluate(element=>element.scrollIntoView({behavior:'instant'}));
 await page.evaluate(()=>scrollBy({top:-8,behavior:'instant'}));
 const top=(await page.locator('.dial-places').boundingBox()).y;
 const status=await page.locator('[data-status]').boundingBox(),knob=await page.locator('[data-listen]').boundingBox();
 expect(status.y+status.height-top).toBeLessThanOrEqual(height);
 expect(knob.width).toBeGreaterThanOrEqual(150);
});

test('nothing on the screen jumps while tuning',async({page})=>{
 await page.setViewportSize({width:320,height:844});
 await page.goto('/work/station-keeper/');
 const {dial}=parts(page),device=page.locator('.dial-device'),sizes=new Set();
 for(const mhz of ['76','83.4','83.9','87.5','92','95']){await dial.fill(mhz);sizes.add((await device.boundingBox()).height);}
 expect(sizes.size).toBe(1);
});

for(const width of [320,390,900])test(`no sideways scroll at ${width}`,async({page})=>{
 await page.setViewportSize({width,height:844});
 const finished=[];
 page.on('requestfinished',request=>finished.push(request.sizes()));
 await page.goto('/work/station-keeper/',{waitUntil:'networkidle'});
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
 if(width===390){
  const bytes=(await Promise.all(finished)).reduce((sum,size)=>sum+size.responseHeadersSize+size.responseBodySize,0);
  expect(bytes).toBeLessThan(900000);
 }
});

const pointerCentre=async page=>{const box=await page.locator('[data-pointer]').boundingBox();return box.x+box.width/2;};
const middle=async locator=>{const box=await locator.boundingBox();return {x:box.x+box.width/2,y:box.y+box.height/2,box};};
// A point on the knob, degrees clockwise from twelve o'clock.
const round=(knob,degrees,radius=55)=>({x:knob.x+radius*Math.sin(degrees*Math.PI/180),y:knob.y-radius*Math.cos(degrees*Math.PI/180)});

for(const width of [320,390,768,1440])test(`scale pointer and strip thumb line up at ${width}`,async({page})=>{
 await page.setViewportSize({width,height:900});
 await page.goto('/work/station-keeper/');
 const {dial}=parts(page);
 for(const mhz of [76,77.5,83.4,92,95]){
  await dial.fill(String(mhz));
  const strip=await dial.boundingBox();
  // The thumb is 44px wide, so its centre travels 22px in from each end.
  const thumb=strip.x+22+(mhz-76)/19*(strip.width-44);
  expect(Math.abs(await pointerCentre(page)-thumb),`${mhz} MHz`).toBeLessThan(1);
 }
});

const dragStrip=async(page,from,to)=>{
 const strip=await parts(page).dial.boundingBox(),at=mhz=>strip.x+22+(mhz-76)/19*(strip.width-44),y=strip.y+strip.height/2;
 await page.mouse.move(at(from),y);await page.mouse.down();await page.mouse.move(at(to),y,{steps:8});
};

test('a drag or tap settles on a station in reach, keys and far stations do not',async({page})=>{
 await page.goto('/work/station-keeper/');
 const {dial,freq,state}=parts(page);
 await dial.scrollIntoViewIfNeeded();
 await dragStrip(page,83.4,80.9);await page.mouse.up();
 await expect(freq).toHaveText('80.5');
 await expect(state).toHaveText('Tuned in');
 await dragStrip(page,80.5,81.4);await page.mouse.up();
 await expect(freq).toHaveText('81.4');
 const strip=await dial.boundingBox();
 await page.mouse.click(strip.x+22+(91.6-76)/19*(strip.width-44),strip.y+strip.height/2);
 await expect(freq).toHaveText('92.0');
 // 87.5 is too far from Setagaya.
 await dragStrip(page,92,87.8);await page.mouse.up();
 await page.waitForTimeout(100);
 await expect(freq).toHaveText('87.8');
 await dial.fill('83');
 await dial.focus();await page.keyboard.press('ArrowRight');
 await page.waitForTimeout(100);
 await expect(freq).toHaveText('83.1');
});

test('a held drag keeps the catch inside the zone and loses it outside',async({page})=>{
 await page.goto('/work/station-keeper/');
 const {dial,freq,status,listen}=parts(page);
 await dial.scrollIntoViewIfNeeded();
 await listen.click();
 await dragStrip(page,83.4,83.8);
 await expect(listen).toHaveText('Listening');
 await page.mouse.up();
 await expect(freq).toHaveText('83.4');
 await expect(listen).toHaveText('Listening');
 await expect(status).toHaveText('');
 await dragStrip(page,83.4,84.4);
 await expect(status).toHaveText(/^You lost it at 0:\d\d\. Tune back in\.$/);
 await page.mouse.up();
});

test('turning the knob tunes over 270 degrees and does not press it',async({page})=>{
 await page.goto('/work/station-keeper/');
 const {dial,freq,status,listen}=parts(page),time=page.locator('[data-time]');
 await listen.scrollIntoViewIfNeeded();
 const knob=await middle(listen);
 const turn=async(from,degrees)=>{
  const start=round(knob,from);await page.mouse.move(start.x,start.y);await page.mouse.down();
  const first=round(knob,from+8);await page.mouse.move(first.x,first.y);
  for(let i=1;i<=12;i++){const point=round(knob,from+8+degrees*i/12);await page.mouse.move(point.x,point.y);}
 };
 await turn(-60,135);
 // Half the sweep is half the band: 83.4 + 9.5, and no jump at the start.
 await expect(freq).toHaveText('92.9');
 await page.mouse.up();
 await expect(freq).toHaveText('92.9');
 await turn(0,-12.8);
 await page.mouse.up();
 await expect(freq).toHaveText('92.0');
 await expect(listen).toHaveText('Listen');
 await expect(status).toHaveText('');
 await expect(time).toHaveText('0:00 of 1:00');
 // Dragging still works while the knob is aria-disabled.
 await dial.fill('85');
 await expect(listen).toHaveAttribute('aria-disabled','true');
 await turn(0,-30);await page.mouse.up();
 await expect(freq).toHaveText('83.4');
 // A release after a turn must not swallow the next keyboard press.
 await listen.focus();await page.keyboard.press('Enter');
 await expect(listen).toHaveText('Listening');
});

test('a press on the knob listens and does not tune',async({page})=>{
 await page.goto('/work/station-keeper/');
 const {dial,freq,listen}=parts(page);
 await listen.scrollIntoViewIfNeeded();
 const knob=await middle(listen);
 await dial.fill('83.5');
 const point=round(knob,90);
 await page.mouse.move(point.x,point.y);await page.mouse.down();await page.mouse.move(point.x+2,point.y+3);await page.mouse.up();
 await expect(listen).toHaveText('Listening');
 await expect(freq).toHaveText('83.5');
});

test('arriving shows the neighbourhood and any tuning or press clears it',async({page})=>{
 await page.clock.install();
 await page.goto('/work/station-keeper/');
 const {dial,status,listen,place}=parts(page),panel=page.locator('[data-arrive]'),hood=page.locator('[data-hood]');
 await expect(panel).toBeHidden();
 await expect(hood).toHaveText('Setagaya');
 await place('Shinjuku').check();
 await expect(panel).toBeVisible();
 await expect(panel).toHaveAttribute('aria-hidden','true');
 await expect(panel).toHaveText('Shinjuku3 in reach, 3 new');
 await expect(hood).toHaveText('Shinjuku');
 await page.clock.runFor(1700);
 await expect(panel).toBeHidden();
 await expect(hood).toBeVisible();
 await place('Kichijoji').check();
 await dial.focus();await page.keyboard.press('ArrowRight');
 await expect(panel).toBeHidden();
 await place('Setagaya').check();
 await expect(panel).toHaveText('Setagaya4 in reach, 4 new');
 await page.locator('.dial-screen').click({position:{x:20,y:20}});
 await expect(panel).toBeHidden();
 await dial.fill('83.4');await listen.click();await page.clock.runFor(6200);
 await expect(status).toContainText('Caught FM Setagaya');
 await place('Shinjuku').check();
 // An old catch does not follow you to the next neighbourhood.
 await expect(status).toHaveText('');
 await listen.focus();await page.keyboard.press('Enter');
 await expect(panel).toBeHidden();
});

test('hiding the tab loses the station and says how to try again',async({page})=>{
 await page.goto('/work/station-keeper/');
 const {status,listen}=parts(page);
 await listen.click();
 await page.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});document.dispatchEvent(new Event('visibilitychange'));});
 await expect(status).toHaveText(/^You lost it at 0:\d\d\. Press the knob to try again\.$/);
});

for(const width of [320,390])test(`the header never moves or wraps at ${width}`,async({page})=>{
 await page.clock.install();
 await page.setViewportSize({width,height:844});
 await page.goto('/work/station-keeper/');
 const {dial,listen,place}=parts(page),band=page.locator('[data-band]');
 const layout=()=>page.evaluate(()=>{
  const top=document.querySelector('.dial-device').getBoundingClientRect().y;
  return ['.dial-band','.dial-city','.dial-hood','[data-bandcount]','.dial-scale','.dial-knobbox'].map(selector=>{const box=document.querySelector(selector).getBoundingClientRect();return [selector,Math.round(box.y-top),Math.round(box.height)];});
 });
 const before=await layout();
 const oneLine=async selector=>expect((await page.locator(selector).boundingBox()).height).toBeLessThan(40);
 const catchAt=async mhz=>{await dial.fill(mhz);await listen.click();await page.clock.runFor(6200);};
 await expect(band).toHaveText('New band');
 await catchAt('77.5');
 await expect(band).toBeHidden();
 expect(await layout()).toEqual(before);
 for(const mhz of ['80.5','83.4','92'])await catchAt(mhz);
 await place('Shinjuku').check();await catchAt('87.5');
 await place('Kichijoji').check();await catchAt('89.8');
 await expect(band).toHaveText('Complete');
 expect(await layout()).toEqual(before);
 for(const selector of ['[data-band]','[data-bandcount]','.dial-hood','.dial-city'])await oneLine(selector);
});

test.describe('by thumb on a phone',()=>{
 test.use({viewport:{width:390,height:844},hasTouch:true,isMobile:true});

 test('all six are caught with the strip and the knob alone',async({page})=>{
  await page.clock.install();
  await page.goto('/work/station-keeper/');
  const {dial,freq,status,count,listen}=parts(page);
  const cdp=await page.context().newCDPSession(page);
  const touch=async points=>{
   await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[points[0]]});
   for(const point of points.slice(1)){await page.waitForTimeout(16);await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[point]});}
   // The finger rests before lifting. A flick would leave Chromium flinging, and the next tap only stops that.
   await page.waitForTimeout(200);
   await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  };
  const show=()=>page.locator('.dial-device').evaluate(element=>element.scrollIntoView({block:'center',behavior:'instant'}));
  // Aim a little off, reading only the numbers printed on the scale.
  const slide=async(target)=>{
   await show();
   const numerals=page.locator('.dial-track>span'),low=await middle(numerals.first()),high=await middle(numerals.last());
   const strip=await middle(dial),aim=mhz=>({x:low.x+(mhz-76)/19*(high.x-low.x),y:strip.y});
   const from=Number(await freq.textContent()),to=target+.3;
   await touch(Array.from({length:9},(_,i)=>aim(from+(to-from)*i/8)));
   await expect(freq).toHaveText(target.toFixed(1));
  };
  const rotate=async target=>{
   await show();
   const knob=await middle(listen),degrees=(target+.2-Number(await freq.textContent()))/19*270;
   const steps=Math.max(6,Math.ceil(Math.abs(degrees)/8));
   await touch([round(knob,-40),round(knob,-28),...Array.from({length:steps},(_,i)=>round(knob,-28+degrees*(i+1)/steps))]);
   await expect(freq).toHaveText(target.toFixed(1));
  };
  const press=async total=>{
   await listen.tap();
   await expect(listen).toHaveText('Listening');
   await page.clock.runFor(6200);
   await expect(count).toHaveText(`${total} of 6`);
  };
  const go=name=>page.locator('.dial-places label',{hasText:name}).tap();

  await slide(80.5);await press(1);
  await rotate(83.4);await expect(listen).toHaveText('Listen');await press(2);
  await slide(77.5);await press(3);
  await rotate(92);await press(4);
  await go('Shinjuku');await slide(87.5);await press(5);
  await go('Kichijoji');await rotate(89.8);await press(6);
  await expect(status).toContainText('Band complete.');
 });
});

test('the photographs load, and the screens and knob are drawn from them',async({page})=>{
 await page.goto('/work/station-keeper/');
 const photos=page.locator('main img[src*="lilygo-"]');
 await expect(photos).toHaveCount(2);
 await expect(photos.nth(1)).toHaveAttribute('loading','lazy');
 for(const photo of await photos.all()){
  await photo.scrollIntoViewIfNeeded();
  await expect.poll(()=>photo.evaluate(image=>image.naturalWidth)).toBeGreaterThan(0);
 }
 await expect(page.locator('.dial-screens svg image[href*="lilygo-t-embed-front"]')).toHaveCount(4);
 await expect(page.locator('.dial-pair svg image[href*="philips-portable-dial"]')).toHaveCount(1);
 const face=await page.locator('[data-listen] [data-notch]').evaluate(element=>getComputedStyle(element).backgroundImage.match(/url\("(.*)"\)/)[1]);
 expect((await page.request.get(face)).ok()).toBe(true);
});
