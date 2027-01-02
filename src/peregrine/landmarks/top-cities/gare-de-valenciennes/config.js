// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Gare de Valenciennes, Valenciennes. Dimensions and their evidence: docs/3d-top-cities-gare-de-valenciennes.md
export const SPEC = {
  "id": "gare-de-valenciennes",
  "name": "Gare de Valenciennes",
  "kind": "building",
  "ready": true,
  "origin": [
    3.5167,
    50.3636
  ],
  "height": 38,
  "padM": 80,
  "frontageBearing": 107,
  "terrainPad": {
    "rings": [
      [
        [
          3.5164189,
          50.362868
        ],
        [
          3.5165846,
          50.3632123
        ],
        [
          3.5168549,
          50.363771
        ],
        [
          3.5169621,
          50.3639373
        ],
        [
          3.517221,
          50.3640061
        ],
        [
          3.517493,
          50.3639521
        ],
        [
          3.5177519,
          50.3638833
        ],
        [
          3.5178591,
          50.363717
        ],
        [
          3.5176281,
          50.362694
        ],
        [
          3.5175209,
          50.3625277
        ],
        [
          3.517262,
          50.3624589
        ],
        [
          3.517168,
          50.3624569
        ],
        [
          3.517076,
          50.3624779
        ],
        [
          3.5168171,
          50.3625467
        ],
        [
          3.5165731,
          50.3626427
        ],
        [
          3.5165261,
          50.3627017
        ]
      ]
    ],
    "refs": [
      [
        3.517393,
        50.3627217
      ],
      [
        3.517388,
        50.3627113
      ],
      [
        3.5173831,
        50.3627009
      ],
      [
        3.5173781,
        50.3626905
      ],
      [
        3.5173732,
        50.3626801
      ],
      [
        3.5173682,
        50.3626697
      ],
      [
        3.5173633,
        50.3626593
      ]
    ],
    "datum": "median",
    "featherM": 40
  }
};
export const PALETTES = {
  "light": {
    "brickwall": "#a9614a",
    "stone": "#d9cdb2",
    "slate": "#5a5c61",
    "zinc": "#a3a9ab",
    "glass": "#46535d",
    "iron": "#5a6a68",
    "void": "#2d2c2c",
    "white": "#dddcd4",
    "gold": "#c79b3b",
    "brick": "#96543f"
  },
  "dark": {
    "brickwall": "#5f3529",
    "stone": "#7a7162",
    "slate": "#323335",
    "zinc": "#5b5d5e",
    "glass": "#b98f56",
    "iron": "#323a39",
    "void": "#6f5232",
    "white": "#7c7975",
    "gold": "#6f5520",
    "brick": "#542e23"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright",
  "note": "The Flemish-revival station of 1909: a great arched hall in brick and pale stone under a high slate roof, round corner turrets, a clock gable with an open metal belfry behind it, glazed low wings and a tall-roofed house at either end. The station name, the buffet sign, operator signs, flags, tracks, platform canopies and wires are left out. Cityscape: verified. Full 3D world: verified."
};
