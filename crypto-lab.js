/* Independent cryptographic utilities for research. These functions do NOT reproduce SPRIBE's undisclosed crash-point formula. */
const encoder = new TextEncoder();

function toHex(bytes) {
  return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function requireWebCrypto() {
  if (!globalThis.crypto?.subtle || !globalThis.crypto?.getRandomValues) {
    throw new Error("Web Crypto is unavailable. Use HTTPS or a modern browser.");
  }
  return globalThis.crypto;
}

export async function sha256Hex(text) {
  const crypto = requireWebCrypto();
  return toHex(await crypto.subtle.digest("SHA-256", encoder.encode(String(text))));
}

export async function sha512Hex(text) {
  const crypto = requireWebCrypto();
  return toHex(await crypto.subtle.digest("SHA-512", encoder.encode(String(text))));
}

export async function hmacSha512Hex(keyText, messageText) {
  const crypto = requireWebCrypto();
  const key = await crypto.subtle.importKey(
    "raw", encoder.encode(String(keyText)), { name: "HMAC", hash: "SHA-512" }, false, ["sign"]
  );
  return toHex(await crypto.subtle.sign("HMAC", key, encoder.encode(String(messageText))));
}

export async function verifySha256Commitment(serverSeed, publishedHash) {
  const expected = String(publishedHash).trim().toLowerCase();
  if (!/^[0-9a-f]{64}$/.test(expected)) {
    throw new Error("Published SHA-256 hash must contain exactly 64 hexadecimal characters.");
  }
  const actual = await sha256Hex(serverSeed);
  return { valid: actual === expected, actual, expected };
}

/* Local CSPRNG demonstration only. This is not connected to the game server. */
export function generateLocalSeed(byteLength = 32) {
  const crypto = requireWebCrypto();
  if (!Number.isInteger(byteLength) || byteLength < 16 || byteLength > 64) {
    throw new Error("Seed length must be an integer from 16 to 64 bytes.");
  }
  const bytes = crypto.getRandomValues(new Uint8Array(byteLength));
  return toHex(bytes);
}

/* Candidate digests help compare documented hypotheses. Neither is asserted to be SPRIBE's formula. */
export async function researchDigestCandidates({ serverSeed, clientSeeds = [], nonce = "" }) {
  const joined = clientSeeds.map(String).join("");
  const payload = joined + String(nonce);
  return {
    sha512_server_prefix: await sha512Hex(String(serverSeed) + payload),
    sha512_server_suffix: await sha512Hex(payload + String(serverSeed)),
    hmac_sha512_server_key: await hmacSha512Hex(String(serverSeed), payload)
  };
}
