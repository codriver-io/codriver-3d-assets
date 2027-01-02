// Barrière du Trône, Paris. Dimensions and their evidence: docs/3d-top-cities-barriere-du-trone.md
export const SPEC = {
  "id": "barriere-du-trone",
  "name": "Barrière du Trône",
  "kind": "building",
  "ready": true,
  "origin": [
    2.3985,
    48.8479
  ],
  "height": 33.8,
  "padM": 12,
  "nearM": 700,
  "frontageBearing": 7.9,
  "centre": [
    -3,
    -28
  ],
  "axisDeg": 7.9
};
export const PALETTES = {
  "light": {
    "stone": "#d4c49e",
    "trim": "#dccfaf",
    "niche": "#b3a482",
    "copper": "#7fa28d",
    "iron": "#3f4442",
    "zinc": "#8f999c",
    "shade": "#6a6558",
    "bars": "#4c5052",
    "glass": "#56636b",
    "lit": "#5b6870",
    "void": "#3b3f42"
  },
  "dark": {
    "stone": "#756a54",
    "trim": "#79705d",
    "niche": "#625945",
    "copper": "#46574b",
    "iron": "#232523",
    "zinc": "#4f5353",
    "shade": "#3a372f",
    "bars": "#6f5c3b",
    "glass": "#2c343b",
    "lit": "#e0a95c",
    "void": "#1d2024"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The old toll gate of Paris at the end of cours de Vincennes, near place de la Nation (Claude-Nicolas Ledoux, 1787): two tall fluted columns on cross-shaped guard houses, topped in 1845 with statues of Philippe Auguste and Saint Louis, and two cubic toll houses with deep arched niches. The carved trophies and winged figures on the lower drums are simplified. The columns are too slender for the LiDAR grid to read their tops, so their height follows the published 28 m and photographs. Cityscape: verified. Full 3D world: verified."
};
