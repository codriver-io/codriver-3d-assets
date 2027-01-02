// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Grande Mosquée de Paris, Paris. Dimensions and their evidence: docs/3d-top-cities-grande-mosquee-de-paris.md
export const SPEC = {
  "id": "grande-mosquee-de-paris",
  "name": "Grande Mosquée de Paris",
  "kind": "building",
  "ready": true,
  "origin": [
    2.3551,
    48.84205
  ],
  "height": 33.3,
  "padM": 18,
  "nearM": 700,
  "frontageBearing": 256,
  "centre": [
    0,
    5
  ],
  "axisDeg": -14,
  "terrainPad": {"rings":[[[2.3547821,48.8414448],[2.354864,48.8414448],[2.3554782,48.8415533],[2.3556113,48.8415669],[2.3556625,48.8415804],[2.355683,48.8416008],[2.355683,48.841655],[2.3556011,48.8418517],[2.3554578,48.8418856],[2.3553963,48.8419263],[2.3553349,48.842001],[2.3553144,48.8420552],[2.3553144,48.8421027],[2.3553451,48.842157],[2.3554066,48.8421977],[2.3555294,48.8422316],[2.3555396,48.8422994],[2.3554987,48.842374],[2.3553861,48.8426928],[2.3553656,48.8427131],[2.3553042,48.8427199],[2.3545057,48.8425911],[2.3544443,48.8425571],[2.3544443,48.8425097],[2.3546081,48.8421027],[2.3546388,48.8420891],[2.3547412,48.8420891],[2.3548231,48.8420688],[2.3548947,48.8420213],[2.3549357,48.8419399],[2.3549357,48.8418789],[2.3548947,48.8417975],[2.3548333,48.8417568],[2.3547207,48.8417364],[2.3546695,48.8417025],[2.3546695,48.8416618],[2.3547412,48.8414719]]],"refs":[[2.354522,48.842232],[2.354456,48.842407]],"datum":"median","featherM":20}
};
export const PALETTES = {
  "light": {
    "stone": "#cdbf9f",
    "frieze": "#5f8a74",
    "wall": "#e8e4da",
    "trim": "#efe9db",
    "terrace": "#c9c2b3",
    "paving": "#d9d3c6",
    "tile": "#3f7d62",
    "zellige": "#9a9078",
    "awning": "#eeece5",
    "gold": "#c9a24a",
    "dome": "#ece8dd",
    "garden": "#7d8f68",
    "leaf": "#5d7a50",
    "water": "#7fa6ab",
    "glass": "#56636b",
    "lit": "#5b6870",
    "void": "#3b3f42",
    "shade": "#6f6a60"
  },
  "dark": {
    "stone": "#716754",
    "frieze": "#344b3d",
    "wall": "#948b78",
    "trim": "#a0967f",
    "terrace": "#6f695f",
    "paving": "#777269",
    "tile": "#234434",
    "zellige": "#554e40",
    "awning": "#837f79",
    "gold": "#a5853f",
    "dome": "#827d75",
    "garden": "#454d37",
    "leaf": "#33422a",
    "water": "#40575e",
    "glass": "#2c343b",
    "lit": "#e0a95c",
    "void": "#1d2024",
    "shade": "#8c6a3c"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The Moorish mosque of the Latin Quarter (1922–1926): a square minaret with tiled panels, a prayer hall under a green octagonal roof, an arcaded patio with white awnings, a garden court with water channels, and the baths with their small domes. Tile and stucco patterns are reduced to a plain lattice; no writing is shown. The street trees stay with the base map. Cityscape: verified. Full 3D world: verified."
};
