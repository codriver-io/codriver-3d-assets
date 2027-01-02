// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Gare de Douai, Douai. Dimensions and their evidence: docs/3d-top-cities-gare-de-douai.md
export const SPEC = {
  "id": "gare-de-douai",
  "name": "Gare de Douai",
  "kind": "building",
  "ready": true,
  "origin": [
    3.0905,
    50.3718
  ],
  "height": 14.5,
  "padM": 80,
  "frontageBearing": 270.5,
  "terrainPad": {
    "rings": [
      [
        [
          3.0896073,
          50.371313
        ],
        [
          3.0896256,
          50.3720591
        ],
        [
          3.0896317,
          50.3723078
        ],
        [
          3.089739,
          50.3724741
        ],
        [
          3.0899979,
          50.3725429
        ],
        [
          3.0902186,
          50.3725407
        ],
        [
          3.0903134,
          50.3725318
        ],
        [
          3.0905723,
          50.372463
        ],
        [
          3.0906796,
          50.3722967
        ],
        [
          3.090653,
          50.3713255
        ],
        [
          3.0905457,
          50.3711592
        ],
        [
          3.0902868,
          50.3710904
        ],
        [
          3.0901943,
          50.3710758
        ],
        [
          3.0899735,
          50.3710779
        ],
        [
          3.0897146,
          50.3711467
        ]
      ]
    ],
    "refs": [
      [
        3.0898618,
        50.3713847
      ],
      [
        3.0898637,
        50.3715268
      ],
      [
        3.0898657,
        50.3716689
      ],
      [
        3.0898676,
        50.3718111
      ],
      [
        3.0898695,
        50.3719532
      ],
      [
        3.0898715,
        50.3720953
      ],
      [
        3.0898734,
        50.3722374
      ]
    ],
    "datum": "median",
    "featherM": 40
  }
};
export const PALETTES = {
  "light": {
    "brickwall": "#b36a47",
    "brick": "#9c4b34",
    "trim": "#dfd3b6",
    "zinc": "#c4c5c1",
    "red": "#8d2f34",
    "iron": "#59605f",
    "glass": "#4d5b63",
    "white": "#f1efe6",
    "void": "#2f2e2d"
  },
  "dark": {
    "brickwall": "#643a27",
    "brick": "#57291d",
    "trim": "#7d7464",
    "zinc": "#6e6c6a",
    "red": "#4f1a1d",
    "iron": "#323534",
    "glass": "#b98f56",
    "white": "#87837f",
    "void": "#6f5232"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The brick station of the post-war reconstruction: a long four-storey office range with ribbons of cream-framed windows, and before it a ticket hall with seven tall lights in one cream frame and a clock among them. The station name, operator signs, the modern footbridge, the outer platforms and the steel arch on the square are left out. Cityscape: verified. Full 3D world: verified."
};
