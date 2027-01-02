// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Matmut Atlantique, Bordeaux. Dimensions and their evidence: docs/3d-top-cities-matmut-atlantique.md
export const SPEC = {
  "id": "matmut-atlantique",
  "name": "Matmut Atlantique",
  "kind": "building",
  "ready": true,
  "origin": [
    -0.5613,
    44.8973
  ],
  "height": 37.3,
  "padM": 60,
  "nearM": 800,
  "rangeM": 3000,
  "frontageBearing": 265.5
};
export const PALETTES = {
  "light": {
    "white": "#f0f1ed",
    "roof": "#dcdfdd",
    "roofIn": "#c3cbce",
    "line": "#a3abae",
    "column": "#fafaf6",
    "soffit": "#f3ebe4",
    "under": "#d9d2ca",
    "concrete": "#b9b6ae",
    "step": "#a8a59d",
    "seat": "#d3d7d7",
    "aisle": "#a9adac",
    "glass": "#56636a",
    "box": "#48535a",
    "grass": "#507a38",
    "grass2": "#5b8641",
    "mark": "#f4f6f0",
    "panel": "#435469",
    "lamp": "#fff6df"
  },
  "dark": {
    "white": "#a9aaa1",
    "roof": "#565d62",
    "roofIn": "#4a5358",
    "line": "#3c4347",
    "column": "#cfc9b4",
    "soffit": "#8d8b7e",
    "under": "#8f897a",
    "concrete": "#5f5f5c",
    "step": "#52524f",
    "seat": "#7b7d7a",
    "aisle": "#5f6260",
    "glass": "#c79a58",
    "box": "#b98f55",
    "grass": "#38542b",
    "grass2": "#405e31",
    "mark": "#b9bdb0",
    "panel": "#222c37",
    "lamp": "#ffe2a6"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The stadium by Herzog & de Meuron, opened in 2015: a flat white rectangular roof with a rectangular opening over the pitch, resting on a forest of hundreds of slim white columns, with the white underside of the stands leaning out behind them, a waving white ribbon of kiosks at mid height, and broad stairs along both long sides. The columns stand on a regular staggered grid of 838; the real spacing is looser. The lettering painted on the roof is left out. The ten small canopies on the forecourt stay with the base map. The pitch lies about 1.3 m below the forecourt in reality and is drawn at ground level. Cityscape: verified. Full 3D world: verified."
};
