// Passerelle Debilly, Paris. Dimensions and their evidence: docs/3d-top-cities-passerelle-debilly.md
export const SPEC = {
  "id": "passerelle-debilly",
  "name": "Passerelle Debilly",
  "kind": "bridge",
  "ready": true,
  "origin": [
    2.297,
    48.86265
  ],
  "height": 15.8,
  "padM": 10,
  "nearM": 700,
  "frontageBearing": 62.6,
  "centre": [
    -5.5,
    10
  ],
  "axisDeg": 62.6,
  "belowGradeM": 3,
  "terrainPad": {
    "rings": [
      [
        [
          2.2965429,
          48.8631523
        ],
        [
          2.296602,
          48.8630774
        ],
        [
          2.2964686,
          48.8630319
        ],
        [
          2.2964095,
          48.8631069
        ]
      ],
      [
        [
          2.2973812,
          48.8620884
        ],
        [
          2.2974403,
          48.8620135
        ],
        [
          2.2973069,
          48.861968
        ],
        [
          2.2972478,
          48.862043
        ]
      ]
    ],
    "refs": [
      [
        2.2964913,
        48.8631105
      ],
      [
        2.2973585,
        48.8620099
      ]
    ],
    "datum": "median",
    "featherM": 4
  }
};
export const PALETTES = {
  "light": {
    "steel": "#bcc3c5",
    "rail": "#a9b1b3",
    "stone": "#c0b8a6",
    "cap": "#cdc6b6",
    "wood": "#9b8465",
    "tile": "#4f7f78",
    "lamp": "#e6e0c8"
  },
  "dark": {
    "steel": "#676968",
    "rail": "#5d605f",
    "stone": "#6a6358",
    "cap": "#716b60",
    "wood": "#554736",
    "tile": "#2b4540",
    "lamp": "#ffd992"
  }
};
export const MANIFEST = {
  "elevationDatum": "Local y=0 is the low quay; the Seine is about 2.6 m below and the deck about 7 m above. Metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The steel footbridge of the 1900 world fair beside the Eiffel Tower: one high lattice arch over the river, two half arches to the banks, a timber deck hung between them, and four stone bank towers with green tiles. Rivets, tile patterns and temporary event structures are left out. The steps at both ends come down to flat ground. Cityscape: verified. Full 3D world: verified."
};
