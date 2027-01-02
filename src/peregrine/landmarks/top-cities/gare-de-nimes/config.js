// Gare de Nîmes, Nîmes. Dimensions and their evidence: docs/3d-top-cities-gare-de-nimes.md
export const SPEC = {
  "id": "gare-de-nimes",
  "name": "Gare de Nîmes",
  "kind": "building",
  "ready": true,
  "origin": [
    4.36634,
    43.832516
  ],
  "height": 18.8,
  "padM": 60,
  "nearM": 800,
  "frontageBearing": 310,
  "hall": [
    -22,
    -6
  ],
  "axisDeg": -50,
  "viaduct": [
    [
      -77.86,
      54.15
    ],
    [
      -21.8,
      54.78
    ],
    [
      -13.09,
      53.93
    ],
    [
      -13.41,
      62.62
    ],
    [
      12.75,
      62.91
    ],
    [
      12.77,
      54.3
    ],
    [
      32.35,
      55.18
    ],
    [
      92.89,
      55.76
    ],
    [
      110.99,
      52.51
    ],
    [
      205.78,
      30.52
    ],
    [
      229.06,
      27.31
    ],
    [
      227.46,
      10.81
    ],
    [
      52.14,
      4.58
    ],
    [
      52.39,
      -0.65
    ],
    [
      -52.76,
      -2.38
    ],
    [
      -52.71,
      2.38
    ],
    [
      -238.42,
      -0.5
    ],
    [
      -240.23,
      20.84
    ],
    [
      -154.26,
      34.61
    ],
    [
      -126.55,
      43.92
    ],
    [
      -117.78,
      46.25
    ],
    [
      -117.65,
      53.67
    ]
  ],
  "terrainPad": {
    "rings": [
      [
        [
          4.3659593,
          43.8317214
        ],
        [
          4.3664757,
          43.8321684
        ],
        [
          4.3665561,
          43.832116
        ],
        [
          4.3667683,
          43.8322944
        ],
        [
          4.3666862,
          43.8323442
        ],
        [
          4.3673415,
          43.8328872
        ],
        [
          4.3680043,
          43.8338097
        ],
        [
          4.3681601,
          43.8339885
        ],
        [
          4.3679899,
          43.8340727
        ],
        [
          4.366527,
          43.8329023
        ],
        [
          4.3664792,
          43.8329342
        ],
        [
          4.365621,
          43.8322205
        ],
        [
          4.3656668,
          43.8321934
        ],
        [
          4.3641528,
          43.8309321
        ],
        [
          4.3643419,
          43.8307964
        ],
        [
          4.3651615,
          43.8313085
        ],
        [
          4.3655644,
          43.8314924
        ],
        [
          4.3656363,
          43.8314503
        ]
      ]
    ],
    "refs": [
      [
        4.3658419,
        43.8326957
      ],
      [
        4.3655928,
        43.8323363
      ],
      [
        4.3668381,
        43.831977
      ],
      [
        4.3665891,
        43.8330999
      ]
    ],
    "datum": "median",
    "featherM": 10
  }
};
export const PALETTES = {
  "light": {
    "stone": "#d3c8b2",
    "trim": "#ddd3bf",
    "viaduct": "#b9ad97",
    "glass": "#56636a",
    "void": "#56636a",
    "lattice": "#767b79",
    "louvre": "#6f7270",
    "roof": "#857b76",
    "soffit": "#5d5751",
    "white": "#d8d6ce",
    "wood": "#c6baa1",
    "tile": "#a56f4f",
    "ballast": "#8f877c",
    "platform": "#aaa497"
  },
  "dark": {
    "stone": "#63625e",
    "trim": "#686765",
    "viaduct": "#575550",
    "glass": "#c79a58",
    "void": "#283138",
    "lattice": "#8a7550",
    "louvre": "#3a3d3c",
    "roof": "#3f3c3f",
    "soffit": "#2c2b2b",
    "white": "#7c7c78",
    "wood": "#5d5b55",
    "tile": "#4e362a",
    "ballast": "#434242",
    "platform": "#505050"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The railway station of Nîmes, built into a long stone viaduct opposite the avenue Feuchères: a front about 105 m long with an arcade of 23 round arches, round-headed windows, a clock in the middle bay and a row of small pediments, and behind it a shallow curved train hall at track level. Flagpoles, lettering, signs, catenary and trains are left out. The tracks on the viaduct are four simplified pairs of rails on ballast, set out by eye between the platforms; the staggered wall between the viaduct arches and the shops inside them are not modelled. The viaduct ends where the mapped station outline ends. Cityscape: position, direction, ground contact and hidden map buildings checked in the app on 2026-12-31. Full 3D world: ground contact on the terrain checked in the app on 2026-12-31."
};
