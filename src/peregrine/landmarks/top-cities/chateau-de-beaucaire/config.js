// Château de Beaucaire, Beaucaire. Dimensions and their evidence: docs/3d-top-cities-chateau-de-beaucaire.md
export const SPEC = {
  "id": "chateau-de-beaucaire",
  "name": "Château de Beaucaire",
  "kind": "building",
  "ready": true,
  "origin": [
    4.645085,
    43.809752
  ],
  "height": 63,
  "padM": 125,
  "nearM": 900,
  "frontageBearing": 60,
  "terrainPad": {"rings":[[[4.6454211,43.8098778],[4.6454958,43.8098598],[4.6454833,43.8097161],[4.6454335,43.8097161],[4.6454087,43.8097879]]],"refs":[[4.6454335,43.8098418],[4.6454584,43.8097609]],"datum":"median","featherM":4}
};
export const PALETTES = {
  "light": {
    "stone": "#d9d0ba",
    "trim": "#e2dac7",
    "rock": "#aca492",
    "ledge": "#b4ac99",
    "scrub": "#83855f",
    "deck": "#c3b89e",
    "glass": "#4a4843",
    "dark": "#413d37"
  },
  "dark": {
    "stone": "#616058",
    "trim": "#676660",
    "rock": "#4f4e4a",
    "ledge": "#585752",
    "scrub": "#363a2b",
    "deck": "#5c5a54",
    "glass": "#6e5a3c",
    "dark": "#1f1e1d"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "Ruined royal castle on a cliff over Beaucaire: a tall keep on a triangular plan with a corbelled crown, a long crenellated curtain along the rock, a round tower to the north and a chapel with a twin-arched bell tower. The hill is a simplified rock body of its own: in Cityscape it stands on the flat map, in the 3D world the real hill covers most of its park side. The western outer walls, the cistern, the park and its trees are left out. Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it."
};
