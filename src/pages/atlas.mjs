import {renderAtlas} from '../atlas-page.mjs';

// Every gallery picture is placed inside the walk-through, so there is no gallery at the end.
export const render=(p,kit)=>kit.masthead()+`<section class="atlas-open" aria-label="About the project">${kit.hero()}<div class="atlas-open-text">${kit.story()}${kit.facts()}</div></section>`+renderAtlas(p,{image:kit.image,escape:kit.e});
