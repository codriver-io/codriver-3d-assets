// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Théâtre antique d'Orange, Orange. Dimensions and their evidence: docs/3d-top-cities-theatre-antique-d-orange.md
export const SPEC = {
  "id": "theatre-antique-d-orange",
  "name": "Théâtre antique d'Orange",
  "kind": "building",
  "ready": true,
  "origin": [
    4.80884,
    44.13576
  ],
  "height": 36.1,
  "padM": 90,
  "nearM": 700,
  "frontageBearing": 346.2,
  "centre": [
    3.98,
    -0.98
  ],
  "axisDeg": -13.8,
  "terrainPad": {
    "rings": [
      [
        [
          4.8081508,
          44.1359586
        ],
        [
          4.8094223,
          44.1361827
        ],
        [
          4.809479,
          44.1360169
        ],
        [
          4.8094447,
          44.1359777
        ],
        [
          4.8094592,
          44.1359176
        ],
        [
          4.8094618,
          44.1358567
        ],
        [
          4.8094527,
          44.1357962
        ],
        [
          4.8094319,
          44.1357371
        ],
        [
          4.8093997,
          44.1356808
        ],
        [
          4.8093571,
          44.1356281
        ],
        [
          4.8093753,
          44.1355791
        ],
        [
          4.8093061,
          44.1355251
        ],
        [
          4.8092263,
          44.1354794
        ],
        [
          4.8091375,
          44.1354431
        ],
        [
          4.809042,
          44.1354169
        ],
        [
          4.8089421,
          44.1354016
        ],
        [
          4.8088401,
          44.1353975
        ],
        [
          4.8087384,
          44.1354046
        ],
        [
          4.8086395,
          44.135423
        ],
        [
          4.8085456,
          44.135452
        ],
        [
          4.8084591,
          44.135491
        ],
        [
          4.8083819,
          44.135539
        ],
        [
          4.8083159,
          44.135595
        ],
        [
          4.8083604,
          44.1356538
        ],
        [
          4.8083311,
          44.1356921
        ],
        [
          4.8083075,
          44.1357323
        ],
        [
          4.80829,
          44.1357741
        ],
        [
          4.8082075,
          44.1357928
        ]
      ]
    ],
    "refs": [
      [
        4.8084057,
        44.1360535
      ],
      [
        4.8087704,
        44.1361178
      ],
      [
        4.809135,
        44.136182
      ]
    ],
    "datum": "median",
    "featherM": 4
  }
};
export const PALETTES = {
  "light": {
    "stone": "#c2ab86",
    "trim": "#cfba97",
    "seat": "#bcb5a6",
    "sand": "#d6c49e",
    "wood": "#8a6f52",
    "marble": "#ddd5c4",
    "dark": "#4a3f33",
    "glass": "#57493a",
    "tile": "#bd7550",
    "roof": "#b9c0c2",
    "metal": "#8d9294",
    "rock": "#b3a68a",
    "grass": "#7f8a5c"
  },
  "dark": {
    "stone": "#5e523f",
    "trim": "#635948",
    "seat": "#585958",
    "sand": "#656054",
    "wood": "#41362b",
    "marble": "#686868",
    "dark": "#231f1b",
    "glass": "#a87c44",
    "tile": "#59392a",
    "roof": "#575e67",
    "metal": "#42484e",
    "rock": "#545149",
    "grass": "#3c4431"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "Roman theatre of the first century: a closed ochre wall more than a hundred metres long and thirty-six metres high towards the town, with arches at its foot and two rows of stone brackets, tiled side blocks, a modern glazed roof over the stage and a half round of stone seats cut into the hill. The remains of the arch beside the west end, the ruins further west and the park on the hill are not part of the model. The rock behind the seats is a short bank; in the 3D world the real hill stands there. Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it."
};
