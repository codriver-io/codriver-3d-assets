// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Gare de Trouville-Deauville, Deauville. Dimensions and their evidence: docs/3d-top-cities-gare-de-trouville-deauville.md
export const SPEC = {
  "id": "gare-de-trouville-deauville",
  "name": "Gare de Trouville-Deauville",
  "kind": "building",
  "ready": true,
  "origin": [
    0.08433,
    49.35991
  ],
  "height": 16.4,
  "padM": 80,
  "frontageBearing": 336,
  "terrainPad": {
    "rings": [
      [
        [
          0.0832896,
          49.3598251
        ],
        [
          0.0833118,
          49.359861
        ],
        [
          0.0834168,
          49.3600273
        ],
        [
          0.0835159,
          49.3600972
        ],
        [
          0.0836904,
          49.3601794
        ],
        [
          0.0840677,
          49.3602875
        ],
        [
          0.0843598,
          49.3603668
        ],
        [
          0.084572,
          49.360391
        ],
        [
          0.0847142,
          49.3603943
        ],
        [
          0.0849678,
          49.3603255
        ],
        [
          0.0850237,
          49.3603089
        ],
        [
          0.0850653,
          49.3602458
        ],
        [
          0.085141,
          49.3601305
        ],
        [
          0.085246,
          49.3599642
        ],
        [
          0.08538,
          49.3596943
        ],
        [
          0.0852789,
          49.3591963
        ],
        [
          0.0851739,
          49.35903
        ],
        [
          0.0848715,
          49.3589417
        ],
        [
          0.0846179,
          49.3588729
        ],
        [
          0.0840923,
          49.3589799
        ],
        [
          0.0838387,
          49.3590487
        ],
        [
          0.0834327,
          49.3596012
        ],
        [
          0.0833946,
          49.3596588
        ]
      ]
    ],
    "refs": [
      [
        0.0836255,
        49.3599993
      ],
      [
        0.0837849,
        49.3600459
      ],
      [
        0.0839444,
        49.3600924
      ],
      [
        0.0841038,
        49.360139
      ],
      [
        0.0842633,
        49.3601855
      ],
      [
        0.0844228,
        49.3602321
      ],
      [
        0.0845822,
        49.3602786
      ]
    ],
    "datum": "median",
    "featherM": 40
  }
};
export const PALETTES = {
  "light": {
    "brick": "#834f41",
    "white": "#e2ded3",
    "plaster": "#e2ded3",
    "timber": "#4d3730",
    "slate": "#665f59",
    "canopy": "#74777a",
    "post": "#d5d8d6",
    "glass": "#7d8b90",
    "door": "#5a6a78",
    "void": "#35373a"
  },
  "dark": {
    "brick": "#492b24",
    "white": "#7f7a74",
    "plaster": "#7f7a74",
    "timber": "#2b1e1a",
    "slate": "#393431",
    "canopy": "#414143",
    "post": "#777776",
    "glass": "#b98f56",
    "door": "#323a42",
    "void": "#6f5232"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The seaside station in Norman style: three tall brick gables with white half-timbering over a long porch, a steep brown roof, two low wings running back beside the tracks and two platform canopies. The station and operator names, coats of arms, tracks, trains, wires and lamps are left out. Cityscape: verified. Full 3D world: verified."
};
