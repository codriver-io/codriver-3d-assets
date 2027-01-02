// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Hôtel de Région (Montpellier), Montpellier. Dimensions and their evidence: docs/3d-top-cities-hotel-de-region-montpellier.md
export const SPEC = {
  "id": "hotel-de-region-montpellier",
  "name": "Hôtel de Région (Montpellier)",
  "kind": "building",
  "ready": true,
  "origin": [
    3.8984,
    43.60757
  ],
  "height": 47.8,
  "padM": 50,
  "nearM": 700,
  "frontageBearing": 275.2,
  "centre": [
    -59.14,
    7.29
  ],
  "axisDeg": 5.2,
  "terrainPad": {"rings":[[[3.8975067,43.6077117],[3.897566,43.6077078],[3.8975632,43.6076854],[3.8978214,43.6076684],[3.8978133,43.607604],[3.8978578,43.6076011],[3.8978306,43.6073845],[3.8977861,43.6073875],[3.8977781,43.6073231],[3.8975198,43.60734],[3.897517,43.6073178],[3.8974577,43.6073216],[3.8974631,43.6073646],[3.8974952,43.6073624],[3.8975334,43.6076666],[3.8975013,43.6076687]]],"refs":[[3.8979134,43.6074883],[3.897691,43.6075029]],"datum":"median","featherM":3}
};
export const PALETTES = {
  "light": {
    "stone": "#dacdb3",
    "trim": "#e4dac6",
    "glass": "#8fa7b4",
    "frame": "#b9c2c4",
    "dark": "#4a5a66",
    "roof": "#c6bda9"
  },
  "dark": {
    "stone": "#696253",
    "trim": "#6d685d",
    "glass": "#d9b878",
    "frame": "#575f68",
    "dark": "#c4a368",
    "roof": "#5d5d5a"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "Seat of the regional council at the river end of the Antigone district: a tall cream stone and blue glass block like a gateway, with round glass turrets at the river corners and a giant portal on the axis of the district. The river wall and the stepped forecourt are not modelled, nor the flags, banners and signs. The portals are drawn as deep glazed recesses. Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it."
};
