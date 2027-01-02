// Chapelle de la Sorbonne, Paris. Dimensions and their evidence: docs/3d-top-cities-chapelle-de-la-sorbonne.md
export const SPEC = {
  "id": "chapelle-de-la-sorbonne",
  "name": "Chapelle de la Sorbonne",
  "kind": "building",
  "ready": true,
  "origin": [
    2.34285,
    48.8485
  ],
  "height": 52.1,
  "padM": 16,
  "nearM": 650,
  "frontageBearing": 288,
  "centre": [
    25,
    7.3
  ],
  "axisDeg": -72
};
export const PALETTES = {
  "light": {
    "stone": "#cfc3a8",
    "trim": "#ddd3bb",
    "relief": "#c0b498",
    "shade": "#857a66",
    "slate": "#5f6872",
    "lead": "#87919a",
    "door": "#5b4634",
    "dial": "#33506e",
    "hand": "#d9b75c",
    "gold": "#c9a24a",
    "glass": "#56636b",
    "lit": "#5b6870",
    "void": "#3b3f42"
  },
  "dark": {
    "stone": "#726959",
    "trim": "#7a7263",
    "relief": "#6a6151",
    "shade": "#494236",
    "slate": "#34383c",
    "lead": "#4a4e52",
    "door": "#32261c",
    "dial": "#2b4058",
    "hand": "#c9a24a",
    "gold": "#6f5727",
    "glass": "#2c343b",
    "lit": "#e0a95c",
    "void": "#1d2024"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The domed chapel of the Sorbonne (Jacques Lemercier, 1635–1642), built for Cardinal Richelieu: a two-storey front of columns and pilasters with a clock, a ribbed slate dome with a lantern, four small corner lanterns, and a temple porch on the college court. Capitals, coats of arms and the clock ornament are simplified. The college buildings that touch the chapel stay with the base map. Cityscape: verified. Full 3D world: verified."
};
