// Château de Rambouillet, Rambouillet. Dimensions and their evidence: docs/3d-top-cities-chateau-de-rambouillet.md
export const SPEC = {
  "id": "chateau-de-rambouillet",
  "name": "Château de Rambouillet",
  "kind": "building",
  "ready": true,
  "origin": [
    1.8175,
    48.6454
  ],
  "height": 27.5,
  "padM": 44,
  "frontageBearing": 165,
  "terrainPad": {
    "rings": [
      [
        [
          1.8167693,
          48.6456393
        ],
        [
          1.8168755,
          48.6458135
        ],
        [
          1.8171356,
          48.6458863
        ],
        [
          1.817299,
          48.6459084
        ],
        [
          1.8175956,
          48.6458377
        ],
        [
          1.8181148,
          48.6455985
        ],
        [
          1.8182363,
          48.6454175
        ],
        [
          1.8181298,
          48.6452324
        ],
        [
          1.8178731,
          48.6450048
        ],
        [
          1.8176091,
          48.6449278
        ],
        [
          1.8173226,
          48.6449942
        ],
        [
          1.8169379,
          48.6451389
        ],
        [
          1.816821,
          48.6453149
        ]
      ]
    ],
    "refs": [
      [
        1.8176637,
        48.6450972
      ],
      [
        1.8176513,
        48.645095
      ],
      [
        1.817639,
        48.6450928
      ],
      [
        1.8176266,
        48.6450906
      ],
      [
        1.8176143,
        48.6450884
      ],
      [
        1.8176019,
        48.6450862
      ],
      [
        1.8175895,
        48.645084
      ]
    ],
    "datum": "median",
    "featherM": 40
  }
};
export const PALETTES = {
  "light": {
    "stone": "#cdbd98",
    "trim": "#ded2b6",
    "plaster": "#e4dccb",
    "rubble": "#a39b8b",
    "slate": "#4e5560",
    "lead": "#8b9298",
    "brick": "#a75f43",
    "glass": "#55636c",
    "void": "#38332c"
  },
  "dark": {
    "stone": "#736854",
    "trim": "#7c7464",
    "plaster": "#807970",
    "rubble": "#5b554c",
    "slate": "#2c2f35",
    "lead": "#4e5054",
    "brick": "#5e3425",
    "glass": "#b98f56",
    "void": "#6f5232"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The château of Rambouillet as Napoleon left it: two ranges in an L after the third was pulled down, under grey slate mansards with brick chimney stacks, the squat battlemented tower of Francis I at the north end and three slim corner towers under pointed cones towards the gardens. Shutters, climbing plants, the forecourt railings and the small gate lodge are left out; the carving over the garden windows is not modelled. Cityscape: verified. Full 3D world: verified."
};
