// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Musée de la Romanité, Nîmes. Dimensions and their evidence: docs/3d-top-cities-musee-de-la-romanite-nimes.md
export const SPEC = {
  "id": "musee-de-la-romanite-nimes",
  "name": "Musée de la Romanité",
  "kind": "building",
  "ready": true,
  "origin": [
    4.359365,
    43.833798
  ],
  "height": 18.4,
  "padM": 120,
  "nearM": 500,
  "frontageBearing": 41,
  "centre": [
    0,
    0
  ],
  "axisDeg": 41,
  "terrainPad": {
    "rings": [
      [
        [
          4.3593217,
          43.8341263
        ],
        [
          4.3598142,
          43.8338175
        ],
        [
          4.3593902,
          43.8334656
        ],
        [
          4.3594108,
          43.8334527
        ],
        [
          4.3587203,
          43.8328795
        ],
        [
          4.3586132,
          43.8329468
        ],
        [
          4.3589858,
          43.8332565
        ],
        [
          4.3589012,
          43.8333091
        ],
        [
          4.3592298,
          43.8335817
        ],
        [
          4.3589083,
          43.8337833
        ]
      ]
    ],
    "refs": [
      [
        4.3594528,
        43.8340762
      ],
      [
        4.3596407,
        43.8339583
      ],
      [
        4.3598005,
        43.8338582
      ]
    ],
    "datum": "median",
    "featherM": 5
  }
};
export const PALETTES = {
  "light": {
    "veil": "#e6e8e8",
    "veil2": "#dfe3e4",
    "veil3": "#ebecea",
    "glass": "#4c5a62",
    "door": "#4c5a62",
    "stone": "#d3c6a8",
    "trim": "#d9d8d3",
    "iron": "#3d4347",
    "deck": "#bab9b4",
    "green": "#7f9160",
    "bush": "#5d7348",
    "tile": "#b8937f"
  },
  "dark": {
    "veil": "#8d8a88",
    "veil2": "#868485",
    "veil3": "#95918c",
    "glass": "#d9b878",
    "door": "#d9b878",
    "stone": "#636159",
    "trim": "#666a70",
    "iron": "#1d2126",
    "deck": "#4f5153",
    "green": "#3c4733",
    "bush": "#2c3826",
    "tile": "#55433b"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "Contemporary museum facing the Roman amphitheatre: a square block wrapped in a rippling veil of pale glass tiles, parted by long lens-shaped openings, above a glazed ground floor; a hollowed garden on the roof and a glass-topped annexe behind an old stone street front, which runs on as a low tiled wing. The 6,700 or so glass strips are drawn as larger tiles in three tones. The sign, the planted garden with its Roman wall and the passage through the building are left out. Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it."
};
