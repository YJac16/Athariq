# Athariq Hub — Art Slots

- **The Path You Choose hub card** (`data-asset-slot="path-hub-card"` in `data/games.js`): filled with the approved v2 art at `public/path-card.webp` (960×540). `titleImage: '/path-card.webp'`; the typographic placeholder is no longer rendered.
- **Echoes of the Last Light hub card** (`data-asset-slot="echoes-hub-card"`): filled with the approved v2 art at `public/echoes-hub-card.webp` (1024×1024, same art as Echoes `start`), replacing the watermarked `/Echoes of the Last Light Title.jpg`.

Both files are committed as base64 in `assets-b64/` and decoded into `public/` by `scripts/prepare-assets.mjs` (runs as `prebuild`).
