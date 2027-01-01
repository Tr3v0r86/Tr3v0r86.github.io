import {test,expect} from '@playwright/test';
import {v7Media,v7Portrait} from '../src/brain-v7.mjs';

const url='/work/second-brain-builder/';

test('Second Brain shows version 7, then seven versions with V7 current',async({page})=>{
 await page.goto(url);
 await expect(page.locator('.brain-v7 h2')).toHaveText(['What changed in version 7.','Still to prove.']);
 await expect(page.locator('.brain-version strong')).toHaveText(['V1','V2','V3','V4','V5','V6','V7']);
 await expect(page.locator('.brain-evolution-current .brain-version strong')).toHaveText('V7');
 await expect(page.locator('.brain-evolution-current time')).toHaveAttribute('datetime','2026-12-31');
 await expect(page.locator('.brain-evolution-intro')).toContainText('in seven versions');
 await expect(page.locator('main')).not.toContainText('two-week pilot now measures');
 await expect(page.getByRole('link',{name:'Look inside Atlas'})).toHaveAttribute('href','/work/atlas/');
 await expect(page.locator(`main img[src="${v7Media.src}"]`)).toHaveCount(1);
 const gallery=await page.locator('.case-gallery img').evaluateAll(list=>list.map(i=>i.getAttribute('src')));
 expect(new Set(gallery).size).toBe(gallery.length);
});

test('before and now form a real table that stacks with visible labels',async({page})=>{
 await page.setViewportSize({width:1440,height:900});await page.goto(url);
 const table=page.getByRole('table',{name:'What changed in version 7.'});
 await expect(table.getByRole('columnheader')).toHaveText(['Before','Now']);
 await expect(table.getByRole('rowheader')).toHaveText(['One place to ask','Big jobs stay off the server','A private way in','More than one AI','A way to see it']);
 await expect(table).toContainText('can open the chats that run there.');
 await expect(table).toContainText('I ran three big jobs on the home server at once');
 await expect(table).toContainText('the phone lost its internet connection.');
 await expect(table.locator('tbody tr')).toHaveCount(5);
 await expect(table.locator('.brain-v7-label').first()).toBeHidden();
 await page.setViewportSize({width:390,height:844});
 await expect(table.getByRole('rowheader')).toHaveCount(5);
 await expect(table.locator('tbody tr').first().locator('.brain-v7-label')).toHaveText(['Before','Now']);
 for(const label of await table.locator('.brain-v7-label').all())await expect(label).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});

test('version 7 states what is new and what is still to prove',async({page})=>{
 await page.goto(url);
 await expect(page.locator('.brain-v7-intro p')).toContainText('the one the builder is based on.');
 await expect(page.locator('.brain-v7-intro p')).toContainText('I can reach it from my other devices.');
 const open=page.locator('.brain-v7-unproven');
 await expect(open.locator('p')).toHaveText('As of 1 January 2027, most of this is days old.');
 await expect(open.locator('li')).toHaveCount(5);
 await expect(open).not.toContainText('second assistant');
 await expect(page.locator('.brain-evolution-current')).toContainText('can open those chats through Orca');
 await expect(page.locator('.brain-evolution-current')).toContainText('Since 1 January, big jobs run on the PC or Mac.');
});

for(const [device,width,height,portrait] of [['phone',390,844,true],['tablet',768,1024,true],['desktop',1440,900,false]])test(`a ${device} is served the ${portrait?'portrait':'wide'} diagram`,async({page})=>{
 await page.setViewportSize({width,height});await page.goto(url);
 const img=page.locator('.brain-v7-diagram img');await img.scrollIntoViewIfNeeded();
 const wanted=(portrait?v7Portrait:v7Media).variants.map(v=>v.src);
 await expect.poll(()=>img.evaluate(el=>el.complete&&el.naturalWidth?new URL(el.currentSrc).pathname:'')).not.toBe('');
 expect(wanted).toContain(await img.evaluate(el=>new URL(el.currentSrc).pathname));
 const box=await img.boundingBox(),shape=portrait?v7Portrait:v7Media;
 expect(Math.abs(box.width/box.height-shape.width/shape.height)).toBeLessThan(.01);
 if(portrait)expect(box.width).toBeLessThanOrEqual(560);
});

for(const width of [390,1440])test(`version 7 heading clears the hero caption at ${width}`,async({page})=>{
 await page.setViewportSize({width,height:900});await page.goto(url);
 const caption=await page.locator('.case-split').evaluate(el=>el.getBoundingClientRect().bottom);
 const heading=await page.locator('.brain-v7 h2').first().evaluate(el=>el.getBoundingClientRect().top);
 expect(heading-caption).toBeGreaterThanOrEqual(48);
});
