// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Marseille Provence Airport, Marignane. Dimensions and their evidence: docs/3d-top-cities-aeroport-marseille-provence.md
export const SPEC = {
  "id": "aeroport-marseille-provence",
  "name": "Marseille Provence Airport",
  "kind": "building",
  "ready": true,
  "origin": [
    5.2215,
    43.4415
  ],
  "height": 48.5,
  "padM": 330,
  "nearM": 1100,
  "rangeM": 3500,
  "frontageBearing": 45,
  "centre": [
    30,
    20
  ],
  "axisDeg": 45,
  "terrainPad": {
    "rings": [
      [
        [
          5.221355,
          43.4422922
        ],
        [
          5.2227198,
          43.4413013
        ],
        [
          5.2218011,
          43.4406343
        ],
        [
          5.2208214,
          43.4413458
        ],
        [
          5.2209263,
          43.4414219
        ],
        [
          5.220069,
          43.4420445
        ],
        [
          5.2205064,
          43.4423621
        ],
        [
          5.2209789,
          43.442019
        ]
      ],
      [
        [
          5.2196141,
          43.4430735
        ],
        [
          5.2197715,
          43.4429591
        ],
        [
          5.219684,
          43.4428956
        ],
        [
          5.2200209,
          43.4426511
        ],
        [
          5.2203533,
          43.4428925
        ],
        [
          5.2204451,
          43.4428257
        ],
        [
          5.2201565,
          43.4426161
        ],
        [
          5.2205064,
          43.4423621
        ],
        [
          5.2203839,
          43.4422732
        ],
        [
          5.220069,
          43.4425018
        ],
        [
          5.2196228,
          43.4426987
        ],
        [
          5.2195353,
          43.4426352
        ],
        [
          5.2194216,
          43.4427177
        ],
        [
          5.2195266,
          43.442794
        ],
        [
          5.2193866,
          43.4429084
        ]
      ]
    ],
    "refs": [
      [
        5.2229847,
        43.4416797
      ],
      [
        5.2219949,
        43.442039
      ],
      [
        5.2212526,
        43.4424881
      ],
      [
        5.2238507,
        43.4407813
      ]
    ],
    "datum": "median",
    "featherM": 15
  }
};
export const PALETTES = {
  "light": {
    "concrete": "#b9b3a4",
    "white": "#d9d9d3",
    "fin": "#cfd0cb",
    "roof": "#a19f97",
    "deck": "#8f8e88",
    "glass": "#6d868c",
    "glass2": "#83a0a8",
    "sky": "#c9d6d8",
    "pier": "#c2b8a2",
    "slate": "#6e6a63",
    "light2": "#e4e8e6",
    "steel": "#7a8286",
    "dark": "#39424a",
    "louvre": "#c3c5c2",
    "cab": "#6e5a4c"
  },
  "dark": {
    "concrete": "#575857",
    "white": "#666a70",
    "fin": "#61666c",
    "roof": "#4c4e50",
    "deck": "#434648",
    "glass": "#b8a06e",
    "glass2": "#cdb57f",
    "sky": "#a89462",
    "pier": "#5b5a56",
    "slate": "#343434",
    "light2": "#c6b180",
    "steel": "#394047",
    "dark": "#4a4438",
    "louvre": "#5c6167",
    "cab": "#342c28"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "Terminal 1 seen from the road and the apron: the 1961 concrete hall, the new glass hall under one skylit roof, the 1992 hall and pier, the apron gallery with round gate towers, and both control towers. Terminal 2, the car parks, aircraft, passenger bridges and vehicles are left out, and there are no names, logos or signs. The new central hall opened in 2024 and is newer than the LiDAR survey: its plan is the mapped outline, its height the published 22 m, its details simplified. Rooftop plant is reduced to plain boxes. Cityscape: position, direction, ground contact and hidden map buildings checked in the app on 2026-12-31. Full 3D world: ground contact on the terrain checked in the app on 2026-12-31."
};
