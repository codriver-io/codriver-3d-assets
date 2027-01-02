// Pont de pierre, Bordeaux. Dimensions and their evidence: docs/3d-top-cities-pont-de-pierre-bordeaux.md
export const SPEC = {
  "id": "pont-de-pierre-bordeaux",
  "name": "Pont de pierre",
  "kind": "bridge",
  "ready": true,
  "origin": [
    -0.563,
    44.8385
  ],
  "height": 18.5,
  "padM": 260,
  "nearM": 900,
  "rangeM": 3500,
  "frontageBearing": 50
};
export const PALETTES = {
  "light": {
    "brick": "#b0664c",
    "stone": "#cdc0a3",
    "trim": "#d6ccb4",
    "base": "#8f8468",
    "white": "#e9e4d6",
    "walk": "#a5a097",
    "track": "#a08a70",
    "asphalt": "#696b6b",
    "rail": "#4b4d4e",
    "iron": "#2e3434",
    "lamp": "#f1e6c8"
  },
  "dark": {
    "brick": "#7a4a3b",
    "stone": "#a3906a",
    "trim": "#948a74",
    "base": "#5b523f",
    "white": "#c9c0a6",
    "walk": "#565a5c",
    "track": "#4e463c",
    "asphalt": "#303c47",
    "rail": "#7d8486",
    "iron": "#22282b",
    "lamp": "#ffd894"
  }
};
export const MANIFEST = {
  "elevationDatum": "Local y=0 is the flat map and, on terrain, sea level (absolute-deck policy): deck crown 9.6 m on the flat map, 12.8 m on terrain. Metres, +X east, +Y up, +Z south.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The first bridge of Bordeaux, opened in 1822: seventeen pale stone arches with brick spandrels and white medallions on sixteen round-nosed piers, 487 m long, with black iron parapets and tall candelabra. On the flat map the quays lie at river level, so the deck climbs over the first arches and those stand lower than in reality; on terrain both ends take the height of the quay. The four mooring dolphins of 2004, the inner galleries, the wreath carving and the tram stops are left out. Cityscape: verified. Full 3D world: verified."
};
