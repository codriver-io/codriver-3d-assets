// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Stade Michel-d’Ornano, Caen. Dimensions and their evidence: docs/3d-top-cities-stade-michel-d-ornano.md
export const SPEC = {
  "id": "stade-michel-d-ornano",
  "name": "Stade Michel-d’Ornano",
  "kind": "building",
  "ready": true,
  "origin": [
    -0.39687,
    49.1795
  ],
  "height": 22.3,
  "padM": 130,
  "frontageBearing": 62,
  "terrainPad": {
    "rings": [
      [
        [
          -0.3985934,
          49.1795341
        ],
        [
          -0.3985487,
          49.1796522
        ],
        [
          -0.3984165,
          49.1798931
        ],
        [
          -0.3983118,
          49.1800594
        ],
        [
          -0.3967951,
          49.1805901
        ],
        [
          -0.3965425,
          49.1806589
        ],
        [
          -0.3962899,
          49.1805901
        ],
        [
          -0.3959734,
          49.1803526
        ],
        [
          -0.3955097,
          49.1797978
        ],
        [
          -0.3953476,
          49.179578
        ],
        [
          -0.3952429,
          49.1794117
        ],
        [
          -0.3951085,
          49.1791105
        ],
        [
          -0.3952132,
          49.1789442
        ],
        [
          -0.396742,
          49.1784092
        ],
        [
          -0.3969946,
          49.1783404
        ],
        [
          -0.3972472,
          49.1784092
        ],
        [
          -0.3974992,
          49.1785669
        ],
        [
          -0.3980906,
          49.1789714
        ],
        [
          -0.3984887,
          49.1793678
        ]
      ]
    ],
    "refs": [
      [
        -0.3962602,
        49.1804019
      ],
      [
        -0.3961081,
        49.1802136
      ],
      [
        -0.3959561,
        49.1800254
      ],
      [
        -0.395804,
        49.1798372
      ],
      [
        -0.3956519,
        49.179649
      ],
      [
        -0.3954998,
        49.1794607
      ],
      [
        -0.3953478,
        49.1792725
      ]
    ],
    "datum": "median",
    "featherM": 40
  }
};
export const PALETTES = {
  "light": {
    "concrete": "#cdc6b8",
    "band": "#cdc6b8",
    "light": "#dcdad3",
    "panel": "#8b9092",
    "blue": "#2f4f86",
    "steel": "#3c659c",
    "glass": "#4b5964",
    "roof": "#4a4d51",
    "dark": "#34383c",
    "seat": "#4f8b63",
    "seat2": "#5a9870",
    "step": "#97948b",
    "apron": "#b3aa98",
    "grass": "#64934a",
    "line": "#eceee9"
  },
  "dark": {
    "concrete": "#736d65",
    "band": "#736d65",
    "light": "#dcdad3",
    "panel": "#4e4f50",
    "blue": "#1a2b4a",
    "steel": "#223856",
    "glass": "#b98f56",
    "roof": "#292a2d",
    "dark": "#1d1f21",
    "seat": "#2c4c36",
    "seat2": "#32543e",
    "step": "#55514c",
    "apron": "#645e54",
    "grass": "#385129",
    "line": "#848380"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The football ground of Caen: four covered stands in one closed ring under a dark roof with rows of long pale rooflights, a concrete skin with blue steelwork and square concrete stair towers standing round the outside. Club badges, banners, names, stand letters, floodlights, screens and railings are left out. Cityscape: verified. Full 3D world: verified."
};
