import {renderBrainV7} from '../brain-v7.mjs';
import {renderBrainEvolution} from '../brain-evolution.mjs';

export const render=(p,kit)=>kit.masthead()+kit.split()+renderBrainV7({image:kit.image,escape:kit.e})+renderBrainEvolution()+kit.rest('A closer look at the builder');
