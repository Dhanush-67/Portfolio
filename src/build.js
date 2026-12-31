import {writeFileSync} from 'node:fs';
import {render} from './render.js';
writeFileSync(new URL('../public/index.html',import.meta.url),render());
