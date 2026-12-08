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

for (const id of ['roundId','multiplier','addRound','bulk','order','importBulk','count','mean','median','range','thresholds','distribution','history','exportCsv','exportJson','restoreFile','deleteAll','researchPanel','researchReport']) {
  if (!ids.includes(id)) throw new Error('Missing dashboard element: ' + id);
}
for (const phrase of ['past multipliers cannot reveal the next hidden result', 'no live feed', 'does not connect to spribe']) {
  if (!html.toLowerCase().includes(phrase)) throw new Error('Missing safety/limitation label: ' + phrase);
}
for (const feature of ['localStorage', 'parseBulk', 'exportCsv', 'exportJson', 'restoreFile', 'data-remove']) {
  if (!html.includes(feature)) throw new Error('Missing expected app feature: ' + feature);
}
if (!html.includes('crypto-lab.html')) throw new Error('Missing link to the cryptographic research lab.');
const cryptoModule = await import('../crypto-lab.js');
const { webcrypto } = await import('node:crypto');
globalThis.crypto ??= webcrypto;
if (await cryptoModule.sha256Hex('abc') !== 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad') {
  throw new Error('SHA-256 known-answer test failed.');
}
const commitment = await cryptoModule.sha256Hex('seed-check');
if (!(await cryptoModule.verifySha256Commitment('seed-check', commitment)).valid) {
  throw new Error('SHA-256 commitment verification test failed.');
}
if (!html.includes('function renderResearch()') || !html.includes('Recent comparison:') || !html.includes('10x+ gap:')) throw new Error('Missing automatic research report logic.');
console.log('Checks passed: dashboard syntax, research report, required controls, storage/export features, no-prediction disclosure, and SHA-256 verification.');
