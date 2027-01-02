// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Gare de Lens, Lens. Dimensions and their evidence: docs/3d-top-cities-gare-de-lens.md
export const SPEC = {
  "id": "gare-de-lens",
  "name": "Gare de Lens",
  "kind": "building",
  "ready": true,
  "origin": [
    2.8283,
    50.427
  ],
  "height": 22.6,
  "padM": 55,
  "frontageBearing": 37,
  "terrainPad": {
    "rings": [
      [
        [
          2.8273248,
          50.4271873
        ],
        [
          2.8274088,
          50.4272633
        ],
        [
          2.827668,
          50.4273321
        ],
        [
          2.8279272,
          50.4272633
        ],
        [
          2.8283941,
          50.4271275
        ],
        [
          2.8286743,
          50.4269955
        ],
        [
          2.8287222,
          50.4269729
        ],
        [
          2.8289414,
          50.426784
        ],
        [
          2.8290488,
          50.4266177
        ],
        [
          2.8289414,
          50.4264514
        ],
        [
          2.8288292,
          50.4263547
        ],
        [
          2.82857,
          50.4262859
        ],
        [
          2.8283108,
          50.4263547
        ],
        [
          2.8282625,
          50.4263774
        ],
        [
          2.827739,
          50.4266242
        ],
        [
          2.8273328,
          50.4268157
        ],
        [
          2.8272154,
          50.426993
        ]
      ]
    ],
    "refs": [
      [
        2.8278781,
        50.4271799
      ],
      [
        2.8280218,
        50.4271104
      ],
      [
        2.8281655,
        50.427041
      ],
      [
        2.8283092,
        50.4269715
      ],
      [
        2.828453,
        50.426902
      ],
      [
        2.8285967,
        50.4268326
      ],
      [
        2.8287404,
        50.4267631
      ]
    ],
    "datum": "median",
    "featherM": 40
  }
};
export const PALETTES = {
  "light": {
    "render": "#e4e0d5",
    "trim": "#efece2",
    "shell": "#c3c0b6",
    "red": "#8f2d30",
    "glass": "#50616a",
    "dial": "#2f6fa8",
    "void": "#33302f",
    "white": "#f2f0ea",
    "brick": "#a35f4b"
  },
  "dark": {
    "render": "#807b75",
    "trim": "#86827c",
    "shell": "#6d6a64",
    "red": "#50191a",
    "glass": "#b98f56",
    "dial": "#1a3d5c",
    "void": "#6f5232",
    "white": "#888481",
    "brick": "#5b3429"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The Art Deco concrete station of 1927, laid out like a steam locomotive lying beside the tracks: a high ribbed barrel vault over the hall, low vaulted ranges either side and an open clock tower as the funnel, in white with dark red joinery. The station name, operator signs, the mosaics inside, tracks and wires are left out. Cityscape: verified. Full 3D world: verified."
};
