import {readFile,writeFile} from 'node:fs/promises';
import {buildPreview} from './ics-master-preview-export.mjs';
const source=JSON.parse(await readFile(new URL('./ics-master-catalog.json',import.meta.url),'utf8'));
const result=buildPreview(source);
if(!Array.isArray(result.entries)||!Array.isArray(result.sales))throw Error('Invalid export');
for(const group of [result.entries,result.sales]){const names=new Set();for(const e of group){if(!e.name||!e.url.startsWith('https://')||names.has(e.name))throw Error('Invalid or duplicate entry: '+e.name);names.add(e.name)}}
await writeFile(new URL('./ics-master-public-preview.json',import.meta.url),JSON.stringify(result,null,2)+'\n');
console.log('Preview exported:',result.entries.length,'applications,',result.sales.length,'sales links');
