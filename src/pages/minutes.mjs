import {renderMinutes} from '../minutes.mjs';
export const render=(p,kit)=>{
 // Small text in these wide drawings stays readable on phones: they scroll sideways instead of shrinking.
 const wide=(m,label,cls)=>kit.figure(m,{cls,sizes:'(max-width: 760px) 900px, 90vw'}).replace('<div class="case-figure-media">',`<div class="case-figure-media" role="region" tabindex="0" aria-label="${label}">`);
 return `<div class="minutes-open">${kit.masthead()}${kit.hero(undefined,{sizes:'(max-width: 480px) 92vw, 448px'})}</div>${kit.intro()}${renderMinutes({image:kit.image,escape:kit.e})}`+
 kit.section({id:'minutes-screen',title:'A screen that only shows status',lede:'It redraws once per event and never during a recording.',cls:'minutes-screens',html:wide(kit.pick('states-status'),'Five screen states, scrolls sideways on small windows','minutes-scroll')})+
 kit.section({id:'minutes-before',title:'Where it started',lede:'The drawing shows the earlier version. The current one has no light, and the cable carries the recordings.',cls:'minutes-before',html:`<div class="minutes-origin">${kit.figure(kit.pick('minutes-sketch'),{sizes:'(max-width: 760px) 92vw, 50vw'})}</div>${wide(kit.pick('anatomy'),'Labelled drawing of the earlier version, scrolls sideways on small windows','minutes-scroll')}`})+kit.rest();
};
