// Porte d’Auguste, Nîmes. Dimensions and their evidence: docs/3d-top-cities-porte-d-auguste-nimes.md
export const SPEC = {
  "id": "porte-d-auguste-nimes",
  "name": "Porte d’Auguste",
  "kind": "building",
  "ready": true,
  "origin": [
    4.36325,
    43.8394
  ],
  "height": 7.3,
  "padM": 25,
  "nearM": 400,
  "frontageBearing": 96,
  "centre": [
    4,
    0
  ],
  "axisDeg": -84.4,
  "terrainPad": {
    "rings": [
      [
        [
          4.3632992,
          43.8393034
        ],
        [
          4.3632744,
          43.8393052
        ],
        [
          4.3631407,
          43.8393336
        ],
        [
          4.3630029,
          43.8393695
        ],
        [
          4.3630654,
          43.8394437
        ],
        [
          4.3631496,
          43.8394919
        ],
        [
          4.3631935,
          43.8395014
        ],
        [
          4.3633252,
          43.8394948
        ]
      ]
    ],
    "refs": [
      [
        4.3633273,
        43.8393259
      ],
      [
        4.3633371,
        43.8393974
      ],
      [
        4.3633468,
        43.8394689
      ]
    ],
    "datum": "median",
    "featherM": 5
  }
};
export const PALETTES = {
  "light": {
    "stone": "#d8ccb6",
    "worn": "#b9ad99",
    "trim": "#e2d8c6",
    "dark": "#5b5146",
    "niche": "#8d7f6c",
    "cap": "#a8a39a",
    "pave": "#c6b9a2",
    "bronze": "#4f5a50",
    "iron": "#33363a"
  },
  "dark": {
    "stone": "#666460",
    "worn": "#575551",
    "trim": "#6a6a69",
    "dark": "#2b2825",
    "niche": "#423e39",
    "cap": "#4f5052",
    "pave": "#5d5b56",
    "bronze": "#252c2a",
    "iron": "#181a1f"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The Roman gate where the road from Italy entered Nîmes: a weathered limestone wall with two wide cart arches between two low doors with niches, a crumbled cornice, and behind it the paved court with its round basin and a bronze figure of Augustus. The emperor is a plain silhouette of a cast, not a copy. The worn inscription is not modelled and there is no lettering. Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it."
};
