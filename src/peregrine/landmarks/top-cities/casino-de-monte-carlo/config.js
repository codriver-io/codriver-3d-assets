// Casino de Monte-Carlo, Monaco. Dimensions and their evidence: docs/3d-top-cities-casino-de-monte-carlo.md
export const SPEC = {
  "id": "casino-de-monte-carlo",
  "name": "Casino de Monte-Carlo",
  "kind": "building",
  "ready": true,
  "origin": [
    7.428389,
    43.739104
  ],
  "height": 43,
  "belowGradeM": 1.5,
  "padM": 135,
  "nearM": 800,
  "frontageBearing": 307,
  "centre": [
    -11,
    12
  ],
  "axisDeg": 37,
  "terrainPad": {
    "rings": [
      [
        [
          7.4281293,
          43.739341
        ],
        [
          7.4281888,
          43.7393085
        ],
        [
          7.4287821,
          43.7398774
        ],
        [
          7.4290813,
          43.7401195
        ],
        [
          7.4295182,
          43.7398817
        ],
        [
          7.4293482,
          43.7395693
        ],
        [
          7.4287548,
          43.7390004
        ],
        [
          7.4288342,
          43.7389571
        ],
        [
          7.4284676,
          43.7386056
        ],
        [
          7.4277626,
          43.7389895
        ]
      ]
    ],
    "refs": [
      [
        7.4278028,
        43.7387847
      ],
      [
        7.4278552,
        43.7387344
      ]
    ],
    "datum": "median",
    "featherM": 8
  }
};
export const PALETTES = {
  "light": {
    "stone": "#dfd2b0",
    "trim": "#efe4c8",
    "glass": "#5f6b6e",
    "copper": "#7d9b8a",
    "patina": "#617a6d",
    "tile": "#97a183",
    "dome": "#cdb474",
    "gold": "#b8975a",
    "dial": "#efe4c8",
    "pink": "#b9806c",
    "iron": "#465650",
    "deck": "#c3bcaa"
  },
  "dark": {
    "stone": "#666153",
    "trim": "#70706a",
    "glass": "#e6b668",
    "copper": "#3b4c49",
    "patina": "#2e3c3a",
    "tile": "#474f45",
    "dome": "#564929",
    "gold": "#c99b45",
    "dial": "#f0dfae",
    "pink": "#573f39",
    "iron": "#212a2a",
    "deck": "#5c5c5a"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "Belle Époque casino on its square: a cream front with two golden domes and a clock gable over an iron and glass canopy; towards the sea the opera hall with three great arches, a copper dome and two tall slender towers; and a long wing of gaming rooms with copper roofs. Statues, masks, mosaics and the painted tiles are plain silhouettes and flat colours. Lettering, flags, trees, the café terrace and the garden sculptures are left out. The ground falls almost 5 m towards the sea and along the wing; the storey below the square is left out and the ground is brought up to the walls in the 3D world. Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it."
};
