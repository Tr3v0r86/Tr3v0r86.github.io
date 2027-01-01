import {test,expect} from '@playwright/test';
import {readFile} from 'node:fs/promises';
const {projects}=JSON.parse(await readFile(new URL('../content/projects.json',import.meta.url),'utf8'));
const p=projects.find(p=>p.slug==='atlas');

test('Atlas shows four questions, six stops in order, its limits and spec sheet',async({page})=>{
 await page.goto('/work/atlas/');
 await expect(page.locator('.case-meta')).toContainText('Internal working tool');
 await expect(page.locator('.case-hero img')).toHaveAttribute('src',p.cover.src);
 await expect(page.locator('.atlas h2')).toHaveText(['What I use it for.','One tap, there and back.','What it can\'t do.','Spec sheet.']);
 await expect(page.locator('.atlas-question')).toHaveCount(4);
 await expect(page.locator('.atlas-stops>li h3')).toHaveText(['I tap a page.','The request takes a private road.','Atlas checks the name.','One keyholder fetches the file.','The index adds what it knows.','The page appears.']);
 await expect(page.locator('.atlas-limits h3').last()).toHaveText('It can\'t give an agent new orders.');
 await expect(page.locator('.atlas-sheet dd').nth(2)).toHaveText('My PC, Mac and phone, in a browser');
 await expect(page.locator('.atlas-sheet dt')).toHaveText(['Views','Runs on','Opens on','Built with','Index','Tests','Build time','Source']);
 for(const m of [p.cover,...p.gallery])await expect(page.locator(`main img[src="${m.src}"]`)).toHaveCount(1);
 await expect(page.getByText('A closer look')).toHaveCount(0);
 const text=await page.locator('.atlas').innerText();expect(text).not.toMatch(/[—!]/);
 await page.locator('.project-links a[href="/work/second-brain-builder/"]').click();
 await expect(page.locator('h1')).toHaveText('Second Brain Builder');
});

test('Atlas captures load and fit on a phone and on a wide screen',async({page})=>{
 for(const width of [390,1440]){
  await page.setViewportSize({width,height:900});await page.goto('/work/atlas/');
  for(const img of await page.locator('.atlas img').all()){await img.scrollIntoViewIfNeeded();await expect.poll(()=>img.evaluate(i=>i.complete&&i.naturalWidth>0)).toBe(true);}
  expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(0);
  for(const [name,max] of [['project-detail',420],['tray',340],['today-phone',324],['reader-phone',324]])expect((await page.locator(`.atlas-shot--${name} img`).boundingBox()).width,name).toBeLessThanOrEqual(max);
  const copy=await page.locator('.atlas-question-copy').first().boundingBox(),shot=await page.locator('.atlas-question .atlas-shot').first().boundingBox();
  if(width>=900){
   const first=await page.locator('.atlas-shot--today-phone').evaluate(f=>f.querySelector('figcaption').getBoundingClientRect().bottom),last=await page.locator('.atlas-shot--reader-phone').evaluate(f=>f.getBoundingClientRect().top);
   expect(first).toBeLessThan(last);
  }
  if(width<900)expect(shot.y).toBeGreaterThanOrEqual(copy.y+copy.height);else expect(shot.x).toBeGreaterThan(copy.x);
 }
});
