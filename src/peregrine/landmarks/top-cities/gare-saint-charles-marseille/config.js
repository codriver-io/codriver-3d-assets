// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Gare Saint-Charles, Marseille. Dimensions and their evidence: docs/3d-top-cities-gare-saint-charles-marseille.md
export const SPEC = {
  "id": "gare-saint-charles-marseille",
  "name": "Gare Saint-Charles",
  "kind": "building",
  "ready": true,
  "origin": [
    5.3798246,
    43.3034761
  ],
  "height": 29,
  "padM": 130,
  "nearM": 900,
  "frontageBearing": 235,
  "hall": [
    110,
    60
  ],
  "axisDeg": -35.3,
  "terrainPad": {
    "rings": [
      [
        [
          5.3789036,
          43.3039288
        ],
        [
          5.3788607,
          43.3039062
        ],
        [
          5.3788767,
          43.3038893
        ],
        [
          5.3805319,
          43.3022378
        ],
        [
          5.380685,
          43.3023191
        ],
        [
          5.3806571,
          43.3023469
        ],
        [
          5.380683,
          43.302363
        ],
        [
          5.3811741,
          43.3026216
        ],
        [
          5.3812081,
          43.3025876
        ],
        [
          5.3814778,
          43.3027302
        ],
        [
          5.3815787,
          43.3027836
        ],
        [
          5.3815424,
          43.302819
        ],
        [
          5.3820615,
          43.3030932
        ],
        [
          5.3820897,
          43.303065
        ],
        [
          5.3822507,
          43.3031546
        ],
        [
          5.3823483,
          43.3030577
        ],
        [
          5.3824617,
          43.3031179
        ],
        [
          5.3822993,
          43.3032807
        ],
        [
          5.382382,
          43.3033243
        ],
        [
          5.3823258,
          43.3033806
        ],
        [
          5.3821132,
          43.3032676
        ],
        [
          5.3817378,
          43.3036561
        ],
        [
          5.3804588,
          43.3029783
        ],
        [
          5.3803738,
          43.3030618
        ],
        [
          5.3808779,
          43.303317
        ],
        [
          5.3806142,
          43.3035834
        ],
        [
          5.3805862,
          43.3036359
        ],
        [
          5.3805565,
          43.3036417
        ],
        [
          5.3805214,
          43.3036772
        ],
        [
          5.3802764,
          43.3035465
        ],
        [
          5.3802157,
          43.3035782
        ],
        [
          5.3801123,
          43.3035848
        ],
        [
          5.3800298,
          43.3035578
        ],
        [
          5.3799767,
          43.3035113
        ],
        [
          5.3793368,
          43.3041577
        ]
      ]
    ],
    "refs": [
      [
        5.3805652,
        43.3025778
      ],
      [
        5.3813059,
        43.3029371
      ],
      [
        5.3817996,
        43.3032066
      ],
      [
        5.3800715,
        43.3029371
      ]
    ],
    "datum": "median",
    "featherM": 10
  }
};
export const PALETTES = {
  "light": {
    "stone": "#d5c3a0",
    "trim": "#e0d2b4",
    "joint": "#cbb791",
    "tile": "#8c5b48",
    "zinc": "#8d9290",
    "glass": "#55626a",
    "shutter": "#4b5254",
    "door": "#3d4d5c",
    "hallglass": "#7f8f93",
    "roofglass": "#6f7d83",
    "iron": "#93693a",
    "iron2": "#6e6353",
    "soffit": "#6b665c",
    "pylon": "#cfae78",
    "concrete": "#c9bda6",
    "gravel": "#a8a498",
    "column": "#ddd0b5"
  },
  "dark": {
    "stone": "#646055",
    "trim": "#69675f",
    "joint": "#5f5a4d",
    "tile": "#422d26",
    "zinc": "#42484c",
    "glass": "#7d6c4c",
    "shutter": "#3a3d40",
    "door": "#d8b36a",
    "hallglass": "#c9a866",
    "roofglass": "#8c7a55",
    "iron": "#45331f",
    "iron2": "#34312c",
    "soffit": "#323231",
    "pylon": "#615540",
    "concrete": "#5e5d58",
    "gravel": "#4f5051",
    "column": "#686660"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "Marseille’s main station above the city: an iron and glass train hall with a tiled roof, a stone entrance range with eleven arched doors, crowned pylons at the corners, and the long glazed Halle Honnorat added on the north side. The monumental staircase falls about 14 m below the forecourt level the model stands on, so it is left out and its map outline is cleared. The monumental staircase and its statues are left out: they fall about 15 m below the station forecourt, and Cityscape draws one flat ground. Coats of arms are plain bosses, no lettering, clocks or signs. The rounded office and parking block in the angle is simplified. Platform canopies and tracks are left to the map. Cityscape: position, direction, ground contact and hidden map buildings checked in the app on 2026-12-31. Full 3D world: ground contact on the terrain checked in the app on 2026-12-31."
};
