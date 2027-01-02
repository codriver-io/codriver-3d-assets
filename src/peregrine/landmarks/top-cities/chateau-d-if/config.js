// Château d'If, Marseille. Dimensions and their evidence: docs/3d-top-cities-chateau-d-if.md
export const SPEC = {
  "id": "chateau-d-if",
  "name": "Château d'If",
  "kind": "building",
  "ready": true,
  "origin": [
    5.326278,
    43.279722
  ],
  "height": 46.3,
  "padM": 170,
  "nearM": 900,
  "frontageBearing": 83,
  "castle": [
    -92,
    -14,
    -7
  ],
  "quay": [
    [
      1.9,
      -50.8
    ],
    [
      -3.8,
      -57.5
    ],
    [
      2.9,
      -68
    ],
    [
      22.1,
      -82
    ],
    [
      35.1,
      -78.2
    ],
    [
      37,
      -62.3
    ],
    [
      31,
      -58
    ],
    [
      18,
      -58
    ]
  ],
  "turret": [
    [
      -38.6,
      -49.5
    ],
    [
      -32.4,
      -49.4
    ],
    [
      -31.7,
      -50.8
    ],
    [
      -37.1,
      -55.2
    ],
    [
      -40.5,
      -50.5
    ]
  ],
  "gateWalls": [
    [
      [
        -3,
        -44.8
      ],
      [
        -13.2,
        -42.9
      ],
      7.5,
      15.6
    ],
    [
      [
        -13.2,
        -42.9
      ],
      [
        -23.3,
        -40.2
      ],
      10.5,
      16.6
    ],
    [
      [
        -13.7,
        -54.6
      ],
      [
        -21.7,
        -44.7
      ],
      6,
      10.6
    ],
    [
      [
        -21.7,
        -44.7
      ],
      [
        -25.7,
        -50.5
      ],
      5,
      11.5
    ]
  ],
  "houses": [
    [
      -27.7,
      5.8,
      -33,
      27,
      15,
      16.5,
      24.4,
      2.1,
      "tile",
      6
    ],
    [
      -9,
      -30.4,
      -14,
      21,
      14,
      14,
      20.9,
      1.5,
      "slab",
      0
    ],
    [
      -32.4,
      -36,
      49,
      15,
      5.2,
      16,
      21.6,
      1.6,
      "tile",
      3
    ],
    [
      -24,
      -29.6,
      0,
      9,
      4.6,
      16,
      21.6,
      1.4,
      "tile",
      0
    ]
  ],
  "terrainPad": {
    "rings": [
      [
        [
          5.324279,
          43.2806383
        ],
        [
          5.3279315,
          43.2806383
        ],
        [
          5.3279315,
          43.2788955
        ],
        [
          5.324279,
          43.2788955
        ]
      ]
    ],
    "refs": [
      [
        5.3243037,
        43.2789135
      ],
      [
        5.3279068,
        43.2789135
      ],
      [
        5.3279068,
        43.2806203
      ],
      [
        5.3243037,
        43.2806203
      ]
    ],
    "datum": "median",
    "featherM": 10
  }
};
export const PALETTES = {
  "light": {
    "rock": "#beb49f",
    "scrub": "#7c7b5b",
    "earth": "#b0a58c",
    "stone": "#c0ad89",
    "trim": "#d2c5a6",
    "terrace": "#b9ab91",
    "plaster": "#d3c3a2",
    "tile": "#93563f",
    "slab": "#a39d90",
    "white": "#e4e0d6",
    "red": "#a5473d",
    "glass": "#4b4740"
  },
  "dark": {
    "rock": "#595854",
    "scrub": "#3a3c30",
    "earth": "#53514a",
    "stone": "#5a5549",
    "trim": "#636158",
    "terrace": "#57544d",
    "plaster": "#636056",
    "tile": "#452a21",
    "slab": "#4d4d4c",
    "white": "#6b6e71",
    "red": "#4e2320",
    "glass": "#b98f55"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The island fortress in the bay of Marseille: a square castle round a small court with three round towers, the north-west one taller, on a white limestone rock ringed by ramparts, with the lighthouse at its eastern tip. The whole island is one model standing on the sea: rock, scrub and ramparts are simplified from the public height model. Left out: garden walls, railings, solar panels, the cistern slab, paths, signs and mooring gear. Rubble masonry is plain colour. Cityscape: position, direction, ground contact and hidden map buildings checked in the app on 2026-12-31. Full 3D world: ground contact on the terrain checked in the app on 2026-12-31."
};
