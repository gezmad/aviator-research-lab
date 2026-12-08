# Aviator Research Lab

Offline-first historical results logger and statistics dashboard. This project records completed rounds manually; it does not predict future outcomes or provide betting signals.

## GitHub Pages
1. Open **Settings → Pages**.
2. Under **Build and deployment**, select **Deploy from a branch**.
3. Select branch **main** and folder **/(root)**, then Save.
4. Wait for the Pages URL to appear. Open it in Chrome.
5. Add a few sample records, reload, then test offline mode.

## Features
- Manual round ID and multiplier entry.
- Paste/import lines in `roundID,multiplier` format.
- Duplicate IDs ignored; conflicting values rejected.
- Local browser storage (IndexedDB).
- CSV export and JSON backup/restore.
- Historical threshold frequencies and Wilson 95% intervals.
- Offline app shell through a service worker.

## Limitations
- No automatic live feed is connected.
- Historical statistics describe only the entered sample; they do not predict the next round.
- No official Spribe algorithm verification is implemented.
- No real Android device or public Pages deployment test has been performed.
- Clearing browser site data may erase locally stored rounds. Export backups regularly.
