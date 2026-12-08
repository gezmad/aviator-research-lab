# Aviator Research Lab

An offline-ready browser app for recording completed rounds and exploring descriptive historical statistics. It is a logger/research tool, not a predictor.

## Use it
1. Open the GitHub Pages URL over HTTPS.
2. Add a single multiplier, or paste many multipliers separated by commas/new lines.
3. Choose whether the pasted list is newest-first or oldest-first.
4. Round IDs are optional. If supplied, duplicate IDs are skipped.
5. Data is saved in the current browser profile.

## Features
- Add a single completed round with an optional round ID.
- Bulk paste values such as `1.19x, 3.67x, 4.03x` or rows such as `3241093,1.42`.
- Newest-first or oldest-first import ordering.
- Local browser storage; no account or server connection.
- Average, median, minimum/maximum, threshold frequencies, and multiplier distribution.
- Automatic Roman Urdu research report: below-2x frequency, 10x+/50x+ frequency, current and longest low/high streaks, historical gaps between 10x+ rounds, and recent-vs-prior 20-round comparison.
- Remove individual records.
- CSV export and JSON backup/restore.
- Offline app shell after the first successful online load.
- Separate cryptographic research page for SHA-256 commitment checks and generic SHA/HMAC experiments.

## Cryptographic research
The crypto page can check whether a revealed server seed matches a supplied SHA-256 commitment. Generic digest candidates are research hypotheses only; they are not asserted to be the official SPRIBE formula.

## Important limitations
- No live Aviator/SPRIBE feed or private server connection is integrated.
- No official crash-point formula or full Provably Fair result verifier is implemented.
- A published commitment cannot be reversed to reveal a secret future seed.
- Historical frequencies and streaks do not reliably predict the next hidden multiplier and are not betting signals.
- All round history is stored locally in the browser. Export a JSON backup before clearing site data or changing devices.
- The app has passed its automated GitHub Actions checks. Real-device behavior should still be tested on the user's Android browser.

## Developer checks
- `node scripts/check.mjs`
- `node --test tests/*.test.mjs`
