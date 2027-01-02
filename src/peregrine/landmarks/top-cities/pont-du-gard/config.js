// Pont du Gard, Nîmes. Dimensions and their evidence: docs/3d-top-cities-pont-du-gard.md
export const SPEC = {
  "id": "pont-du-gard",
  "name": "Pont du Gard",
  "kind": "building",
  "ready": true,
  "origin": [
    4.535556,
    43.947222
  ],
  "height": 48.9,
  "padM": 14,
  "nearM": 700,
  "rangeM": 3200,
  "frontageBearing": 222,
  "centre": [
    -19,
    -3
  ],
  "axisDeg": 41.7,
  "terrainPad": {
    "rings": [
      [
        [
          4.5352859,
          43.9473303
        ],
        [
          4.5353791,
          43.9472705
        ],
        [
          4.5352961,
          43.9472035
        ],
        [
          4.5352029,
          43.9472632
        ]
      ]
    ],
    "datum": "median",
    "featherM": 6,
    "terraces": [
      {
        "ring": [
          [
            4.5340046,
            43.9482124
          ],
          [
            4.5342095,
            43.9480809
          ],
          [
            4.5340767,
            43.9479736
          ],
          [
            4.5338718,
            43.9481051
          ]
        ],
        "offsetM": 41,
        "featherM": 24
      },
      {
        "ring": [
          [
            4.5365944,
            43.9465511
          ],
          [
            4.5367993,
            43.9464196
          ],
          [
            4.5366665,
            43.9463123
          ],
          [
            4.5364616,
            43.9464438
          ]
        ],
        "offsetM": 44,
        "featherM": 24
      }
    ]
  }
};
export const PALETTES = {
  "light": {
    "stone": "#b39869",
    "pale": "#c1aa80",
    "dark": "#97794f",
    "trim": "#b9a176",
    "soffit": "#8c754f",
    "channel": "#a89c83",
    "paving": "#cbb992",
    "rock": "#a89d88",
    "scrub": "#5a6540",
    "scrub2": "#646e49"
  },
  "dark": {
    "stone": "#544a38",
    "pale": "#5b5344",
    "dark": "#473b2a",
    "trim": "#574f3f",
    "soffit": "#6b5330",
    "channel": "#4f4c45",
    "paving": "#5f5b4d",
    "rock": "#4f4d48",
    "scrub": "#2a3122",
    "scrub2": "#2f3627"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The Roman aqueduct bridge in golden limestone: six broad lower arches, eleven aligned arches above them and a row of small arches carrying the covered water channel, with the narrower 1743-47 bridge against its downstream side. Only people on foot cross it, so no road is fitted to it. On the flat map its two ends stand on short rock outcrops that follow the measured banks. The slight upstream bulge of the upper tiers is left out. Cityscape: position, direction, ground contact and hidden map buildings checked in the app on 2026-12-31. Full 3D world: ground contact on the terrain checked in the app on 2026-12-31."
};
