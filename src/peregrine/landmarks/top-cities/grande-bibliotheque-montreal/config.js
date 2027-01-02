// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Grande Bibliothèque. Dimensions and their evidence: docs/3d-top-cities-grande-bibliotheque-montreal.md
export const SPEC = {
  "id": "grande-bibliotheque-montreal",
  "name": "Grande Bibliothèque",
  "kind": "building",
  "ready": true,
  "origin": [-73.5624, 45.5156],
  "height": 27.4,
  "padM": 75,
  "frontageBearing": 34,
  "terrainPad": {
    "rings": [[[-73.5636251,45.51564],[-73.5635794,45.5157589],[-73.5634818,45.5159241],[-73.5632548,45.5161614],[-73.5630191,45.5162298],[-73.5627834,45.5161614],[-73.5625757,45.5160867],[-73.5623719,45.5160134],[-73.5620499,45.5158618],[-73.5619871,45.5158303],[-73.5613948,45.5155094],[-73.5612465,45.5153165],[-73.5612603,45.5149368],[-73.5613579,45.5147716],[-73.561425,45.514707],[-73.5616657,45.5146338],[-73.5619014,45.5147022],[-73.5635275,45.5154748]]],
    "refs": [[-73.5628278,45.5160396],[-73.5626223,45.5159424],[-73.5624167,45.5158452],[-73.5622111,45.5157481],[-73.5620056,45.5156509],[-73.5618,45.5155538],[-73.5615945,45.5154566]],
    "datum": "median",
    "featherM": 40
  }
};
export const PALETTES = {
  "light": {
    "panel": "#9ac6c2",
    "slat": "#a9d0ca",
    "joint": "#4c6f68",
    "glass": "#3d4d57",
    "white": "#e4e7e4",
    "metal": "#a9aeac",
    "roof": "#b4b6b5",
    "column": "#c9c7c0",
    "base": "#5a5f5e"
  },
  "dark": {
    "panel": "#466368",
    "slat": "#506d72",
    "joint": "#2c4348",
    "glass": "#c4a063",
    "white": "#7b8593",
    "metal": "#5c6671",
    "roof": "#595d63",
    "column": "#6d737d",
    "base": "#333a42"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on NRCan HRDEM LiDAR (Open Government Licence – Canada)",
  "note": "The national library on boulevard De Maisonneuve and rue Berri (2005): a long low volume clad in thousands of pale green glass slats between dark vertical joints, cut by bands of windows, with a tall open entrance under the overhanging south-east corner. The slats are drawn as broad courses, not one by one. The lane side is plain because no picture shows it. The library banner, the sculpture and the ground planting are left out. Cityscape: passed in the local app, reviewed independently. Full 3D world: passed in the local app, reviewed independently."
};
