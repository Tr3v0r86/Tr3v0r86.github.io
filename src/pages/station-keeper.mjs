// Station Keeper, a concept. Its text, drawings and playable scanner live in src/dial-*.mjs.
import {renderDialBody} from '../dial-page.mjs';
export const styles=['dial.css','dial-demo.css'],scripts=['dial.js'];
export const render=(p,{e,image})=>renderDialBody(p,{escape:e,image});
