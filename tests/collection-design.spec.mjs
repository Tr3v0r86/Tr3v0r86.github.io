import {test,expect} from '@playwright/test';
import {readFile} from 'node:fs/promises';
const {projects}=JSON.parse(await readFile(new URL('../content/projects.json',import.meta.url),'utf8'));
test('work categories filter the catalog and All restores every project',async({page})=>{
 await page.goto('/work/');
 for(const category of ['Objects','Software','Education','Experiments']){await page.getByRole('button',{name:category,exact:true}).click();const visible=page.locator('[data-project]:visible');expect(await visible.count()).toBeGreaterThan(0);expect(await visible.count()).toBeLessThan(projects.length);}
 await page.getByRole('button',{name:'All',exact:true}).click();await expect(page.locator('[data-project]:visible')).toHaveCount(projects.length);
});
test('grid and list keep every project reachable',async({page})=>{
 await page.goto('/work/');for(const mode of ['List','Grid']){await page.getByRole('button',{name:mode,exact:true}).click();await expect(page.locator('[data-entries]')).toHaveAttribute('data-view',mode.toLowerCase());await expect(page.locator('[data-project]:visible')).toHaveCount(projects.length);for(const p of projects)await expect(page.locator(`[data-project="${p.slug}"] a`)).toHaveAttribute('href',`/work/${p.slug}/`);}
});
test('each case offers related work and something different without self links',async({page})=>{
 for(const p of projects){await page.goto(`/work/${p.slug}/`);for(const name of [/Related work/i,/Something different/i]){const heading=page.getByRole('heading',{name});await expect(heading).toBeVisible();const section=heading.locator('..');expect(await section.locator('a[href^="/work/"]').count()).toBeGreaterThan(0);await expect(section.locator(`a[href="/work/${p.slug}/"]`)).toHaveCount(0);}}
});
test('a filtered view has its own address, survives Back and is where "All work" returns to',async({page})=>{
 await page.goto('/work/?filter=education&view=list');const visible=page.locator('[data-project]:visible'),education=projects.filter(p=>p.categories.includes('Education')).length;
 await expect(visible).toHaveCount(education);await expect(page.locator('[data-entries]')).toHaveAttribute('data-view','list');
 await page.locator('[data-project="reggio-projects"] a').click();await expect(page.locator('h1')).toHaveText('Reggio projects');
 await page.goBack();await expect(visible).toHaveCount(education);
 await page.goForward();await page.getByRole('link',{name:'← All work'}).click();await expect(page).toHaveURL(/filter=education/);await expect(visible).toHaveCount(education);
});
