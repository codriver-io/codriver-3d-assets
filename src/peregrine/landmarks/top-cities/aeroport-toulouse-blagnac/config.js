// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Aéroport de Toulouse-Blagnac, Toulouse. Dimensions and their evidence: docs/3d-top-cities-aeroport-toulouse-blagnac.md
export const SPEC = {
  "id": "aeroport-toulouse-blagnac",
  "name": "Aéroport de Toulouse-Blagnac",
  "kind": "building",
  "ready": true,
  "origin": [
    1.373107,
    43.630946
  ],
  "height": 22.9,
  "padM": 520,
  "nearM": 850,
  "rangeM": 3000,
  "frontageBearing": 326
};
export const PALETTES = {
  "light": {
    "panel": "#bfbeb7",
    "white": "#dfe2e2",
    "roof": "#7b7e80",
    "red": "#80363a",
    "pink": "#ad7d7a",
    "glass": "#43525d",
    "sky": "#86a3b0",
    "bronze": "#7c6c60",
    "dark": "#35383c",
    "conc": "#aaa79e",
    "steel": "#9aa5ad"
  },
  "dark": {
    "panel": "#6f7072",
    "white": "#7f8588",
    "roof": "#3b3e42",
    "red": "#5e2c2f",
    "pink": "#7a4f4d",
    "glass": "#cda866",
    "sky": "#d9bd84",
    "bronze": "#5a4a3a",
    "dark": "#22252a",
    "conc": "#5f5e5a",
    "steel": "#4c5258"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The passenger terminal of Toulouse-Blagnac airport, halls A to D in one curved line: the grey panelled front of halls B and C bending round the forecourt with its two-level kerb and long canopy, the red metal roofs of hall B, the high white hall D with a curved glass front, the crescent-shaped boarding satellite with its glazed gangways, and the low pier with a saw-tooth roof beyond hall A. The airport name, signs, movable jet bridges, aircraft, the raised departures road and its ramps, the car parks and the hotel at the end of hall A are left out. The control tower stands well away from the terminal and is not part of the model. Window spacing on the airside and on hall A is approximate. Cityscape: verified. Full 3D world: verified."
};
