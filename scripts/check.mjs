import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const start = html.indexOf('<script>');
const end = html.indexOf('</script>', start);
if (start < 0 || end < 0) throw new Error('Expected one inline application script.');
new vm.Script(html.slice(start + '<script>'.length, end), { filename: 'index.html:inline-script' });

const ids = [...html.matchAll(/id="([^"]+)"/g)].map(match => match[1]);
const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
if (duplicates.length) throw new Error('Duplicate HTML IDs: ' + [...new Set(duplicates)].join(', '));

for (const id of ['r1','r2','r3','check','output','detail']) {
  if (!ids.includes(id)) throw new Error('Missing required UI element: ' + id);
}
for (const phrase of ['next round: unpredictable', 'cannot reveal the next result', 'will not invent a multiplier']) {
  if (!html.toLowerCase().includes(phrase)) throw new Error('Missing safety/limitation label: ' + phrase);
}
console.log('Static checks passed: inline JS syntax, unique IDs, 3 inputs, output control, and no-prediction disclosure.');
