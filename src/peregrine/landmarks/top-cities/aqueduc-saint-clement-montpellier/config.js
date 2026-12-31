// Aqueduc Saint-Clément (Les Arceaux) and Château d’eau du Peyrou, Montpellier. Dimensions and their evidence: docs/3d-top-cities-aqueduc-saint-clement-montpellier.md
export const SPEC = {
  "id": "aqueduc-saint-clement-montpellier",
  "name": "Aqueduc Saint-Clément (Les Arceaux) and Château d’eau du Peyrou",
  "kind": "building",
  "ready": true,
  "origin": [
    3.8636,
    43.6114
  ],
  "height": 37.9,
  "padM": 200,
  "nearM": 760,
  "rangeM": 2600,
  "frontageBearing": 185.9,
  "bend": [
    -121.7,
    -55.8
  ],
  "eastDeg": 5.88,
  "westDeg": -20.71,
  "tower": [
    563.77,
    -0.35
  ],
  "hex": [
    [
      -0.02,
      -9.1
    ],
    [
      7.94,
      -4.29
    ],
    [
      6.96,
      -2.64
    ],
    [
      6.86,
      2.92
    ],
    [
      7.82,
      4.65
    ],
    [
      -0.14,
      9.09
    ],
    [
      -1.11,
      7.34
    ],
    [
      -5.89,
      4.45
    ],
    [
      -7.81,
      4.42
    ],
    [
      -7.65,
      -4.7
    ],
    [
      -5.95,
      -4.7
    ],
    [
      -1,
      -7.45
    ]
  ],
  "terrainPad": {
    "rings": [
      [
        [
          3.8661807,
          43.6116336
        ],
        [
          3.8663296,
          43.6116246
        ],
        [
          3.8663296,
          43.6115527
        ],
        [
          3.8661807,
          43.6115617
        ]
      ]
    ],
    "featherM": 6,
    "terraces": [
      {
        "ring": [
          [
            3.869079,
            43.6117593
          ],
          [
            3.8695976,
            43.6117207
          ],
          [
            3.8694909,
            43.6109697
          ],
          [
            3.8689723,
            43.6110083
          ]
        ],
        "offsetM": 18.7,
        "featherM": 30
      },
      {
        "ring": [
          [
            3.8684785,
            43.6119219
          ],
          [
            3.8690219,
            43.6118815
          ],
          [
            3.8688817,
            43.6108978
          ],
          [
            3.8683395,
            43.6109383
          ]
        ],
        "offsetM": 12.8,
        "featherM": 12
      },
      {
        "ring": [
          [
            3.8591595,
            43.6112913
          ],
          [
            3.8597972,
            43.6114656
          ],
          [
            3.8599734,
            43.6111296
          ],
          [
            3.8593344,
            43.6109553
          ]
        ],
        "offsetM": 16.5,
        "featherM": 40
      }
    ]
  }
};
export const PALETTES = {
  "light": {
    "stone": "#dbcaa6",
    "trim": "#e8dab9",
    "soffit": "#b7a480",
    "cap": "#c6bda8",
    "paving": "#d5cbb8",
    "rock": "#9d927b",
    "lead": "#bcb3a1",
    "inner": "#cbbd9d"
  },
  "dark": {
    "stone": "#80725a",
    "trim": "#8d7f66",
    "soffit": "#5f5441",
    "cap": "#736c5e",
    "paving": "#857d6e",
    "rock": "#625b4d",
    "lead": "#6f685a",
    "inner": "#c39757"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "Henri Pitot’s aqueduct of 1754 to 1764 across the Arceaux district: two tiers of open arches, three small ones over each large one, ending in the three-arched bridge of 1765 and the six-sided Corinthian water pavilion of the Promenade du Peyrou with its crescent of stairs. Only the 790 m monument in the Arceaux district and the Peyrou pavilion are modelled, not the 14 km of buried or low conduit. The market, plane trees, basin and terrace of the Peyrou are not modelled. Small doorways through the upper piers are left out, and so is the last 30 m of plain wall in the western hill: the model ends there in a raked abutment. On the flat map the pavilion stands on a tall arcaded drum, because the terrace that carries it does not exist there. Cityscape: verified, with a raked west end and an arcaded drum under the pavilion that stand in for the hill. Full 3D world: verified."
};
