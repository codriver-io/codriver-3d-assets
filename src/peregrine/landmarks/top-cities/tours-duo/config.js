// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Tours Duo, Paris. Dimensions and their evidence: docs/3d-top-cities-tours-duo.md
export const SPEC = {
  "id": "tours-duo",
  "name": "Tours Duo",
  "kind": "building",
  "ready": true,
  "origin": [
    2.3832,
    48.82503
  ],
  "height": 178,
  "padM": 90,
  "frontageBearing": 225
};
export const PALETTES = {
  "light": {
    "glass": "#687f91",
    "sheen": "#768d9e",
    "deep": "#5a7083",
    "line": "#8c9dab",
    "slot": "#28333c",
    "gold": "#74797a",
    "metal": "#b9c0c4",
    "edge": "#cfd4d6",
    "brown": "#75655a",
    "roof": "#6e7675",
    "green": "#586b4a"
  },
  "dark": {
    "glass": "#33414d",
    "sheen": "#a08d62",
    "deep": "#232f39",
    "line": "#56636d",
    "slot": "#141b21",
    "gold": "#8f7d4c",
    "metal": "#666d71",
    "edge": "#747b7e",
    "brown": "#4b4036",
    "roof": "#3b4141",
    "green": "#33432a"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "Two leaning office towers completed in 2021 beside the railway and the ring road in the 13th arrondissement. The taller one, 180 m, is a glass prism cut through near the top; the other steps back in terraces under a slanted dark plate. Floors are drawn as lines rather than rooms, the restaurant and hotel floors are plain, and the low buildings between the towers are left to the map. Cityscape: verified. Full 3D world: verified."
};
