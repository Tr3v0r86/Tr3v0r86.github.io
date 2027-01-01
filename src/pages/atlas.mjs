import {renderAtlas} from '../atlas-page.mjs';

// Every gallery picture is placed inside the walk-through, so there is no gallery at the end.
export const render=(p,kit)=>kit.masthead()+kit.hero()+kit.intro()+renderAtlas(p,{image:kit.image,escape:kit.e});
