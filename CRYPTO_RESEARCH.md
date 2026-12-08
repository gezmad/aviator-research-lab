# Cryptographic Research Module

## What this module does
- Generates local random bytes using the browser Web Crypto API.
- Computes SHA-256 and SHA-512 digests.
- Computes HMAC-SHA-512 for explicitly supplied inputs.
- Checks whether a revealed server seed hashes to a supplied SHA-256 commitment.
- Produces clearly labelled candidate digests for research comparisons.

## What it does not do
- It does not connect to SPRIBE or any casino/game server.
- It does not recover a secret server seed from its SHA-256 hash.
- It does not claim that the candidate concatenation/HMAC schemes are SPRIBE's exact implementation.
- It does not calculate an official crash point or predict future multipliers.

## Correct verification workflow
1. Capture the published commitment for a specific completed round before the seed is revealed.
2. After the round, obtain the revealed server seed from the game's own Provably Fair details.
3. Enter both values in `crypto-lab.html`.
4. A match confirms only that the revealed seed corresponds to that commitment.
5. To verify the final multiplier, the exact official seed-combination, nonce, hash and crash-point rules must also be known and independently validated against multiple completed rounds.

## Security notes
- Use HTTPS (GitHub Pages qualifies) for Web Crypto.
- Do not paste passwords, OTPs, account tokens, or private credentials.
- Treat third-party formula claims as hypotheses until they pass known test vectors and round-by-round verification.
- A local CSPRNG demonstration is not connected to the game's RNG.

## Tests
Run `node --test tests/crypto-lab.test.mjs`.
