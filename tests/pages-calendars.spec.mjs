import {test,expect} from '@playwright/test';

test('PaperColor buttons step through the fictional days and wake the sample',async({page})=>{
 await page.goto('/work/papercolor-cal/');
 const demo=page.locator('[data-demo="papercolor"]'),shown=demo.locator('.pc-face:not([hidden])'),back=page.getByRole('button',{name:'Back a day'}),forward=page.getByRole('button',{name:'Forward a day'});
 await expect(shown).toHaveAttribute('aria-label',/^today, Friday 2 October 2026/);
 await expect(demo.locator('[data-press]')).toBeHidden();
 await forward.click();
 await expect(shown).toHaveCount(1);
 await expect(shown).toHaveAttribute('aria-label',/^tomorrow, Saturday 3 October/);
 await expect(demo).toHaveAttribute('data-band','green');
 await expect(demo.locator('[data-press]')).toBeVisible();
 await forward.focus();await page.keyboard.press('Enter');
 await expect(demo.getByRole('status')).toHaveText(/Sunday 4 October 2026: nothing scheduled/);
 await page.getByRole('button',{name:'Fetch again'}).click();
 await expect(shown).toContainText('UPDATED FRI 09:12');
 await expect(shown).toHaveAttribute('aria-label',/Sunday 4 October/);
 await forward.click();await expect(forward).toHaveAttribute('aria-disabled','true');
 await forward.click({force:true});await expect(shown).toHaveAttribute('aria-label',/Monday 5 October/);
 for(let i=0;i<4;i++)await back.click();
 await expect(back).toHaveAttribute('aria-disabled','true');
 await expect(shown).toHaveAttribute('aria-label',/^yesterday, Thursday 1 October/);
});

test('PaperColor weekdays match their dates',async({page})=>{
 await page.goto('/work/papercolor-cal/');
 const labels=await page.locator('.pc-face').evaluateAll(all=>all.map(f=>f.getAttribute('aria-label')));
 expect(labels).toHaveLength(5);
 for(const label of labels){
  const [,weekday,day]=label.match(/, (\w+) (\d+) October 2026/);
  expect(new Date(Date.UTC(2026,9,+day)).toLocaleDateString('en-GB',{weekday:'long',timeZone:'UTC'})).toBe(weekday);
 }
});

test('Daybook slider moves the seven-hour window, the meeting and the countdown',async({page})=>{
 await page.goto('/work/daybook/');
 const slider=page.getByRole('slider',{name:'Move through the day'}),event=title=>page.locator(`.db-event[data-title="${title}"]`);
 await expect(slider).toHaveAttribute('aria-valuetext','14:20, Reading hour, 40 min left');
 await slider.focus();await page.keyboard.press('ArrowRight');
 await expect(slider).toHaveAttribute('aria-valuetext','14:25, Reading hour, 35 min left');
 await expect(event('Reading hour')).toContainText('35 min left');
 await slider.fill('700');
 await expect(page.locator('[data-time]')).toHaveText('11:40');
 await expect(page.locator('[data-window]')).toHaveText('10:00 to 17:00');
 await expect(event('Design review')).toHaveAttribute('data-state','past');
 await expect(event('Lunch break')).toContainText('in 20 min');
 await slider.fill('780');
 await expect(page.locator('.db-event[data-state="current"]')).toHaveCount(0);
 await page.keyboard.press('Home');await expect(page.locator('[data-time]')).toHaveText('08:00');
 await page.keyboard.press('End');await expect(slider).toHaveAttribute('aria-valuetext','18:00, Evening walk in 30 min');
});

test('both pages say what is recreated, rendered or fictional',async({page})=>{
 await page.goto('/work/papercolor-cal/');
 await expect(page.getByText('An illustrative recreation of the calendar’s face.')).toContainText('fictional');
 await expect(page.locator('.case-hero figcaption')).toContainText('actual photo');
 await expect(page.locator('.pc-cradle figcaption')).toContainText('CAD render');
 await page.goto('/work/daybook/');
 await expect(page.getByText('An illustrative recreation of the Home screen.')).toContainText('fictional');
 await expect(page.locator('.case-hero figcaption')).toContainText('3D render');
 await expect(page.locator('main')).toContainText('in daily use');
 await expect(page.locator('main')).toContainText('The source isn’t public yet');
});

test('both demos show a complete default state without JavaScript',async({browser,baseURL})=>{
 const context=await browser.newContext({javaScriptEnabled:false,baseURL}),page=await context.newPage();
 await page.goto('/work/papercolor-cal/');
 await expect(page.locator('.pc-face:visible')).toHaveCount(1);
 await expect(page.getByRole('button',{name:'Forward a day'})).toBeHidden();
 await page.goto('/work/daybook/');
 await expect(page.locator('.db-event[data-state="current"]')).toContainText('40 min left');
 await expect(page.locator('#db-range')).toBeHidden();
 await context.close();
});
