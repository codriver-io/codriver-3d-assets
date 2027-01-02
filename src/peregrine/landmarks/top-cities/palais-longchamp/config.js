// Palais Longchamp, Marseille. Dimensions and their evidence: docs/3d-top-cities-palais-longchamp.md
export const SPEC = {
  "id": "palais-longchamp",
  "name": "Palais Longchamp",
  "kind": "building",
  "ready": true,
  "origin": [
    5.3945,
    43.3043
  ],
  "height": 34.6,
  "padM": 80,
  "nearM": 800,
  "frontageBearing": 240,
  "centre": [
    2,
    2
  ],
  "axisDeg": 240,
  "terrainPad": {
    "rings": [
      [
        [
          5.393549,
          43.3045513
        ],
        [
          5.3937329,
          43.3043428
        ],
        [
          5.3939875,
          43.3044623
        ],
        [
          5.3939999,
          43.3044613
        ],
        [
          5.3940718,
          43.3043892
        ],
        [
          5.3941731,
          43.3044299
        ],
        [
          5.3941847,
          43.3044395
        ],
        [
          5.3941142,
          43.3045135
        ],
        [
          5.3941179,
          43.304524
        ],
        [
          5.3943779,
          43.3046405
        ],
        [
          5.3943689,
          43.3046502
        ],
        [
          5.3943774,
          43.3046544
        ],
        [
          5.3942056,
          43.3048479
        ],
        [
          5.3941976,
          43.3048442
        ],
        [
          5.3941874,
          43.3048559
        ],
        [
          5.3940555,
          43.3047936
        ],
        [
          5.394105,
          43.3047383
        ],
        [
          5.3937243,
          43.3045577
        ],
        [
          5.3936745,
          43.3046156
        ]
      ],
      [
        [
          5.3948885,
          43.3040306
        ],
        [
          5.3946484,
          43.3039163
        ],
        [
          5.3946357,
          43.3039178
        ],
        [
          5.3945697,
          43.3039992
        ],
        [
          5.394553,
          43.3039972
        ],
        [
          5.3944501,
          43.3039441
        ],
        [
          5.3945202,
          43.3038683
        ],
        [
          5.3945179,
          43.3038594
        ],
        [
          5.3942577,
          43.3037439
        ],
        [
          5.3944468,
          43.303525
        ],
        [
          5.3944584,
          43.3035379
        ],
        [
          5.3945746,
          43.3035862
        ],
        [
          5.3945246,
          43.3036443
        ],
        [
          5.3949112,
          43.3038224
        ],
        [
          5.3949596,
          43.3037665
        ],
        [
          5.3950868,
          43.3038259
        ],
        [
          5.3950875,
          43.3038379
        ],
        [
          5.3949192,
          43.3040311
        ],
        [
          5.3949112,
          43.3040274
        ],
        [
          5.3949027,
          43.3040371
        ]
      ],
      [
        [
          5.3940784,
          43.3036588
        ],
        [
          5.3935599,
          43.3043123
        ],
        [
          5.3944151,
          43.3046717
        ],
        [
          5.3949336,
          43.3040182
        ]
      ]
    ],
    "refs": [
      [
        5.3938211,
        43.3043449
      ],
      [
        5.3942284,
        43.3042551
      ],
      [
        5.3942531,
        43.303743
      ],
      [
        5.3940062,
        43.3041203
      ]
    ],
    "datum": "median",
    "featherM": 10
  }
};
export const PALETTES = {
  "light": {
    "stone": "#d8cbb0",
    "trim": "#e3d9c4",
    "joint": "#cdbf9f",
    "statue": "#dcd3c2",
    "zinc": "#8d959b",
    "glass": "#5b6a72",
    "void": "#5b5346",
    "rock": "#5f4a39",
    "foam": "#a9b6b6",
    "water": "#6d8f8b"
  },
  "dark": {
    "stone": "#66635d",
    "trim": "#6b6a68",
    "joint": "#605e54",
    "statue": "#676767",
    "zinc": "#424952",
    "glass": "#c99f5c",
    "void": "#a8834c",
    "rock": "#2d241e",
    "foam": "#4f5960",
    "water": "#33464a"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "A Second Empire water palace: a triumphal arch over a rock cascade, two quarter-circle colonnades and end pavilions, and the two museums on either side. The garden falls about 12 m from the park behind to the basin in front; the model stands on one level, the museum forecourt, so the lower cascade, basin and lawns are left out. The pool at the foot of the rock is drawn at that level. Statues and reliefs are plain turned figures; inscriptions are left out. Cityscape: position, direction, ground contact and hidden map buildings checked in the app on 2026-12-31. Full 3D world: ground contact on the terrain checked in the app on 2026-12-31."
};
