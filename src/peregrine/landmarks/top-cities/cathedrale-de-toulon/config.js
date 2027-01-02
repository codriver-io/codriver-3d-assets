// Cathédrale Notre-Dame-de-la-Seds de Toulon, Toulon. Dimensions and their evidence: docs/3d-top-cities-cathedrale-de-toulon.md
export const SPEC = {
  "id": "cathedrale-de-toulon",
  "name": "Cathédrale Notre-Dame-de-la-Seds de Toulon",
  "kind": "building",
  "ready": true,
  "origin": [
    5.93415,
    43.1216
  ],
  "height": 39.7,
  "padM": 45,
  "nearM": 600,
  "frontageBearing": 198,
  "centre": [
    -7,
    -7
  ],
  "axisDeg": 18.5,
  "terrainPad": {
    "rings": [
      [
        [
          5.9340207,
          43.1219197
        ],
        [
          5.9343101,
          43.121849
        ],
        [
          5.9341453,
          43.1214895
        ],
        [
          5.9342422,
          43.1214659
        ],
        [
          5.9342133,
          43.1214028
        ],
        [
          5.9341164,
          43.1214264
        ],
        [
          5.9338269,
          43.1214971
        ]
      ]
    ],
    "refs": [
      [
        5.9338417,
        43.1214614
      ],
      [
        5.9339584,
        43.1214329
      ],
      [
        5.9341218,
        43.1213929
      ]
    ],
    "datum": "median",
    "featherM": 6
  }
};
export const PALETTES = {
  "light": {
    "stone": "#d6ccb8",
    "trim": "#e8e2d4",
    "cornice": "#a9a092",
    "door": "#4f3628",
    "glass": "#4d565c",
    "iron": "#3d4042",
    "tile": "#a98974",
    "slate": "#6d6a68",
    "dark": "#4a4640",
    "dial": "#f3f0e6"
  },
  "dark": {
    "stone": "#615e57",
    "trim": "#6b6b6a",
    "cornice": "#4f4e4d",
    "door": "#251a15",
    "glass": "#c79a5e",
    "iron": "#1d1f23",
    "tile": "#4f433d",
    "slate": "#333437",
    "dark": "#232222",
    "dial": "#fff0c4"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The cathedral of the old town, its long medieval nave hidden behind a pale baroque front with two pairs of giant columns, an octagonal window and a broken pediment, beside a tall square clock tower with an iron bell cage. The pediment relief and the shells over the side windows are plain rounded shapes. The chapels and houses joined to the church are plain volumes at their measured heights. Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it."
};
