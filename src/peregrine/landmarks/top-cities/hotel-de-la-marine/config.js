// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Hôtel de la Marine, Paris. Dimensions and their evidence: docs/3d-top-cities-hotel-de-la-marine.md
export const SPEC = {
  "id": "hotel-de-la-marine",
  "name": "Hôtel de la Marine",
  "kind": "building",
  "ready": true,
  "origin": [
    2.32345,
    48.867
  ],
  "height": 33.8,
  "padM": 85,
  "nearM": 650,
  "frontageBearing": 205.7,
  "centre": [
    -41.1,
    36.4
  ],
  "axisDeg": 205.7,
  "terrainPad": {
    "rings": [
      [
        [
          2.323427,
          48.866448
        ],
        [
          2.323793,
          48.866947
        ],
        [
          2.322651,
          48.867309
        ],
        [
          2.322285,
          48.866809
        ]
      ]
    ],
    "datum": "median"
  }
};
export const PALETTES = {
  "light": {
    "stone": "#d6c9ad",
    "trim": "#dfd4bb",
    "joint": "#b3a68b",
    "shade": "#a99c84",
    "zinc": "#8f979c",
    "brick": "#a8705a",
    "paving": "#b9b3a6",
    "door": "#4b5a60",
    "recess": "#b3a589",
    "blue": "#33508f",
    "red": "#b5443f",
    "skylight": "#9fb4bd",
    "glass": "#56636b",
    "lit": "#5b6870",
    "void": "#3b3f42"
  },
  "dark": {
    "stone": "#766d5c",
    "trim": "#7b7263",
    "joint": "#625a4a",
    "shade": "#5d5446",
    "zinc": "#4f5253",
    "brick": "#5c3c30",
    "paving": "#666158",
    "door": "#293133",
    "recess": "#625949",
    "blue": "#1c2b4c",
    "red": "#642521",
    "skylight": "#6d6a5c",
    "glass": "#2c343b",
    "lit": "#e0a95c",
    "void": "#1d2024"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The eastern of Gabriel’s twin palaces on the north side of the place de la Concorde (1757–1774): an open loggia of giant Corinthian columns over an arcade, between two pavilions with pediments and trophies of arms. Sculpture in the pediments, medallions and trophies is suggested by plain bosses and figures. The glass over the small court is a simplified faceted lens. Ranges north of the great court are left to the base map. Cityscape: verified. Full 3D world: verified."
};
