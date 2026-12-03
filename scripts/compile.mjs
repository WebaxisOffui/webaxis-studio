import {readFile, writeFile} from 'node:fs/promises';
const read=(p, enc='utf8')=>readFile(new URL('../'+p,import.meta.url),enc);
const [data,site,css,js,img]=await Promise.all([read('src/services.mjs'),read('src/site.mjs'),read('src/site.css'),read('src/client.js'),read('assets/sculpture.jpg','base64')]);
await writeFile(new URL('../worker/index.js',import.meta.url),[data.replace('export const','const'),'const CSS='+JSON.stringify(css)+';','const JS='+JSON.stringify(js)+';','const ART='+JSON.stringify(img)+';',site.replace("import {services} from './services.mjs';",'')].join('\n'));
