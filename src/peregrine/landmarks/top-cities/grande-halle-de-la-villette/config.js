// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Grande halle de la Villette, Paris. Dimensions and their evidence: docs/3d-top-cities-grande-halle-de-la-villette.md
export const SPEC = {
  "id": "grande-halle-de-la-villette",
  "name": "Grande halle de la Villette",
  "kind": "building",
  "ready": true,
  "origin": [
    2.3905,
    48.8911
  ],
  "height": 19.4,
  "padM": 16,
  "nearM": 800,
  "frontageBearing": 144.1,
  "centre": [
    23.6,
    20.6
  ],
  "axisDeg": 144.1,
  "terrainPad": {
    "rings": [
      [
        [
          2.389373,
          48.891561
        ],
        [
          2.391307,
          48.889805
        ],
        [
          2.391973,
          48.890122
        ],
        [
          2.392272,
          48.890264
        ],
        [
          2.390337,
          48.89202
        ]
      ]
    ],
    "datum": "median"
  }
};
export const PALETTES = {
  "light": {
    "zinc": "#9aa4a9",
    "iron": "#6d7a80",
    "trim": "#a9b3b6",
    "shade": "#4b5458",
    "post": "#77858b",
    "truss": "#84929a",
    "skylight": "#a9bcc2",
    "dial": "#e5e4dc",
    "hand": "#33373a",
    "glass": "#56636b",
    "lit": "#5b6870",
    "void": "#3b3f42",
    "gable": "#56636b"
  },
  "dark": {
    "zinc": "#55595a",
    "iron": "#3c4244",
    "trim": "#5d6160",
    "shade": "#8a6a3e",
    "post": "#41484a",
    "truss": "#494f52",
    "skylight": "#8a7d5c",
    "dial": "#e2d3a6",
    "hand": "#1c1e1f",
    "glass": "#2c343b",
    "lit": "#e0a95c",
    "void": "#1d2024",
    "gable": "#6b5638"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The former cattle market hall of La Villette (Jules de Mérindol, 1867), 241 m long: a cast-iron hall with long low slopes, a raised nave with glazed gables, saw-tooth roof lights and a clock over the entrance. The red event lettering on the gable is left out. The interior and its stages are not modelled; the open bays end at a dark glazed wall. Cityscape: verified. Full 3D world: verified."
};
