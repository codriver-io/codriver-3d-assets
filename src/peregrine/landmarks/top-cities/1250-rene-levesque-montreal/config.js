// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// 1250, boulevard René-Lévesque. Dimensions and their evidence: docs/3d-top-cities-1250-rene-levesque-montreal.md
export const SPEC = {
  "id": "1250-rene-levesque-montreal",
  "name": "1250, boulevard René-Lévesque",
  "kind": "building",
  "ready": true,
  "origin": [-73.57038, 45.49732],
  "height": 226.5,
  "padM": 75,
  "frontageBearing": 33,
  "terrainPad": {
    "rings": [[[-73.5716918,45.4973434],[-73.5715942,45.4975086],[-73.5714619,45.4976782],[-73.5714008,45.4977471],[-73.5711652,45.4978155],[-73.571044,45.4978264],[-73.5698303,45.4976048],[-73.5695947,45.4975364],[-73.5694639,45.497476],[-73.5693663,45.4973108],[-73.5693323,45.4972475],[-73.5694039,45.4969891],[-73.5695015,45.4968239],[-73.569838,45.4966214],[-73.5700736,45.496553],[-73.5703092,45.4966214],[-73.5705232,45.4966895],[-73.5715942,45.4971782]]],
    "refs": [[-73.5698209,45.4974526],[-73.5697835,45.4974356],[-73.5697461,45.4974186],[-73.5697087,45.4974016],[-73.5696714,45.4973845],[-73.569634,45.4973675],[-73.5695966,45.4973505]],
    "datum": "median",
    "featherM": 40
  }
};
export const PALETTES = {
  "light": {
    "stone": "#d2d5d7",
    "win": "#54747a",
    "glass": "#7fa9ad",
    "mull": "#dfe4e2",
    "metal": "#d6d9d6",
    "lattice": "#c3cac9",
    "roof": "#a6a9ab",
    "base": "#bfc1c0",
    "mast": "#d9dcdb"
  },
  "dark": {
    "stone": "#6d737a",
    "win": "#c4a063",
    "glass": "#6f8f8c",
    "mull": "#788392",
    "metal": "#737d8a",
    "lattice": "#697583",
    "roof": "#596069",
    "base": "#646b73",
    "mast": "#757f8d"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on NRCan HRDEM LiDAR (Open Government Licence – Canada)",
  "note": "Second-tallest office tower of Montréal (199 m, 1992): a stepped slab of pale granite with square windows, and in front of it a shallow curved sail of glass that hangs over a lower block and ends in a slatted blade at the top. A thin mast takes it to 226.5 m. A winter garden in a steel trellis stands at its foot. Window counts follow the photographed rhythm, not a survey. The forecourt steps, the entrance signs and the plant on the roofs are simplified or left out. Cityscape: passed in the local app, reviewed independently. Full 3D world: passed in the local app, reviewed independently."
};
