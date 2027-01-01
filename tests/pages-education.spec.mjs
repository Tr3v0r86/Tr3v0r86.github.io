import {test,expect} from '@playwright/test';

const plan='/work/learning-and-making/';
const scaleOf=page=>page.locator('.lm-sheet').evaluate(el=>new DOMMatrix(getComputedStyle(el).transform).a);

test('Reggio projects offers a route to each investigation and credits the children',async({page})=>{
 await page.goto('/work/reggio-projects/');
 const links=page.getByRole('navigation',{name:'Follow one investigation'}).getByRole('link');
 await expect(links).toHaveCount(4);
 for(const link of await links.all()){
  const id=(await link.getAttribute('href')).slice(1);
  await expect(page.locator(`h2#${id}`)).toHaveText(await link.textContent());
 }
 await links.nth(2).click();
 await expect(page.locator('h2#machines')).toBeInViewport();
 await expect(page.locator('.rp-drawing figcaption')).toContainText('child-authored drawing');
 await expect(page.locator('.rp-drawing .credit')).toContainText('Learning and making by children');
 await expect(page.locator('.rp-critique figcaption')).toContainText('children critique their design');
 for(const id of ['living','light','machines'])await expect(page.locator(`section[aria-labelledby="${id}"] .rp-credit`)).toContainText('Children’s project work');
});

test('the drawn plan moves to a chosen room by keyboard and back again',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto(plan);
 const whole=page.getByRole('button',{name:'Whole plan'}),workshop=page.getByRole('button',{name:'Workshop'});
 await expect(whole).toHaveAttribute('aria-pressed','true');
 expect(await scaleOf(page)).toBeCloseTo(1,2);
 await workshop.focus();await page.keyboard.press('Enter');
 await expect(workshop).toHaveAttribute('aria-pressed','true');await expect(whole).toHaveAttribute('aria-pressed','false');
 await expect.poll(()=>scaleOf(page)).toBeGreaterThan(1.5);
 await expect(page.locator('.lm-rooms .is-shown h3')).toHaveText('Workshop');
 await whole.click();
 await expect.poll(()=>scaleOf(page)).toBeCloseTo(1,2);
 await expect(page.locator('.lm-rooms .is-shown')).toHaveCount(0);
});

test('the school concept is labelled, anonymous and complete without JavaScript',async({browser,baseURL})=>{
 const context=await browser.newContext({javaScriptEnabled:false,baseURL}),page=await context.newPage();
 await page.goto(plan);
 await expect(page.locator('.lm-controls')).toBeHidden();
 await expect(page.locator('.lm-plan img')).toBeVisible();
 await expect(page.locator('.lm-rooms')).toContainText('Hand tool wall');
 await expect(page.locator('.lm-tag')).toHaveText(['Concept render','Concept render']);
 await expect(page.locator('.lm-render figcaption')).toContainText('not a completed space');
 await expect(page.locator('.lm-poster')).toContainText('not my work');await expect(page.locator('.lm-poster a')).toHaveAttribute('href','https://www.corita.org/tenrules');await expect(page.locator('.lm-poster img')).toHaveCount(0);
 expect(await page.locator('main').innerText()).not.toMatch(/\bELC\b|Bangkok|Sukhumvit|\b20\d\d\b/);
 await context.close();
});
