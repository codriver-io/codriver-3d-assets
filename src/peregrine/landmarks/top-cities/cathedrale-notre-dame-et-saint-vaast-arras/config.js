// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Cathédrale Notre-Dame-et-Saint-Vaast d’Arras, Arras. Dimensions and their evidence: docs/3d-top-cities-cathedrale-notre-dame-et-saint-vaast-arras.md
export const SPEC = {
  "id": "cathedrale-notre-dame-et-saint-vaast-arras",
  "name": "Cathédrale Notre-Dame-et-Saint-Vaast d’Arras",
  "kind": "building",
  "ready": true,
  "origin": [
    2.7741,
    50.2932
  ],
  "height": 45.2,
  "padM": 80,
  "frontageBearing": 306.9,
  "terrainPad": {"rings":[[[2.7739959,50.2931412],[2.7743503,50.2934451],[2.7757339,50.2927768],[2.7753796,50.2924738]]],"refs":[[2.7744093,50.2931792],[2.7744656,50.2931973]],"datum":"median","featherM":8}
};
export const PALETTES = {
  "light": {
    "front": "#b0a894",
    "stone": "#c9c0aa",
    "trim": "#d8d1be",
    "slate": "#59616b",
    "lead": "#7f8a92",
    "glass": "#454f5a",
    "void": "#33291f",
    "step": "#a9a396",
    "brick": "#9a7a62"
  },
  "dark": {
    "front": "#635c51",
    "stone": "#716a5e",
    "trim": "#797369",
    "slate": "#32353b",
    "lead": "#474c50",
    "glass": "#b98f56",
    "void": "#6f5232",
    "step": "#5f5a53",
    "brick": "#564336"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The white classical cathedral of Arras: a two-storey temple front with giant columns, concave shoulders and pairs of urns, a very tall nave held by flying buttresses, a plain wide transept, and a domed chapel behind the choir. The great stair down to the square, statues inside niches, railings, planting and the abbey next door are left out. Cityscape: verified. Full 3D world: verified."
};
