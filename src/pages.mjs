// Finds the project-specific pages. src/pages/<slug>.mjs is optional: without one a project gets the
// standard composition for its `layout`. <slug>.css and <slug>.js beside it load on that page only.
//
// A page module exports `render(p, kit)` and returns the inside of <main> between the top line and the
// related work. See src/case-kit.mjs for the parts in `kit`. It may also export:
//   fullPage = true   the returned HTML already contains its own <main>, top line and h1
//   styles, scripts   extra file names from src/ to load, for pages whose assets live there
import {readdir} from 'node:fs/promises';

const folder=new URL('./pages/',import.meta.url);
export const pageFiles=await readdir(folder);
// PAGES=slug,slug limits loading while several people edit pages at once. Releases never set it.
const only=process.env.PAGES?.split(',');
const modules=new Map(await Promise.all(pageFiles.filter(f=>f.endsWith('.mjs')).map(f=>f.slice(0,-4)).filter(slug=>!only||only.includes(slug)).map(async slug=>[slug,await import(new URL(slug+'.mjs',folder))])));

export const pageFor=slug=>modules.get(slug);
export const pageSlugs=()=>[...modules.keys()];
export function pageAssets(slug){
 const page=modules.get(slug),own=ext=>pageFiles.includes(slug+ext)?[slug+ext]:[];
 return {styles:[...(page?.styles||[]),...own('.css')],scripts:[...(page?.scripts||[]),...own('.js')]};
}
