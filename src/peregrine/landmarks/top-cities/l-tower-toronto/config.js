// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// L Tower. Dimensions and their evidence: docs/3d-top-cities-l-tower-toronto.md
export const SPEC = {
  "id": "l-tower-toronto",
  "name": "L Tower",
  "kind": "building",
  "ready": true,
  "origin": [-79.3764, 43.6464],
  "height": 205,
  "padM": 50,
  "frontageBearing": 254,
  "terrainPad": {
    "rings": [[[-79.3769301,43.6464472],[-79.3768355,43.6466124],[-79.3766073,43.6466808],[-79.3763801,43.646676],[-79.3761519,43.6466076],[-79.3759437,43.6465406],[-79.3758491,43.6463754],[-79.375752,43.6461181],[-79.3758466,43.6459529],[-79.3761895,43.6458099],[-79.3764177,43.6457415],[-79.3766459,43.6458099],[-79.3767405,43.6459751],[-79.3768497,43.6462378],[-79.3768713,43.646292]]],
    "refs": [[-79.3765314,43.645988],[-79.3765581,43.6460556],[-79.3765849,43.6461231],[-79.3766116,43.6461906],[-79.3766384,43.6462581],[-79.3766651,43.6463256],[-79.3766919,43.6463931]],
    "datum": "median",
    "featherM": 40
  }
};
export const PALETTES = {
  "light": {
    "glass": "#5e7f8b",
    "band": "#8ba6ae",
    "pale": "#c4d0d1",
    "slot": "#3c525c",
    "edge": "#7596a8"
  },
  "dark": {
    "glass": "#c4a063",
    "band": "#4c6172",
    "pale": "#6a7887",
    "slot": "#1c2935",
    "edge": "#41596f"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on NRCan HRDEM LiDAR (Open Government Licence – Canada)",
  "note": "Condominium tower of 58 storeys by Daniel Libeskind, finished in 2015 beside Meridian Hall: a blue-green glass blade whose north face rises straight, then curves back to a point over the south wall. Balcony slots run up the sides in broken columns. Balcony slots and blinds follow a repeating pattern, not the exact plan of every floor. The chamfer at the foot of one corner, seen in construction photographs, is left out. The foyer is simplified to four facets. Cityscape: passed in the local app, reviewed independently. Full 3D world: passed in the local app, reviewed independently."
};
