import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const scripts=[...html.matchAll(/<script[^>]*>([\\s\\S]*?)<\\/script>/gi)];
if(scripts.length!==1) throw new Error('Expected exactly one inline application script.');
new vm.Script(scripts[0][1],{filename:'index.html:inline-script'});
const ids=[...html.matchAll(/\\bid="([^"]+)"/g)].map(m=>m[1]);
const duplicates=ids.filter((id,i)=>ids.indexOf(id)!==i);
if(duplicates.length) throw new Error('Duplicate HTML IDs: '+[...new Set(duplicates)].join(', '));
for(const required of ['rid','mul','add','paste','preview','metrics','stats','rows','backup','restore','health']) {
  if(!ids.includes(required)) throw new Error('Missing required element id: '+required);
}
for(const phrase of ['NOT CONNECTED','not forecasts','not predictions']) {
  if(!html.toLowerCase().includes(phrase.toLowerCase())) throw new Error('Missing safety/limitation label: '+phrase);
}
console.log('Static checks passed: inline JS parses; HTML IDs are unique; required UI and limitation labels exist.');
