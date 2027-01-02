// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Cœur Défense, Courbevoie, La Défense. Dimensions and their evidence: docs/3d-top-cities-coeur-defense.md
export const SPEC = {
  "id": "coeur-defense",
  "name": "Cœur Défense",
  "kind": "building",
  "ready": true,
  "origin": [
    2.2435,
    48.8906
  ],
  "height": 161,
  "padM": 26,
  "frontageBearing": 206
};
export const PALETTES = {
  "light": {
    "panel": "#d0d3cf",
    "glass": "#86969d",
    "roof": "#8a8f91",
    "screen": "#c9c6ba",
    "atrium": "#8ea6ae"
  },
  "dark": {
    "panel": "#747472",
    "glass": "#a8875c",
    "roof": "#4d4f50",
    "screen": "#716d66",
    "atrium": "#5d6a70"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The twin round-ended slabs of Cœur Défense, 161 m high and slipped past each other on a shared core, wrapped in white strips and scattered white panels, above lower rounded blocks gathered under one great sloping glass roof. The rooftop name, the restaurant pavilions on the esplanade, planting and neighbouring decks are left out. Cityscape: verified. Full 3D world: verified."
};
