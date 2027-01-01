// Editorial rules for the collection. The choices themselves live with each project in
// content/projects.json (tier, layout, categories, related), so adding a project never touches this file.
export const tiers=['Signature','Selected','Workbench'];
export const layouts=['object','digital','investigation','world'];
export const kinds=['Objects','Software','Education','Experiments'];
export const signatureLimit=8;

export const tier=p=>p.tier;
export const categories=p=>[...p.categories];

// Signature, then Selected, then Workbench; `order` decides the place within each tier.
export const curated=projects=>[...projects].sort((a,b)=>tiers.indexOf(a.tier)-tiers.indexOf(b.tier)||a.order-b.order);

// [related work, something different]. The catalogue check guarantees that both exist.
export const related=(p,projects)=>p.related.map(slug=>projects.find(item=>item.slug===slug)).filter(Boolean);

// The build gate. Anything unknown, missing or pointing nowhere stops the release.
export function checkCuration(projects,fail){
 const slugs=new Set(projects.map(p=>p.slug));
 for(const p of projects){
  const ctx=p.slug;
  if(!tiers.includes(p.tier))fail(ctx+'.tier','must be Signature, Selected or Workbench');
  if(!layouts.includes(p.layout))fail(ctx+'.layout','must be object, digital, investigation or world');
  if(!Array.isArray(p.categories)||!p.categories.length||new Set(p.categories).size!==p.categories.length||p.categories.some(k=>!kinds.includes(k)))fail(ctx+'.categories','one or more of Objects, Software, Education, Experiments, without repeats');
  if(!Array.isArray(p.related)||p.related.length!==2||p.related[0]===p.related[1])fail(ctx+'.related','exactly two different projects: related work, then something different');
  for(const slug of p.related)if(slug===p.slug||!slugs.has(slug))fail(ctx+'.related',`invalid related project: ${slug}`);
 }
 if(projects.filter(p=>p.tier==='Signature').length>signatureLimit)fail('catalog',`maximum ${signatureLimit} Signature projects; move one before adding another`);
}
