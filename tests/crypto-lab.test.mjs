import test from 'node:test';
import assert from 'node:assert/strict';
import { webcrypto } from 'node:crypto';
import { sha256Hex, sha512Hex, hmacSha512Hex, verifySha256Commitment, generateLocalSeed, researchDigestCandidates } from '../crypto-lab.js';

globalThis.crypto = webcrypto;

test('SHA-256 matches the standard abc test vector', async () => {
  assert.equal(await sha256Hex('abc'), 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
});

test('SHA-512 matches the standard abc test vector', async () => {
  assert.equal(await sha512Hex('abc'), 'ddaf35a193617abacc417349ae20413112e6fa4e89a97ea20a9eeee64b55d39a2192992a274fc1a836ba3c23a3feebbd454d4423643ce80e2a9ac94fa54ca49f');
});

test('HMAC-SHA512 produces a 128-character hex digest', async () => {
  assert.match(await hmacSha512Hex('key', 'message'), /^[0-9a-f]{128}$/);
});

test('commitment verification accepts matching seed and rejects mismatch', async () => {
  const hash = await sha256Hex('revealed-seed');
  assert.equal((await verifySha256Commitment('revealed-seed', hash)).valid, true);
  assert.equal((await verifySha256Commitment('wrong-seed', hash)).valid, false);
});

test('commitment rejects malformed hash', async () => {
  await assert.rejects(() => verifySha256Commitment('seed', 'not-a-hash'), /64 hexadecimal/);
});

test('local seed is 64 hex chars and generated values differ', () => {
  const a = generateLocalSeed();
  const b = generateLocalSeed();
  assert.match(a, /^[0-9a-f]{64}$/);
  assert.notEqual(a, b);
});

test('candidate digest helper returns labelled exploratory digests', async () => {
  const r = await researchDigestCandidates({serverSeed:'s',clientSeeds:['a','b','c'],nonce:7});
  assert.deepEqual(Object.keys(r), ['sha512_server_prefix','sha512_server_suffix','hmac_sha512_server_key']);
  assert.ok(Object.values(r).every(v => /^[0-9a-f]{128}$/.test(v)));
});
