import {test,expect} from '@playwright/test';
import {readFile} from 'node:fs/promises';
import {curated} from '../src/curation.mjs';
const {projects}=JSON.parse(await readFile(new URL('../content/projects.json',import.meta.url),'utf8'));
const order=curated(projects).map(p=>p.slug);
test('curation stays fixed across visits and the complete catalog stays discoverable',async({browser})=>{
 let previous;
 for(let i=0;i<3;i++){const context=await browser.newContext();const page=await context.newPage();await page.goto('http://127.0.0.1:4173/');const home=await page.locator('[data-project]').evaluateAll(nodes=>nodes.map(n=>n.dataset.project));expect([...home].sort()).toEqual(projects.filter(p=>p.featured).map(p=>p.slug).sort());if(previous)expect(home).toEqual(previous);previous=home;await expect(page.locator('.carousel-controls, .project-picker')).toHaveCount(0);await page.goto('http://127.0.0.1:4173/work/');expect(await page.locator('[data-project]').evaluateAll(nodes=>nodes.map(n=>n.dataset.project))).toEqual(order);await context.close();}
});
