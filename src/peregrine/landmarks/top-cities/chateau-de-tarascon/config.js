// Château de Tarascon, Tarascon. Dimensions and their evidence: docs/3d-top-cities-chateau-de-tarascon.md
export const SPEC = {
  "id": "chateau-de-tarascon",
  "name": "Château de Tarascon",
  "kind": "building",
  "ready": true,
  "origin": [
    4.655028,
    43.806556
  ],
  "height": 41.6,
  "padM": 85,
  "nearM": 800,
  "frontageBearing": 90,
  "terrainPad": {"rings":[[[4.654779,43.8062057],[4.6551525,43.8062057],[4.6552645,43.8064482],[4.6553392,43.8064841],[4.6553392,43.8066818],[4.6551774,43.806556],[4.655028,43.8063763]]],"refs":[[4.655277,43.8064482],[4.6551152,43.8062506]],"datum":"median","featherM":4}
};
export const PALETTES = {
  "light": {
    "stone": "#dbd3c1",
    "trim": "#e4ddcd",
    "rock": "#979184",
    "glass": "#4b4a45",
    "dark": "#3f3b36",
    "deck": "#c0b7a4",
    "tile": "#b98a68",
    "grass": "#93996e"
  },
  "dark": {
    "stone": "#63615c",
    "trim": "#686764",
    "rock": "#474746",
    "glass": "#c99a55",
    "dark": "#1e1d1d",
    "deck": "#5a5a57",
    "tile": "#574437",
    "grass": "#454b3a"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "Fifteenth-century royal castle on the Rhône: a massive pale stone block with two round towers towards the town and a square one over the river, all under one level machicolated terrace, with an inner court and a lower ward behind a curtain wall and three square towers. The river water and the moat are not modelled. The bridge is kept and its town end comes down between its own walls to the kerb of the boulevard, because the map has the street at the level of the moat. Banners, signs and carved court fronts are left out. Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it."
};
