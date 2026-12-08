import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const start = html.indexOf('<script>');
const end = html.indexOf('</script>', start);
if (start < 0 || end < 0) throw new Error('Expected one inline application script.');
const source = html.slice(start + '<script>'.length, end);
new vm.Script(source, { filename: 'index.html:inline-script' });

const ids = [...html.matchAll(/id="([^"]+)"/g)].map(match => match[1]);
const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
if (duplicates.length) throw new Error('Duplicate HTML IDs: ' + [...new Set(duplicates)].join(', '));

for (const id of ['rid','mul','add','paste','preview','metrics','stats','rows','backup','restore','health']) {
  if (!ids.includes(id)) throw new Error('Missing required UI element: ' + id);
}
const lower = html.toLowerCase();
for (const phrase of ['not connected', 'not predict', 'historical statistics']) {
  if (!lower.includes(phrase)) throw new Error('Missing limitation label: ' + phrase);
}
console.log('Static checks passed: inline JS syntax, unique HTML IDs, required controls, and limitation labels.');
