import {test,expect} from '@playwright/test';

test('Minutes: only the laptop opens the recording, and nothing is filed before approval',async({page})=>{
 await page.goto('/work/minutes/');
 const recorder=page.locator('[data-demo="recorder"]'),laptop=page.locator('[data-demo="laptop"]'),review=page.locator('[data-demo="approve"]');
 const plain=laptop.locator('.minutes-words');
 await expect(page.locator('.minutes-intro')).toContainText('The sentence is invented');
 await expect(recorder).toContainText('Public key only');
 await expect(laptop).toContainText('Private key');
 const files=await page.locator('.minutes-cipher [aria-hidden]').allTextContents();expect(new Set(files).size).toBe(1);

 await page.getByRole('button',{name:'Try to open it on the recorder'}).click();
 await expect(recorder.getByRole('status')).toContainText('Still locked');
 await expect(plain).toBeHidden();

 await page.getByRole('button',{name:'Open it on the laptop'}).focus();await page.keyboard.press('Enter');
 await expect(plain).toBeVisible();await expect(laptop.locator('.minutes-cipher')).toBeHidden();
 await page.getByRole('button',{name:'Lock it again'}).click();await expect(plain).toBeHidden();

 await expect(review.locator('[data-filed]')).toHaveText('Not yet');
 await page.getByRole('button',{name:'Approve the transcript'}).click();
 await expect(review.getByRole('status')).toContainText('the transcript is filed');
});

test('Minutes: the small photo keeps its real size and the old drawing says it is old',async({page})=>{
 await page.setViewportSize({width:1920,height:1000});await page.goto('/work/minutes/');
 expect((await page.locator('.case-hero img').boundingBox()).width).toBeLessThanOrEqual(448);
 await expect(page.locator('.minutes-before')).toContainText('Anatomy of the earlier version');
});

test('Jarvis: the example is filed only after a yes',async({page})=>{
 await page.goto('/work/jarvis/');
 const line=page.locator('[data-added]'),result=page.locator('[data-result]'),yes=page.getByRole('button',{name:'Reply yes'}),no=page.getByRole('button',{name:'Reply no'});
 await expect(page.locator('.jarvis-thought')).toContainText('invented example');
 await expect(page.locator('.jarvis-path--one')).toContainText('running since August 2026');
 await expect(page.locator('.jarvis-path--two')).toContainText('not yet switched on');
 await expect(line).toBeHidden();await expect(result).toContainText('Nothing is filed yet');
 await yes.focus();await page.keyboard.press('Space');
 await expect(line).toBeVisible();await expect(yes).toHaveAttribute('aria-pressed','true');
 await no.click();
 await expect(line).toBeHidden();await expect(result).toContainText('still kept');await expect(yes).toHaveAttribute('aria-pressed','false');
});

test('both stories are complete without JavaScript',async({browser,baseURL})=>{
 const context=await browser.newContext({javaScriptEnabled:false,baseURL}),page=await context.newPage();
 await page.goto('/work/minutes/');
 await expect(page.locator('[data-demo="laptop"] .minutes-words')).toBeVisible();
 await expect(page.locator('[data-filed]')).toHaveText('Only after I approve');
 await expect(page.locator('.minutes .control').first()).toBeHidden();
 await page.goto('/work/jarvis/');
 await expect(page.locator('[data-added]')).toBeVisible();
 await expect(page.getByText('After a yes, the page has one more line.')).toBeVisible();
 await expect(page.locator('.jarvis-thought .control').first()).toBeHidden();
 await context.close();
});
