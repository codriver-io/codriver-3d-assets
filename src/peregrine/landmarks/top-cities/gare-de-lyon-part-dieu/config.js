// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Gare de Lyon-Part-Dieu as rebuilt 2018-2025. Dimensions and their evidence: docs/3d-top-cities-gare-de-lyon-part-dieu.md
export const SPEC = {
  "id": "gare-de-lyon-part-dieu",
  "name": "Gare de Lyon-Part-Dieu",
  "kind": "building",
  "ready": true,
  "origin": [
    4.8596,
    45.7603
  ],
  "height": 19,
  "padM": 270,
  "frontageBearing": 270
};
export const PALETTES = {
  "light": {
    "glass": "#4d606a",
    "mullion": "#3c4448",
    "white": "#e6e5df",
    "timber": "#c4714c",
    "timber2": "#dc8c64",
    "concrete": "#8f8b83",
    "ballast": "#5a5550",
    "roof": "#c4c7c5",
    "metal": "#cbd0d2",
    "brick": "#a0684f",
    "lamp": "#f1efe6"
  },
  "dark": {
    "glass": "#c79a58",
    "mullion": "#2a3034",
    "white": "#9aa0a3",
    "timber": "#b0714a",
    "timber2": "#c98a5c",
    "concrete": "#55585a",
    "ballast": "#3c3c3e",
    "roof": "#6f767b",
    "metal": "#8c979d",
    "brick": "#5c3f36",
    "lamp": "#fff0c8"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "Lyon's main railway station: the 1983 halls under a track viaduct, rebuilt 2018-2025 with a long glazed west hall on place Béraudier under one white roof with a timber soffit. The model shows that hall with its clock and door canopy, the oval canopy and cycle-ramp opening in the square, the viaduct with its platform roofs, the Galerie Villette and the 1983 Hall 1. Heights of the west hall are estimates. The glazing is opaque: no interior is modelled. The viaduct is a simplified deck with piers: it does not follow every track curve and hides the ground-level halls under it; the base map's streets under it are covered. The sunken place Basse and the ramp below grade are not modelled, only its balustrade. Lettering, signs and furniture are omitted. Hall 1's east front is a plain block. Seen in the app on 2026-12-31. Cityscape: near, street and far by day, near at night. Full 3D world: near by day, on a public elevation set and not production's own. Not checked: a real car, MCU2 frame rate."
};
