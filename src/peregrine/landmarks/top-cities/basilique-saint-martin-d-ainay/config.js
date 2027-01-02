// Basilique Saint-Martin d’Ainay, Lyon. Dimensions and their evidence: docs/3d-top-cities-basilique-saint-martin-d-ainay.md
export const SPEC = {
  "id": "basilique-saint-martin-d-ainay",
  "name": "Basilique Saint-Martin d’Ainay",
  "kind": "building",
  "ready": true,
  "origin": [4.827259, 45.753713],
  "height": 33.3,
  "padM": 54,
  "frontageBearing": 294.5,
  "terrainPad": {
    "rings": [
      [
        [4.8269827, 45.7536385],
        [4.8270071, 45.7536887],
        [4.8270165, 45.7537046],
        [4.8270755, 45.7537791],
        [4.8271345, 45.7538537],
        [4.827208, 45.7539325],
        [4.8272536, 45.7539325],
        [4.8273725, 45.7538934],
        [4.8274914, 45.7538543],
        [4.8276104, 45.7538152],
        [4.8277084, 45.753782],
        [4.8278064, 45.7537489],
        [4.8278064, 45.7537171],
        [4.8277723, 45.7536681],
        [4.8277099, 45.7535998],
        [4.8276475, 45.7535314],
        [4.8275851, 45.753463],
        [4.8275227, 45.7533947],
        [4.8274604, 45.7533263],
        [4.8274148, 45.7533263],
        [4.8273129, 45.7533629],
        [4.827211, 45.7533994],
        [4.8271381, 45.7534738],
        [4.8270651, 45.7535482],
        [4.8269921, 45.7536226]
      ]
    ],
    "datum": "median",
    "featherM": 20,
    "refs": [
      [4.8270755, 45.7537791],
      [4.8272536, 45.7539325]
    ]
  }
};
export const PALETTES = {
  "light": {
    "stone": "#d8c8a6",
    "trim": "#e6dac0",
    "red": "#b0674e",
    "ring": "#c9a58c",
    "tile": "#8f7a63",
    "spire": "#bcb29c",
    "glass": "#3f474c",
    "void": "#393129",
    "door": "#4b362a",
    "dial": "#4a4a48"
  },
  "dark": {
    "stone": "#73674f",
    "trim": "#837864",
    "red": "#5d392e",
    "ring": "#6f584a",
    "tile": "#453b31",
    "spire": "#625c50",
    "glass": "#c8954f",
    "void": "#1d1916",
    "door": "#2a1f19",
    "dial": "#e8d7a4"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The Romanesque abbey church consecrated in 1107, the oldest in the centre of Lyon. The model shows its west front around the porch tower with the pyramid and four corner horns, the red and white stone patterns, the broad roof over nave and aisles, the square lantern tower with its arcades, the round apse, the tall Gothic chapel beside it, and the low chapels and parish rooms. The carved friezes and the mosaic of the tympanum are not modelled. The street wall of the garden is left out. The windows on the north side are assumed, since no photograph shows them. Cityscape: tested in the local app by day and night, good. Full 3D world: tested in the local app by day, good."
};
