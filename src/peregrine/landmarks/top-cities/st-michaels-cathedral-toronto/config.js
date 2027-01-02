// St. Michael's Cathedral. Dimensions and their evidence: docs/3d-top-cities-st-michaels-cathedral-toronto.md
export const SPEC = {
  "id": "st-michaels-cathedral-toronto",
  "name": "St. Michael's Cathedral",
  "kind": "building",
  "ready": true,
  "origin": [-79.3771, 43.6549],
  "height": 79.25,
  "padM": 55,
  "frontageBearing": 254,
  "terrainPad": {
    "rings": [[[-79.3778096,43.655033],[-79.3777151,43.6551982],[-79.3774321,43.6553015],[-79.3772038,43.6553699],[-79.3771137,43.6553891],[-79.3767981,43.6554166],[-79.3765698,43.6553482],[-79.3765304,43.6552893],[-79.3764359,43.6551241],[-79.3763903,43.6550101],[-79.376376,43.6549505],[-79.3764705,43.6547853],[-79.3767593,43.6546809],[-79.3769876,43.6546125],[-79.3770778,43.6545933],[-79.3773871,43.6545665],[-79.3776154,43.6546349],[-79.3776636,43.6546846],[-79.3777581,43.6548498],[-79.3777989,43.6549492]]],
    "refs": [[-79.3775159,43.6547889],[-79.3775297,43.6548238],[-79.3775436,43.6548588],[-79.3775574,43.6548937],[-79.3775713,43.6549286],[-79.3775851,43.6549636],[-79.377599,43.6549985]],
    "datum": "median",
    "featherM": 40
  }
};
export const PALETTES = {
  "light": {
    "brick": "#beb098",
    "trim": "#d3cbb8",
    "slate": "#4a5058",
    "pattern": "#8d9896",
    "glass": "#46505a",
    "louvre": "#6b655b",
    "wood": "#6a2f26",
    "bronze": "#5f8a78"
  },
  "dark": {
    "brick": "#615b4e",
    "trim": "#6d6f6e",
    "slate": "#2a323f",
    "pattern": "#4d5a64",
    "glass": "#c4a063",
    "louvre": "#3c3e41",
    "wood": "#3b2021",
    "bronze": "#355252"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on NRCan HRDEM LiDAR (Open Government Licence – Canada)",
  "note": "Catholic cathedral of 1845-48 by William Thomas, in buff brick: one steep slate roof with gabled dormers over nave and aisles, a rose window over each side porch, and a west tower whose spire was finished in 1867 by Gundry and Langley. Statues are plain figures and window tracery is reduced to its main bars. The low sacristy behind the east window stays with the ordinary map buildings. Cityscape: passed in the local app, reviewed independently. Full 3D world: passed in the local app, reviewed independently."
};
