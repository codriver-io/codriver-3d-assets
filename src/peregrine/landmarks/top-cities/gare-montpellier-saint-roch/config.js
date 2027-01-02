// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Gare de Montpellier-Saint-Roch, Montpellier. Dimensions and their evidence: docs/3d-top-cities-gare-montpellier-saint-roch.md
export const SPEC = {
  "id": "gare-montpellier-saint-roch",
  "name": "Gare de Montpellier-Saint-Roch",
  "kind": "building",
  "ready": true,
  "origin": [
    3.880985,
    43.604642
  ],
  "height": 19.2,
  "padM": 60,
  "nearM": 800,
  "frontageBearing": 315,
  "centre": [
    -38,
    40
  ],
  "axisDeg": -44.6,
  "terrainPad": {
    "rings": [
      [
        [
          3.8792349,
          43.6037695
        ],
        [
          3.8798774,
          43.6042637
        ],
        [
          3.8802749,
          43.6045475
        ],
        [
          3.8802139,
          43.6045923
        ],
        [
          3.8809912,
          43.6051473
        ],
        [
          3.8810313,
          43.6051179
        ],
        [
          3.8816355,
          43.6055493
        ],
        [
          3.8817618,
          43.6054566
        ],
        [
          3.8813246,
          43.6051444
        ],
        [
          3.8816085,
          43.6049359
        ],
        [
          3.8815114,
          43.6048665
        ],
        [
          3.8816202,
          43.6047865
        ],
        [
          3.8797088,
          43.6034216
        ]
      ]
    ],
    "refs": [[3.8796177,43.6041729],[3.8802721,43.6047158]],
    "datum": "median",
    "featherM": 12
  }
};
export const PALETTES = {
  "light": {
    "stone": "#d5cbb7",
    "trim": "#e6decd",
    "concrete": "#c8c1b3",
    "deck": "#b5aea1",
    "metal": "#8fa1b1",
    "rib": "#76889a",
    "glass": "#586a72",
    "void": "#43484b",
    "white": "#d6d7d6",
    "garden": "#7b6e58",
    "plant": "#6a7050"
  },
  "dark": {
    "stone": "#646361",
    "trim": "#6c6d6d",
    "concrete": "#5e5f5f",
    "deck": "#555555",
    "metal": "#434f5e",
    "rib": "#374352",
    "glass": "#c79a58",
    "void": "#1f2328",
    "white": "#80827f",
    "garden": "#3a362f",
    "plant": "#32372a"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The main station of Montpellier: a pale stone front of 1844 with a Doric portico of eight columns and a sculpted clock, set below a modern station deck over the tracks, with planted low pavilions on both sides of a 200 m long pointed vault in blue-grey metal and glass. Lettering, operator signs, escalators, café terraces and tracks are left out. The sculpture round the clock is reduced to a plinth, scrolls and swags. The rear side of the deck was not covered by the photographs: its openings are regular and assumed. The ground behind the station is about 1.6 m higher than the square; the model stands on the level of the square. Cityscape: position, direction, ground contact and hidden map buildings checked in the app on 2026-12-31. Full 3D world: ground contact on the terrain checked in the app on 2026-12-31."
};
