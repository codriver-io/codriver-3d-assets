// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Tour Zamansky, Paris. Dimensions and their evidence: docs/3d-top-cities-tour-zamansky.md
export const SPEC = {
  "id": "tour-zamansky",
  "name": "Tour Zamansky",
  "kind": "building",
  "ready": true,
  "origin": [
    2.3555,
    48.84687
  ],
  "height": 89.5,
  "padM": 14,
  "nearM": 900,
  "frontageBearing": 0.8,
  "centre": [
    -0.3,
    -0.2
  ],
  "axisDeg": 0.8
};
export const PALETTES = {
  "light": {
    "frame": "#4c5856",
    "fin": "#5d6966",
    "pale": "#7fa3a6",
    "corner": "#6c9396",
    "roof": "#8b8f8d",
    "plant": "#6d7473",
    "glass": "#527478",
    "lit": "#5a7c80",
    "void": "#3b3f42"
  },
  "dark": {
    "frame": "#2a302e",
    "fin": "#333936",
    "pale": "#2d434a",
    "corner": "#294049",
    "roof": "#4c4d4b",
    "plant": "#3c3f3d",
    "glass": "#22323a",
    "lit": "#e0a95c",
    "void": "#1d2024"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The glass tower of the Jussieu campus (Édouard Albert, 1970; new façades by Thierry Van de Wyngaert, 2009): a slim square tower standing at an angle to the university blocks, with cut glass corners, fine upright fins and a tall hall at its foot. The university blocks around it stay with the base map. The lamp posts, garden and the coloured light show on the façade are not modelled. Cityscape: verified. Full 3D world: verified."
};
