// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Édifice Aldred. Dimensions and their evidence: docs/3d-top-cities-edifice-aldred.md
export const SPEC = {
  "id": "edifice-aldred",
  "name": "Édifice Aldred",
  "kind": "building",
  "ready": true,
  "origin": [-73.5565, 45.5049],
  "height": 96.8,
  "padM": 50,
  "frontageBearing": 208,
  "terrainPad": {
    "rings": [[[-73.5573533,45.5050903],[-73.5572556,45.5052555],[-73.5572016,45.5053244],[-73.5569667,45.5056235],[-73.5569338,45.5056653],[-73.5566982,45.5057337],[-73.5564626,45.5056653],[-73.5562484,45.5055773],[-73.5561836,45.5055506],[-73.5560859,45.5053854],[-73.5561836,45.5052202],[-73.556434,45.5048764],[-73.5566963,45.5047805],[-73.5567511,45.50477],[-73.5569867,45.5048384],[-73.5572556,45.5049251]]],
    "refs": [[-73.5567877,45.5049224],[-73.5568309,45.5049384],[-73.556874,45.5049545],[-73.5569172,45.5049706],[-73.5569603,45.5049867],[-73.5570034,45.5050027],[-73.5570466,45.5050188],[-73.5570902,45.5050279],[-73.5571284,45.5050421],[-73.5571667,45.5050564],[-73.5572049,45.5050706],[-73.5572432,45.5050849],[-73.5572815,45.5050992],[-73.5573197,45.5051134]],
    "datum": "median",
    "featherM": 40
  }
};
export const PALETTES = {
  "light": {
    "stone": "#d2cbb9",
    "relief": "#bcb39f",
    "glass": "#46555a",
    "spandrel": "#6f7472",
    "roof": "#a59f93",
    "copper": "#7fa595",
    "mast": "#e0e2e2",
    "shop": "#33393b"
  },
  "dark": {
    "stone": "#717679",
    "relief": "#666869",
    "glass": "#c4a063",
    "spandrel": "#3e464e",
    "roof": "#5a5d62",
    "copper": "#466163",
    "mast": "#788292",
    "shop": "#1f252d"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on NRCan HRDEM LiDAR (Open Government Licence – Canada)",
  "note": "Art Deco office tower of 1931 on the corner of Place d’Armes: pale limestone piers with rounded tops run up between narrow strips of windows, and the building steps back at 17, 33, 46, 68, 79, 88 and 94 m to a small lantern. The north and west sides are partly hidden on every photograph and repeat the visible rhythm. The carved panels over the windows are plain recessed fields, and the shop fronts carry no signs. Cityscape: passed in the local app, reviewed independently. Full 3D world: passed in the local app, reviewed independently."
};
