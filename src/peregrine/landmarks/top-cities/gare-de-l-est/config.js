// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Gare de l'Est, Paris. Dimensions and their evidence: docs/3d-top-cities-gare-de-l-est.md
export const SPEC = {
  "id": "gare-de-l-est",
  "name": "Gare de l'Est",
  "kind": "building",
  "ready": true,
  "origin": [
    2.3593,
    48.87683
  ],
  "height": 29,
  "padM": 130,
  "frontageBearing": 201.4,
  "terrainPad": {
    "rings": [
      [
        [
          2.357912,
          48.877024
        ],
        [
          2.360442,
          48.876268
        ],
        [
          2.360931,
          48.877215
        ],
        [
          2.358401,
          48.877971
        ],
        [
          2.357912,
          48.877024
        ]
      ]
    ],
    "datum": "median",
    "featherM": 6
  }
};
export const PALETTES = {
  "light": {
    "stone": "#d6c6a6",
    "trim": "#e6dbc2",
    "slate": "#676e76",
    "zinc": "#878f94",
    "canopy": "#6f8a78",
    "glass": "#54646d",
    "glow": "#586a73",
    "skylight": "#9fadb0",
    "steel": "#aab0ac",
    "clock": "#f1ecdc"
  },
  "dark": {
    "stone": "#7d735f",
    "trim": "#8b806a",
    "slate": "#3b4046",
    "zinc": "#545b5f",
    "canopy": "#3f4f44",
    "glass": "#374248",
    "glow": "#d8a960",
    "skylight": "#5c676a",
    "steel": "#8a7c60",
    "clock": "#d8d0b4"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The Paris terminus for the east of France: a long limestone front with two gabled halls, each pierced by a great semicircular fan window behind an arcade, joined by a lower arcaded range between tall pavilions. The west hall (1849, François Duquesney) carries a statue of Strasbourg; its twin to the east (completed 1931) carries Verdun. The broad train shed runs behind. Carving, capitals, lettering and the statues are reduced to simple masses; the fan windows carry plain radial bars. The train shed, platform canopies and rear blocks are schematic at measured heights. Ground differences of a few metres round the station are flattened. Cityscape: verified. Full 3D world: verified."
};
