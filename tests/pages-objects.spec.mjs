import {test,expect} from '@playwright/test';

test('Turnkeep finds a part in the illustration, and the same button shows the whole case again',async({page})=>{
 await page.goto('/work/turnkeep/');
 const dice=page.getByRole('button',{name:'Dice'}),tray=page.getByRole('button',{name:'Tray'}),shape=page.locator('[data-shape="dice"]');
 await dice.focus();await page.keyboard.press('Enter');
 await expect(dice).toHaveAttribute('aria-pressed','true');await expect(shape).toHaveClass(/is-active/);
 await expect(page.locator('#tk-note-dice')).toBeVisible();await expect(page.locator('#tk-note-tray')).toBeHidden();
 await tray.click();
 await expect(dice).toHaveAttribute('aria-pressed','false');await expect(page.locator('#tk-note-tray')).toBeVisible();
 await tray.click();
 await expect(page.locator('.tk-marks .is-active')).toHaveCount(0);await expect(page.locator('.tk-hint')).toBeVisible();
});

test('Turnkeep keeps its CAD and simulator labels, and the outlines stay on the illustration',async({page})=>{
 for(const width of [390,820,1440,2560]){
  await page.setViewportSize({width,height:900});await page.goto('/work/turnkeep/');
  const [photo,marks]=await Promise.all(['.tk-art img','.tk-marks'].map(s=>page.locator(s).boundingBox()));
  for(const side of ['x','y','width','height'])expect(Math.abs(photo[side]-marks[side]),`${side} at ${width}`).toBeLessThan(1.5);
 }
 await expect(page.locator('.tk-cad figcaption')).toContainText(['CAD model','CAD model','CAD model']);
 await expect(page.locator('.tk-screens .tk-head')).toContainText('firmware simulator');await expect(page.locator('.tk-receiving figcaption')).toContainText('firmware simulator');
 await expect(page.locator('.tk-art figcaption')).toContainText('Illustration');await expect(page.locator('.case-hero figcaption')).toContainText('Version 1');await expect(page.locator('.tk-first figcaption')).toContainText('Version 1');
});

test('Pocketframe viewer changes view by keyboard, turns by button and lets the page scroll',async({page})=>{
 await page.goto('/work/pocketframe/');
 await page.waitForFunction(()=>window.pocketframeCad?.ready);
 const stage=page.locator('#cad-stage'),canvas=stage.locator('canvas'),status=page.locator('#cad-status');
 await expect(stage).toHaveClass(/is-ready/);
 const picture=()=>canvas.evaluate(c=>c.toDataURL());
 const exploded=page.getByRole('button',{name:'Exploded'});
 await exploded.focus();await page.keyboard.press('Enter');
 await expect(exploded).toHaveAttribute('aria-pressed','true');await expect(status).toContainText('Exploded view');
 await page.getByRole('button',{name:'See inside'}).click();await expect(status).toContainText('not verified fit');
 const start=await picture();
 for(const name of ['Turn left','Turn right','Move closer','Move away']){
  const before=await picture();await page.getByRole('button',{name}).click();expect(await picture(),name).not.toBe(before);
 }
 await page.getByRole('button',{name:'Reset view'}).click();expect(await picture()).toBe(start);
 await canvas.hover();await page.mouse.wheel(0,300);
 await expect.poll(()=>page.evaluate(()=>scrollY)).toBeGreaterThan(100);
 expect(await picture()).toBe(start);
 expect(await canvas.evaluate(c=>getComputedStyle(c).touchAction)).toBe('pan-y');
});

test('Pocketframe screen mockup saves one frame per press and refresh never takes another',async({page})=>{
 await page.goto('/work/pocketframe/');
 const status=page.locator('.pf-screen-status'),take=page.getByRole('button',{name:'A · Take photo'}),refresh=page.getByRole('button',{name:'B · Refresh'});
 await expect(status).toHaveText('No photos · A: capture');
 await take.click();await expect(status).toHaveText('Saved · 001');
 await refresh.click();await expect(status).toHaveText('Latest · 001');
 await take.focus();await page.keyboard.press('Enter');await expect(status).toHaveText('Saved · 002');await expect(take).toBeFocused();
 await expect(page.locator('.pf-demo')).toContainText('Interactive screen mockup. No device is connected.');
});

test('Pocketframe keeps its credits, disclosures and downloads',async({page,request,baseURL})=>{
 await page.goto('/work/pocketframe/');
 await expect(page.getByRole('link',{name:'Photo: xiaolaba'})).toHaveAttribute('href',/github\.com\/xiaolaba/);
 await expect(page.getByRole('link',{name:'Photo: M5Stack'})).toHaveAttribute('href',/docs\.m5stack\.com/);
 await expect(page.locator('.pf-concept figcaption')).toContainText('AI-generated concept');
 await expect(page.locator('.pf-concept details')).toContainText('used with permission');
 for(const name of ['Editable CAD','Shell STL','Lid STL']){
  const href=await page.getByRole('link',{name}).getAttribute('href');
  expect((await request.get(new URL(href,new URL('/work/pocketframe/',baseURL)).href)).status(),name).toBe(200);
 }
});

test('both pages read fully without JavaScript, and the viewer falls back to a still without WebGL',async({browser,baseURL})=>{
 const plain=await browser.newContext({javaScriptEnabled:false,baseURL}),page=await plain.newPage();
 await page.goto('/work/turnkeep/');
 for(const note of await page.locator('.tk-part p').all())await expect(note).toBeVisible();
 await expect(page.locator('.tk-case button:visible')).toHaveCount(0);
 await page.goto('/work/pocketframe/');
 await expect(page.locator('#cad-stage img')).toBeVisible();await expect(page.locator('main button:visible')).toHaveCount(0);
 await expect(page.locator('.pf-sample')).toBeVisible();
 await plain.close();
 const noGl=await browser.newContext({baseURL}),still=await noGl.newPage();
 await still.addInitScript(()=>{HTMLCanvasElement.prototype.getContext=()=>null;});
 await still.goto('/work/pocketframe/');
 await expect(still.locator('#cad-status')).toContainText('Static CAD view');await expect(still.locator('#cad-stage img')).toBeVisible();
 await expect(still.getByRole('button',{name:'Exploded'})).toBeDisabled();
 await noGl.close();
});
