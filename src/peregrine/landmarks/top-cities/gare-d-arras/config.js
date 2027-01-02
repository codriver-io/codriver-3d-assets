// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Gare d’Arras, Arras. Dimensions and their evidence: docs/3d-top-cities-gare-d-arras.md
export const SPEC = {
  "id": "gare-d-arras",
  "name": "Gare d’Arras",
  "kind": "building",
  "ready": true,
  "origin": [
    2.7816,
    50.2867
  ],
  "height": 9.6,
  "padM": 60,
  "frontageBearing": 323.3,
  "terrainPad": {
    "rings": [
      [
        [
          2.7804203,
          50.2865541
        ],
        [
          2.7805032,
          50.2867751
        ],
        [
          2.7806102,
          50.2869414
        ],
        [
          2.7809493,
          50.2871209
        ],
        [
          2.7811388,
          50.2872134
        ],
        [
          2.7814423,
          50.2873607
        ],
        [
          2.7815159,
          50.2873964
        ],
        [
          2.7817744,
          50.2874652
        ],
        [
          2.7820329,
          50.2873964
        ],
        [
          2.7822296,
          50.2873092
        ],
        [
          2.7822898,
          50.2872593
        ],
        [
          2.7823968,
          50.287093
        ],
        [
          2.7822898,
          50.2869267
        ],
        [
          2.7811035,
          50.286339
        ],
        [
          2.780845,
          50.2862702
        ],
        [
          2.7805865,
          50.286339
        ],
        [
          2.7805273,
          50.2863878
        ]
      ]
    ],
    "refs": [
      [
        2.7808519,
        50.286878
      ],
      [
        2.7809836,
        50.2869412
      ],
      [
        2.7811154,
        50.2870043
      ],
      [
        2.7812471,
        50.2870675
      ],
      [
        2.7813788,
        50.2871307
      ],
      [
        2.7815105,
        50.2871938
      ],
      [
        2.7816423,
        50.287257
      ]
    ],
    "datum": "median",
    "featherM": 40
  }
};
export const PALETTES = {
  "light": {
    "brickwall": "#a4533a",
    "concrete": "#c9c6bc",
    "fin": "#e9e7df",
    "relief": "#cfc3a6",
    "roofing": "#9a9180",
    "glass": "#3f5058",
    "frame": "#4c5257",
    "void": "#2c3033",
    "white": "#f1efe8",
    "dial": "#a99a6a"
  },
  "dark": {
    "brickwall": "#5c2e20",
    "concrete": "#716d67",
    "fin": "#827f7b",
    "relief": "#746b5b",
    "roofing": "#565046",
    "glass": "#b98f56",
    "frame": "#2b2d30",
    "void": "#6f5232",
    "white": "#878380",
    "dial": "#5f553a"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The rebuilt station of Arras: a long low hall between two orange brick end walls, its whole front one window behind forty slim white fins, with a round clock hung on the glass and a thin canopy over the doors. The station name, operator and shop signs, lettering, tracks and wires are left out. Cityscape: verified. Full 3D world: verified."
};
