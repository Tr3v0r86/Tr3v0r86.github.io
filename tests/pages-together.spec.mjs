import {test,expect} from '@playwright/test';

const board=page=>page.locator('[data-board] li').evaluateAll(items=>items.map(li=>{const [played,rested]=[...li.querySelectorAll('b')].map(b=>+b.textContent);return {name:li.querySelector('strong').textContent,played,rested,on:li.classList.contains('is-on')};}));
const spread=rows=>{const n=rows.map(r=>r.rested);return Math.max(...n)-Math.min(...n);};

test('Padlano sample: seven players fill one court and everyone is level after seven rounds',async({page})=>{
 await page.goto('/work/padlano/');
 await expect(page.locator('.pd-note')).toContainText('It isn’t the app’s own rotation');
 for(let round=1;round<=7;round++){
  await expect(page.locator('[data-round]')).toHaveText(String(round));
  const rows=await board(page);expect(rows.filter(r=>r.on)).toHaveLength(4);expect(spread(rows)).toBeLessThanOrEqual(1);
  await expect(page.locator('[data-bench] li')).toHaveCount(3);await expect(page.locator('[data-empty]')).toHaveText('Empty. Needs one more player.');
  if(round<7)await page.getByRole('button',{name:'Next round'}).click();
 }
 await expect(page.locator('[data-status]')).toHaveText('Everyone has played 4 and rested 3.');
});

test('Padlano sample: an eighth player opens the second court and plays straight away',async({page})=>{
 await page.goto('/work/padlano/');
 await page.getByRole('button',{name:'Next round'}).click();
 await page.getByRole('button',{name:'Add a latecomer'}).click();
 await expect(page.locator('[data-status]')).toHaveText('Hana has arrived and plays in round 3.');
 await page.getByRole('button',{name:'Next round'}).focus();await page.keyboard.press('Enter');
 expect((await board(page)).filter(r=>r.on)).toHaveLength(8);await expect(page.locator('[data-bench]')).toContainText('Nobody');
});

test('Padlano sample: rests stay within one for every size, with and without latecomers',async({page})=>{
 await page.goto('/work/padlano/');
 for(const courts of [1,2])for(const size of [5,6,7,8,9]){
  await page.locator(`[data-courts="${courts}"]`).click();await page.locator(`[data-players="${size}"]`).click();
  await expect(page.locator('[data-round]')).toHaveText('1');
  for(let i=0;i<10;i++){
   if(i===4)await page.locator('[data-late]').click();
   await page.locator('[data-next]').click();
   const rows=await board(page),on=4*Math.min(courts,Math.floor(rows.length/4));
   expect(rows.filter(r=>r.on)).toHaveLength(on);expect(spread(rows.slice(0,size)),`${size} players, ${courts} courts`).toBeLessThanOrEqual(1);
   if(i===4)expect(rows.at(-1).on).toBe(true);
  }
 }
});

test('Padlano keeps the puck apart from the app and links to the live app',async({page})=>{
 await page.goto('/work/padlano/');
 await expect(page.locator('.pd-puck')).toContainText('Related experiment');await expect(page.locator('.pd-puck img')).toHaveCount(2);
 await expect(page.getByRole('link',{name:'Use Padlano'}).first()).toHaveAttribute('href','https://padlano.com/');
});

test('Trips map selects stops, keeps visits and says what is fictional',async({page})=>{
 await page.goto('/work/trips/');
 const map=page.getByRole('navigation',{name:'Stops on the map'});
 await expect(page.locator('.tr-journey')).toContainText('These three are fictional');
 await expect(page.locator('#stop-village .tr-detail')).toBeHidden();
 await map.getByRole('link',{name:'The village'}).focus();await page.keyboard.press('Enter');
 await expect(page.locator('#stop-village .tr-detail')).toBeVisible();await expect(page.locator('#stop-orchard .tr-detail')).toBeHidden();
 await page.getByRole('button',{name:'Mark as visited'}).click();
 await expect(page.locator('.tr-foot [data-status]')).toHaveText('Stop 2 of 3. 1 visited.');
 await page.getByRole('button',{name:'Next stop'}).click();await page.getByRole('button',{name:'Back to the first stop'}).click();
 await expect(map.getByRole('link',{name:'The orchard'})).toHaveAttribute('aria-current','true');
 await expect(page.locator('main img[src*="trips-detail"]')).toHaveCount(1);
 await expect(page.locator('.case-hero img')).toHaveAttribute('src',/trips-mobile-guide/);
 await expect(page.locator('.tr-concept')).toContainText('fictional data');
});

test('both pages show a complete first state without JavaScript',async({browser,baseURL})=>{
 const context=await browser.newContext({javaScriptEnabled:false,baseURL}),page=await context.newPage();
 await page.goto('/work/padlano/');
 const still=await board(page);await expect(page.locator('[data-bench] li')).toHaveText(['Eli','Fay','Gus']);await expect(page.getByRole('button',{name:'Next round'})).toBeHidden();
 await page.goto('/work/trips/');await expect(page.locator('.tr-detail:visible')).toHaveCount(3);await expect(page.getByRole('button',{name:'Mark as visited'})).toHaveCount(0);
 await context.close();
 const live=await browser.newPage({baseURL});await live.goto('/work/padlano/');expect(await board(live)).toEqual(still);await live.close();
});
