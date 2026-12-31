// Aqueduc de Roquefavour, Aix-en-Provence. Dimensions and their evidence: docs/3d-top-cities-aqueduc-de-roquefavour.md
export const SPEC = {
  "id": "aqueduc-de-roquefavour",
  "name": "Aqueduc de Roquefavour",
  "kind": "building",
  "ready": true,
  "origin": [
    5.3128,
    43.51637
  ],
  "height": 82.65,
  "padM": 12,
  "nearM": 700,
  "rangeM": 3200,
  "frontageBearing": 282.6,
  "axisDeg": 102.6,
  "north": [
    45.1,
    -189.75
  ],
  "terrainPad": {
    "rings": [
      [
        [
          5.3127703,
          43.5159604
        ],
        [
          5.312743,
          43.5158732
        ],
        [
          5.3126229,
          43.515893
        ],
        [
          5.3126501,
          43.5159801
        ]
      ]
    ],
    "datum": "median",
    "featherM": 6,
    "terraces": [
      {
        "ring": [
          [
            5.3136931,
            43.5186643
          ],
          [
            5.3135172,
            43.5180947
          ],
          [
            5.3130093,
            43.5181774
          ],
          [
            5.3131853,
            43.5187469
          ]
        ],
        "offsetM": 81.5,
        "featherM": 40
      },
      {
        "ring": [
          [
            5.3128434,
            43.51455
          ],
          [
            5.3127405,
            43.5142167
          ],
          [
            5.3121236,
            43.5143164
          ],
          [
            5.3122265,
            43.5146497
          ]
        ],
        "offsetM": 80,
        "featherM": 28
      }
    ]
  }
};
export const PALETTES = {
  "light": {
    "stone": "#dfd7c3",
    "trim": "#ebe5d6",
    "soffit": "#bcb29b",
    "paving": "#c3baa4",
    "deck": "#d6d0c2",
    "rock": "#c8c3b6",
    "scrub": "#8b9270"
  },
  "dark": {
    "stone": "#857d6c",
    "trim": "#948c7b",
    "soffit": "#665e4f",
    "paving": "#777061",
    "deck": "#878070",
    "rock": "#76726a",
    "scrub": "#4a5340"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The largest stone aqueduct in the world, built from 1841 to 1847 to carry the Canal de Marseille over the Arc valley: three tiers of open arches (12, 15 and 53), stepped rusticated buttresses up every pier and a narrow bracketed channel on top. Rustication is suggested by alternating courses. The wooded valley sides are reduced to two narrow rock outcrops under the ends, which follow the LiDAR ground along the deck; the rest of the hills only exists on real terrain. The keeper’s house and the canal beyond the abutments are not modelled. Cityscape: verified. Full 3D world: verified."
};
