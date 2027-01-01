import {test,expect} from '@playwright/test';

test('Bodybrain reads one illustrative day at a time and lands on one decision',async({page})=>{
 await page.goto('/work/bodybrain/');
 await expect(page.locator('.bb-band')).toContainText('illustrative week and every number is fictional');
 const reading=page.locator('.bb-read:visible');
 await expect(reading).toHaveCount(1);await expect(reading).toContainText('Move this session.');
 await page.locator('.bb-day',{hasText:'Monday'}).click();
 await expect(reading).toHaveCount(1);await expect(reading).toContainText('Monday');
 const monday=page.getByRole('radio',{name:/Monday.*52 min.*119 g.*7\.5 h.*5,240/});
 await expect(monday).toBeChecked();
 await monday.press('ArrowRight');
 await expect(reading).toContainText('Tuesday');await expect(reading).toContainText('Stays a rest day.');
 await expect(page.getByRole('heading',{name:'One decision: move Thursday’s session to Saturday'})).toBeVisible();
 await expect(page.getByRole('row',{name:/Next week/}).getByRole('cell')).toHaveText(['Planned','Rest','Planned','Rest','Planned','Planned','Rest']);
 await expect(page.getByRole('heading',{name:'Coaching other people isn’t built'})).toBeVisible();
});

test('Bodybrain’s sample week adds up to the numbers in its interface concept',async({page})=>{
 await page.goto('/work/bodybrain/');
 const lane=async name=>(await page.locator(`.bb-${name} .bb-value`).evaluateAll(els=>els.map(el=>el.lastChild.textContent))).map(t=>parseFloat(t.replace(',',''))||0);
 const sum=list=>list.reduce((a,b)=>a+b,0);
 expect(sum(await lane('training'))).toBe(186);
 expect(sum(await lane('protein'))/7).toBe(128);
 expect(sum(await lane('sleep'))/7).toBeCloseTo(7,5);
 expect(sum(await lane('steps'))/7).toBe(7840);
});

test('Databank search, filters and review state work together',async({page})=>{
 await page.goto('/work/custom-media-databank/');
 const frames=page.locator('.db-frame:visible'),count=page.locator('.db-count'),mark=page.locator('.db-mark'),inspector=page.locator('.db-inspector');
 await expect(page.locator('.db-intro')).toContainText('AI-generated');await expect(page.locator('.db-intro')).toContainText('placeholder');
 await expect(frames).toHaveCount(12);
 await expect(inspector).toContainText('Waiting for review');await expect(mark).toBeDisabled();
 await page.getByRole('button',{name:'Artwork',exact:true}).click();await expect(frames).toHaveCount(3);
 await page.getByRole('button',{name:'All',exact:true}).click();
 const search=page.getByLabel('Search by material, title or page');
 await search.fill('copper');await expect(count).toHaveText('2 records');
 await page.getByRole('button',{name:'Open Stones and copper wire'}).press('Enter');
 await expect(inspector).toContainText('Example publication, page 10');await expect(inspector).toContainText('Reviewed');
 await mark.click();await expect(page.locator('.db-tray')).toContainText('Stones and copper wire, page 10');
 await expect(page.locator('#db-stones')).toHaveAttribute('data-marked','');
 await mark.click();await expect(page.locator('.db-tray')).not.toContainText('Stones');
 await search.fill('porcelain');await expect(page.locator('.db-empty')).toBeVisible();
 await page.getByRole('button',{name:'Show everything'}).click();await expect(frames).toHaveCount(12);await expect(search).toBeFocused();
});

test('no waiting record can be marked for reuse',async({page})=>{
 await page.goto('/work/custom-media-databank/');
 const waiting=page.locator('.db-frame',{hasText:'Waiting'});expect(await waiting.count()).toBe(5);
 for(let i=0;i<5;i++){await waiting.nth(i).getByRole('button').click();await expect(page.locator('.db-mark')).toBeDisabled();await expect(page.locator('.db-state')).toContainText('Waiting for review');}
 await expect(page.locator('.db-frame[data-marked]')).toHaveCount(1);
});

test.describe('without JavaScript',()=>{
 test.use({javaScriptEnabled:false});
 test('both pages keep their content and hide controls that need a script',async({page})=>{
  await page.goto('/work/bodybrain/');await page.locator('.bb-day',{hasText:'Saturday'}).click();
  await expect(page.locator('.bb-read:visible')).toContainText('Takes Thursday’s session.');
  await page.goto('/work/custom-media-databank/');
  await expect(page.locator('.db-frame:visible')).toHaveCount(12);await expect(page.locator('.db-state')).toContainText('Nobody has checked the attribution yet.');
  await expect(page.locator('.db-archive button:visible, .db-archive input:visible')).toHaveCount(0);
 });
});
