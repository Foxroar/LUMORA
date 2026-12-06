# Lumora V0 release gate
Status: implementation exists; test execution unverified. Do not publish or merge on the basis of this checklist alone.

## Required verification
- Run node --check observatory/mnemosyne/app.mjs and node --test observatory/mnemosyne/*.test.mjs.
- Serve prototype over localhost HTTP; test Chromium and mobile Safari.
- Capture two notes with shared tags, accept Aurelia hypothesis, create Ideara synthesis, edit, reload, export/import, restore snapshot, delete and purge history.
- Verify invalid import and quota failures leave existing persisted state unchanged.
- Open two tabs, save in one, confirm stale tab refuses writes; simultaneous writes are not guaranteed atomic with localStorage.
- Verify legacy migration, keyboard navigation, touch targets, no unexpected network requests, safe rendering of imported text.
- Confirm purge removes application recovery history, not external backups or forensic copies.
- Record actual pass/fail evidence and fix defects before release.

## Boundaries
Local non-sensitive prototype only. No encrypted storage, cloud sync, generative AI or paid services. Current workspace export excludes recovery history. Keep the existing Autonomia production application unchanged.
