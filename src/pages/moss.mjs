// Moss keeps its own illustrated world inside the shared frame. Its markup, styles and script live in src/.
import {renderMossBody} from '../moss-page.mjs';
export const styles=['moss.css'],scripts=['moss.js'];
export const render=(p,kit)=>renderMossBody(p,kit);
