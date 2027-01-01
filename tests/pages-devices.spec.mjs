import {test,expect} from '@playwright/test';

test('TrevOS bench sets both devices from buttons and from the ring',async({page})=>{
 await page.goto('/work/trevos/');
 const bench=page.locator('[data-trevos-bench]'),ring=page.getByRole('slider',{name:'Dial'});
 await expect(bench).toContainText('simulator captures with invented tasks and events');
 await expect(bench.locator('img[src*="trevos-home"]')).toBeVisible();
 await bench.getByRole('button',{name:'Focus',exact:true}).click();
 await expect(bench.locator('img[src*="trevos-focus"]')).toBeVisible();await expect(bench.locator('img[src*="daybook-focus"]')).toBeVisible();
 await expect(bench.locator('img[src*="trevos-home"]')).toBeHidden();await expect(ring).toHaveAttribute('aria-valuetext','Focus');
 await ring.press('ArrowRight');
 await expect(bench.getByRole('button',{name:'Settings'})).toHaveAttribute('aria-pressed','true');await expect(bench).toContainText('I don’t have a Daybook capture');
 await ring.press('Home');await expect(bench.locator('img[src*="daybook-home-1037"]')).toBeVisible();
 await ring.scrollIntoViewIfNeeded();const box=await ring.boundingBox(),cx=box.x+box.width/2,cy=box.y+box.height/2,r=box.width/2-16;
 await page.mouse.move(cx,cy-r);await page.mouse.down();await page.mouse.move(cx+r*.7,cy-r*.7,{steps:6});await page.mouse.up();
 await expect(ring).toHaveAttribute('aria-valuetext','Calendar');
});

test('Pomodoist dial goes from task to length to focus to break with the keyboard alone',async({page})=>{
 await page.goto('/work/pomodoist/');
 const demo=page.locator('[data-pomo]'),knob=demo.getByRole('slider');
 await knob.press('ArrowRight');await expect(knob).toHaveAttribute('aria-valuetext','Sketch a small idea');
 await knob.press('Enter');await expect(demo).toHaveAttribute('data-state','length');
 await expect(demo.locator('.pm-tasks li:visible')).toHaveText(['Sketch a small idea']);
 await knob.press('ArrowUp');await expect(knob).toHaveAttribute('aria-valuetext','30 minutes');
 await knob.press('Enter');await expect(demo.getByRole('status')).toContainText('a minute passes every second');
 await expect(demo.locator('.pm-big')).toHaveText('28:00',{timeout:4000});
 await demo.getByRole('button',{name:'Pause'}).click();await expect(demo.getByRole('status')).toContainText('Paused');
 const held=await demo.locator('.pm-big').textContent();await page.waitForTimeout(1300);await expect(demo.locator('.pm-big')).toHaveText(held);
 await demo.getByRole('button',{name:'Skip ahead'}).click();await expect(demo).toHaveAttribute('data-state','break');await expect(demo.getByRole('button',{name:'End break'})).toBeFocused();
 await demo.getByRole('button',{name:'End break'}).click();await expect(demo).toHaveAttribute('data-state','pick');
 await expect(demo).toContainText('I redrew the interface for this page');
});

test('Pomodoist timer waits for visitors who ask for less motion',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/work/pomodoist/');
 const demo=page.locator('[data-pomo]');await demo.getByRole('button',{name:'Pick'}).click();await demo.getByRole('button',{name:'Start'}).click();
 await page.waitForTimeout(1300);await expect(demo.locator('.pm-big')).toHaveText('25:00');
 await demo.getByRole('button',{name:'Resume'}).click();await expect(demo.locator('.pm-big')).toHaveText('24:00',{timeout:3000});
});

test('Cal studies mark what fits and stay labelled as illustrations',async({page})=>{
 await page.goto('/work/cal/');const demo=page.locator('[data-cal]');
 await expect(demo.locator('.case-hero figcaption')).toContainText('firmware simulator');await expect(demo.locator('.cal-line .is-in')).toHaveCount(2);
 for(const [name,count] of [['Whole list',5],['Around the edge',5],['Next only',1]]){
  await demo.getByRole('button',{name}).click();await expect(demo.locator('.cal-line .is-in')).toHaveCount(count);
  await expect(demo.locator('figcaption:visible')).toHaveText(`${name} · illustrative study drawn for this page`);
 }
 const corners=demo.getByRole('button',{name:'Show the corners'});await corners.click();await expect(corners).toHaveAttribute('aria-pressed','true');
});

test('ESP32 experiments lead on to TrevOS',async({page})=>{
 await page.goto('/work/esp32-experiments/');
 await page.getByRole('link',{name:/See where this went/}).click();await expect(page.getByRole('heading',{level:1})).toHaveText('TrevOS');
});

test('the device pages show their captures and hide dead controls without JavaScript',async({browser,baseURL})=>{
 const context=await browser.newContext({javaScriptEnabled:false,baseURL}),page=await context.newPage();
 await page.goto('/work/trevos/');for(const part of ['home','focus','cal','settings'])await expect(page.locator(`img[src*="trevos-${part}-"]`)).toBeVisible();
 for(const slug of ['trevos','pomodoist','cal']){await page.goto(`/work/${slug}/`);await expect(page.locator('main button:visible')).toHaveCount(0);await expect(page.locator('.case-hero img')).toBeVisible();}
 await context.close();
});
