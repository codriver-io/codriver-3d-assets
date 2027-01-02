// Opéra Comédie, Montpellier. Dimensions and their evidence: docs/3d-top-cities-opera-comedie-montpellier.md
export const SPEC = {
  "id": "opera-comedie-montpellier",
  "name": "Opéra Comédie",
  "kind": "building",
  "ready": true,
  "origin": [
    3.878692,
    43.607802
  ],
  "height": 32.7,
  "padM": 75,
  "nearM": 600,
  "frontageBearing": 41.5,
  "centre": [
    2.25,
    -1.95
  ],
  "axisDeg": 41.5,
  "terrainPad": {
    "rings": [
      [
        [
          3.8788679,
          43.6081684
        ],
        [
          3.8791802,
          43.6079685
        ],
        [
          3.8786313,
          43.6074325
        ],
        [
          3.8782002,
          43.6077087
        ]
      ]
    ],
    "refs": [
      [
        3.8789723,
        43.6081616
      ],
      [
        3.8790652,
        43.6081021
      ],
      [
        3.8791581,
        43.6080426
      ]
    ],
    "datum": "median",
    "featherM": 6
  }
};
export const PALETTES = {
  "light": {
    "stone": "#dad1bc",
    "trim": "#e6e0cf",
    "rough": "#cbc1a9",
    "glass": "#69777d",
    "dark": "#6e726f",
    "door": "#2f5f55",
    "zinc": "#a9b0b2",
    "zinc2": "#8f979a",
    "deck": "#b8b1a2",
    "gold": "#8c7f62"
  },
  "dark": {
    "stone": "#63625b",
    "trim": "#696966",
    "rough": "#5c594f",
    "glass": "#e0b970",
    "dark": "#34383b",
    "door": "#162f2d",
    "zinc": "#4f565e",
    "zinc2": "#434a52",
    "deck": "#565756",
    "gold": "#423e34"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "Opera house of 1888 that closes place de la Comédie: rusticated stone front with three tall arched windows between Corinthian columns, a crest with a clock and winged figures, corner pavilions, and behind them stepped zinc roofs over the hall and the stage. Lettering, banners, flags, lamps and café terraces are left out; carved work is reduced to plain shapes. The street falls about 3 m from the square to the back: the model stands level at the square and the ground is brought up to it in the 3D world. Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it."
};
