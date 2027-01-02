// New York Life Building. Dimensions and their evidence: docs/3d-top-cities-new-york-life-building-montreal.md
export const SPEC = {
  "id": "new-york-life-building-montreal",
  "name": "New York Life Building",
  "kind": "building",
  "ready": true,
  "origin": [-73.5568, 45.5051],
  "height": 49.8,
  "padM": 45,
  "frontageBearing": 208,
  "terrainPad": {
    "rings": [[[-73.557624,45.505184],[-73.5575263,45.5053492],[-73.557342,45.5056118],[-73.5571064,45.5056802],[-73.5568708,45.5056118],[-73.556585,45.5055094],[-73.5564873,45.5053442],[-73.556585,45.505179],[-73.5567844,45.5049251],[-73.55702,45.5048567],[-73.5572556,45.5049251],[-73.5575111,45.5050135]]],
    "refs": [[-73.5567877,45.5049224],[-73.5568309,45.5049384],[-73.556874,45.5049545],[-73.5569172,45.5049706],[-73.5569603,45.5049867],[-73.5570034,45.5050027],[-73.5570466,45.5050188],[-73.5570902,45.5050279],[-73.5571284,45.5050421],[-73.5571667,45.5050564],[-73.5572049,45.5050706],[-73.5572432,45.5050849],[-73.5572815,45.5050992],[-73.5573197,45.5051134]],
    "datum": "median",
    "featherM": 40
  }
};
export const PALETTES = {
  "light": {
    "stone": "#935646",
    "trim": "#a56b5a",
    "base": "#a79c90",
    "glass": "#3a4146",
    "brick": "#8a5341",
    "roof": "#8b8279",
    "copper": "#7db7a0",
    "gild": "#a08a54",
    "door": "#4a2f26"
  },
  "dark": {
    "stone": "#593b36",
    "trim": "#624440",
    "base": "#5b5c60",
    "glass": "#c4a063",
    "brick": "#513630",
    "roof": "#4c4e53",
    "copper": "#456b6a",
    "gild": "#686041",
    "door": "#2a2021"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on NRCan HRDEM LiDAR (Open Government Licence – Canada)",
  "note": "The first tall office building of Montréal (1889) on Place d’Armes, by Babb, Cook & Willard: eight storeys of red Scottish sandstone with rows of windows that end in round arches, a deep entrance arch, and a clock tower with a small copper-capped turret at its corner. The carved ornament by Henry Beaumont is reduced to plain blocks and panels. The east and rear walls are partly hidden and drawn as plain brick with few windows. The clock has rings and hands but no numerals. Cityscape: passed in the local app, reviewed independently. Full 3D world: passed in the local app, reviewed independently."
};
