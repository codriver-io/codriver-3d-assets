// Basilique Notre-Dame-de-la-Victoire, Saint-Raphaël. Dimensions and their evidence: docs/3d-top-cities-basilique-notre-dame-de-la-victoire-saint-raphael.md
export const SPEC = {
  "id": "basilique-notre-dame-de-la-victoire-saint-raphael",
  "name": "Basilique Notre-Dame-de-la-Victoire",
  "kind": "building",
  "ready": true,
  "origin": [
    6.76664,
    43.42255
  ],
  "height": 42.4,
  "padM": 45,
  "nearM": 700,
  "frontageBearing": 103,
  "centre": [
    0,
    -17.4
  ],
  "axisDeg": 13,
  "terrainPad": {
    "rings": [
      [
        [
          6.7664828,
          43.4227788
        ],
        [
          6.7665549,
          43.422798
        ],
        [
          6.7666336,
          43.4228217
        ],
        [
          6.766754,
          43.4228015
        ],
        [
          6.7667457,
          43.4227752
        ],
        [
          6.767059,
          43.4227227
        ],
        [
          6.7670974,
          43.4226757
        ],
        [
          6.7670696,
          43.4225882
        ],
        [
          6.7670067,
          43.4225582
        ],
        [
          6.7666934,
          43.4226107
        ],
        [
          6.766685,
          43.4225844
        ],
        [
          6.7665646,
          43.4226046
        ],
        [
          6.7665484,
          43.4225778
        ],
        [
          6.766452,
          43.422594
        ],
        [
          6.7664814,
          43.4226868
        ],
        [
          6.7664605,
          43.4227087
        ]
      ]
    ],
    "refs": [
      [
        6.7671267,
        43.42268
      ],
      [
        6.76711,
        43.4226275
      ],
      [
        6.7670933,
        43.422575
      ]
    ],
    "datum": "median",
    "featherM": 7,
    "terraces": [
      {
        "ring": [
          [
            6.7665033,
            43.4228436
          ],
          [
            6.7666384,
            43.4228209
          ],
          [
            6.7665605,
            43.4225758
          ],
          [
            6.7664254,
            43.4225984
          ]
        ],
        "offsetM": -2.4,
        "featherM": 5
      }
    ]
  }
};
export const PALETTES = {
  "light": {
    "stone": "#b98a68",
    "trim": "#d9cdb8",
    "glass": "#565d62",
    "door": "#6d4630",
    "marble": "#8a8580",
    "tile": "#b96b4d",
    "slate": "#61656a",
    "gold": "#c9a14a",
    "scale": "#b5ab9a",
    "dark": "#3b3a3a"
  },
  "dark": {
    "stone": "#574437",
    "trim": "#666462",
    "glass": "#d09c58",
    "door": "#332219",
    "marble": "#414144",
    "tile": "#5e3627",
    "slate": "#232527",
    "gold": "#5e4f27",
    "scale": "#555452",
    "dark": "#1c1c1f"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The Romano-Byzantine basilica by the old port: a brown sandstone front with pale bands, a rose window and twin turrets with scaled stone caps, a gilded Virgin on the gable, and a dark ogival dome with a golden band over the crossing. Our Lady over the front is a plain gilded silhouette. The painted zigzag of the dome band is one gold ring. The ground falls about 3 m from the front to the apse; the walls run down to it. Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it."
};
