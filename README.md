# Aviator Research Lab

Offline-first browser app for recording **completed** Aviator rounds and inspecting the saved sample. It is a historical logger, not a predictor.

## Features
- Manual round ID and multiplier entry.
- Paste multiple `roundID,multiplier` rows.
- Duplicate IDs are ignored; conflicting values for an existing ID are rejected.
- Local IndexedDB persistence.
- CSV export and JSON backup/merge-restore.
- Threshold hit counts, observed percentages, and 95% Wilson intervals.
- Offline app shell through a service worker (after the first successful online load).

## Publish with GitHub Pages
1. Open **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. The workflow in `.github/workflows/pages.yml` will deploy the root folder after a push to `main`.
4. Open the Pages URL shown in Settings → Pages over HTTPS.
5. Test saving a sample round, reload, export a backup, and then test offline mode.

## Cryptographic research lab
- Open `crypto-lab.html` to verify a revealed server seed against a published SHA-256 commitment.
- Includes browser Web Crypto SHA-256, SHA-512, HMAC-SHA-512, and a local CSPRNG demonstration.
- Candidate digest constructions are explicitly exploratory; the exact SPRIBE hash-to-multiplier algorithm is not claimed or assumed.
- Run `node --test tests/crypto-lab.test.mjs` for cryptographic test vectors.

## Important limitations
- **No live results feed is connected.** Rounds must be entered or pasted by the user.
- No official Spribe algorithm / Provably Fair verification is implemented.
- Historical frequencies and streaks cannot predict the next hidden round and are not betting signals.
- GitHub Actions static check and GitHub Pages deployment completed successfully for the current published revision. Real Android-device behavior and live gameplay-feed integration have not been tested.
- Local data is stored in that browser profile. Clearing site data can erase it; export backups regularly.
- This compact repository app is not the separate multi-page Claude project and does not include its four-model backtester, conditional-frequency engine, encrypted backup system, or full verifier.
