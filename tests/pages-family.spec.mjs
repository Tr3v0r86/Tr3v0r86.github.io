import {test,expect} from '@playwright/test';

test('Parent Portal: days, age groups and the open sign-up work in the fictional week',async({page})=>{
 await page.goto('/work/elc-portal/');
 const demo=page.locator('[data-portal]');
 await expect(demo).toContainText('made up for this page');
 await expect(demo.getByRole('heading',{name:'Thursday 11'})).toBeVisible();
 await demo.getByRole('button',{name:/^Sat/}).focus();await page.keyboard.press('Enter');
 await expect(demo.getByRole('heading',{name:'Saturday 13'})).toBeVisible();
 await expect(demo.getByRole('heading',{name:'Thursday 11'})).toBeHidden();
 await demo.getByRole('button',{name:'Ages 3 to 5'}).click();
 await expect(demo.getByRole('button',{name:/^Mon/})).toContainText('Nothing on');
 await expect(demo.getByText('Nothing open for this age group this week.')).toBeVisible();
 await expect(demo.getByRole('status')).toContainText('no open sign-ups');
 await demo.getByRole('button',{name:/^Mon/}).click();
 await expect(demo.locator('[data-date="mon"] .pp-none')).toBeVisible();
 await demo.getByRole('button',{name:'Ages 6 to 11'}).click();
 await demo.getByRole('button',{name:'See it in the week'}).click();
 await expect(demo.getByRole('button',{name:/^Thu/})).toHaveAttribute('aria-pressed','true');
 await expect(demo.getByRole('button',{name:/^Thu/})).toBeFocused();
});

test('Parent Portal: the two versions keep their own status and the school is not named',async({page})=>{
 await page.goto('/work/elc-portal/');
 await expect(page.locator('.pp-version--live')).toContainText('Live now');
 await expect(page.locator('.pp-version--next')).toContainText('Built and tested, not released');
 expect(await page.locator('main').innerText()).not.toMatch(/\belc\b|bangkok/i);
});

test('Project dashboard: a change moves the total, reset and reload bring the sample back',async({page})=>{
 await page.goto('/work/project-dashboard/');
 const demo=page.locator('[data-dashboard]'),total=demo.locator('[data-total]'),first=demo.locator('[data-row]').first();
 await expect(total).toHaveText('50%');
 await first.getByRole('textbox').fill('Garden');
 await first.getByRole('slider',{name:'Complete, Garden'}).press('End');
 await expect(total).toHaveText('58%');
 await first.getByRole('combobox',{name:'Priority for Garden'}).selectOption({label:'Blocked / At risk'});
 await expect(demo.locator('[data-attention]')).toHaveText('2 blocked or at risk, 1 needs attention');
 await demo.getByRole('button',{name:'Put the sample back'}).click();
 await expect(total).toHaveText('50%');await expect(first.getByRole('textbox')).toHaveValue('Website redesign');
 await first.getByRole('slider').press('Home');await expect(total).toHaveText('33%');
 await page.reload();await expect(total).toHaveText('50%');
 expect(await page.evaluate(()=>localStorage.length)).toBe(0);
 await expect(demo.getByRole('link',{name:'full public demo'})).toHaveAttribute('href','https://trevorcardozo.com/projects-dashboard-template/');
});

test('Moss: growing one comes before the explanation, and planned work is labelled',async({page})=>{
 await page.goto('/work/moss/');
 const grow=page.getByRole('button',{name:'Complete a preview session'});
 expect((await grow.boundingBox()).y).toBeLessThan((await page.locator('.case-story').boundingBox()).y);
 await expect(page.locator('.moss-state > div').filter({hasText:'Planned'})).toContainText('habitat backgrounds');
 await expect(page.locator('.case-topline [data-work-return]')).toBeVisible();
});

test('the samples read in full without JavaScript',async({browser,baseURL})=>{
 const context=await browser.newContext({javaScriptEnabled:false,baseURL}),page=await context.newPage();
 await page.goto('/work/elc-portal/');
 for(const day of ['Monday 8','Saturday 13'])await expect(page.getByRole('heading',{name:day})).toBeVisible();
 await expect(page.getByRole('button',{name:'Any age'})).toBeHidden();
 await page.goto('/work/project-dashboard/');
 await expect(page.getByRole('table',{name:'Sample projects'})).toBeVisible();
 await expect(page.getByRole('slider')).toHaveCount(0);
 await context.close();
});
