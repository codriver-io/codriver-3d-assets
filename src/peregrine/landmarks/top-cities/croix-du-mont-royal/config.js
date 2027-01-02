// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Croix du Mont-Royal. Dimensions and their evidence: docs/3d-top-cities-croix-du-mont-royal.md
export const SPEC = {
  "id": "croix-du-mont-royal",
  "name": "Croix du Mont-Royal",
  "kind": "building",
  "ready": true,
  "origin": [
    -73.5879,
    45.50884
  ],
  "height": 31.4,
  "padM": 14,
  "frontageBearing": 50,
  "footprintless": true,
  "axisDeg": 49.6,
  "terrainPad": {
    "rings": [
      [
        [
          -73.58781,
          45.5088139
        ],
        [
          -73.5878627,
          45.5087769
        ],
        [
          -73.5879373,
          45.5087769
        ],
        [
          -73.58799,
          45.5088139
        ],
        [
          -73.58799,
          45.5088661
        ],
        [
          -73.5879373,
          45.5089031
        ],
        [
          -73.5878627,
          45.5089031
        ],
        [
          -73.58781,
          45.5088661
        ]
      ]
    ],
    "refs": [
      [
        -73.58781,
        45.5088139
      ],
      [
        -73.5878627,
        45.5087769
      ],
      [
        -73.5879373,
        45.5087769
      ],
      [
        -73.58799,
        45.5088139
      ],
      [
        -73.58799,
        45.5088661
      ],
      [
        -73.5879373,
        45.5089031
      ],
      [
        -73.5878627,
        45.5089031
      ],
      [
        -73.58781,
        45.5088661
      ]
    ],
    "datum": "median",
    "featherM": 6
  }
};
export const PALETTES = {
  light: { steel: '#aab3bb', screen: '#c8cdd2', concrete: '#dcdedd', stone: '#8c877d', lamp: '#dddbcf' },
  dark: { steel: '#959ba1', screen: '#666e77', concrete: '#70747a', stone: '#4a4844', lamp: '#fdfcf4' },
};
export const MANIFEST = {
  elevationDatum: 'Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.',
  attribution: 'Original procedural geometry for Codriver; mapped position © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on NRCan HRDEM LiDAR, Open Government Licence – Canada',
  note: "The 31.4 m steel lattice cross of 1924 on the summit of Mount Royal, on its perforated-screen base, outlined by white lamps at night.",
};
