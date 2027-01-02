// Arènes d’Arles, Arles. Dimensions and their evidence: docs/3d-top-cities-arenes-d-arles.md
export const SPEC = {
  "id": "arenes-d-arles",
  "name": "Arènes d’Arles",
  "kind": "building",
  "ready": true,
  "origin": [
    4.631222,
    43.67772
  ],
  "height": 32,
  "padM": 80,
  "nearM": 800,
  "frontageBearing": 344,
  "centre": [
    -23.4,
    -3.1
  ],
  "semi": [
    68.1,
    53.2
  ],
  "axisDeg": 75.7,
  "towers": [
    [
      -70.6,
      15.2,
      6.6,
      7.4,
      31.8,
      -15,
      false
    ],
    [
      -39.2,
      -66.6,
      8.6,
      7.4,
      25.7,
      -15,
      true
    ],
    [
      25.3,
      -15.9,
      6.3,
      7.4,
      22.3,
      -16.6,
      false
    ]
  ],
  "terrainPad": {
    "rings": [
      [
        [
          4.6311458,
          43.6771394
        ],
        [
          4.6309672,
          43.6771285
        ],
        [
          4.6307861,
          43.6771599
        ],
        [
          4.6306149,
          43.6772313
        ],
        [
          4.6304653,
          43.6773379
        ],
        [
          4.6303474,
          43.6774725
        ],
        [
          4.6302694,
          43.6776258
        ],
        [
          4.6302364,
          43.6777875
        ],
        [
          4.6302508,
          43.6779464
        ],
        [
          4.6303116,
          43.6780918
        ],
        [
          4.6304146,
          43.6782138
        ],
        [
          4.6305529,
          43.678304
        ],
        [
          4.6307169,
          43.6783563
        ],
        [
          4.6308955,
          43.6783672
        ],
        [
          4.6310766,
          43.6783358
        ],
        [
          4.6312478,
          43.6782644
        ],
        [
          4.6313974,
          43.6781578
        ],
        [
          4.6315153,
          43.6780232
        ],
        [
          4.6315933,
          43.6778699
        ],
        [
          4.6316263,
          43.6777082
        ],
        [
          4.6316119,
          43.6775493
        ],
        [
          4.6315511,
          43.6774039
        ],
        [
          4.6314481,
          43.6772819
        ],
        [
          4.6313098,
          43.6771917
        ]
      ]
    ],
    "refs": [
      [
        4.6310978,
        43.6770732
      ],
      [
        4.6304519,
        43.6773247
      ],
      [
        4.6317188,
        43.6776751
      ],
      [
        4.6301662,
        43.6777649
      ],
      [
        4.6309115,
        43.6784386
      ]
    ],
    "datum": "median",
    "featherM": 12
  }
};
export const PALETTES = {
  "light": {
    "stone": "#c6bba5",
    "trim": "#d2c8b3",
    "shade": "#8f8474",
    "void": "#4b443b",
    "seat": "#a8a297",
    "step": "#989184",
    "stand": "#8d8e8b",
    "sand": "#d6c19b",
    "red": "#9a4036"
  },
  "dark": {
    "stone": "#5d5c57",
    "trim": "#63625f",
    "shade": "#8a6c3f",
    "void": "#3a2f22",
    "seat": "#4f4f50",
    "step": "#474746",
    "stand": "#42464a",
    "sand": "#655f52",
    "red": "#481f1d"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The Roman amphitheatre of Arles: an ellipse of 136 × 106 m with two tiers of sixty open round arches, the upper one left with bare rounded crests since its attic was lost, three square medieval towers standing on the arcade and an open bowl of stone tiers and steel stands round the sand. The ground falls about 3 m round the monument and the arena floor lies about 3 m below the lowest street; the model stands on one level and the sand is drawn just above it, so the lowest tiers are flattened. Broken parts of the inner walk, railings, floodlights and the outer stairs are left out. Sideways galleries behind the arches are not modelled: each arch runs straight through. Cityscape: position, direction, ground contact and hidden map buildings checked in the app on 2026-12-31. Full 3D world: ground contact on the terrain checked in the app on 2026-12-31."
};
