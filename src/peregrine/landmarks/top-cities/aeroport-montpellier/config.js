// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Montpellier Méditerranée Airport, Mauguio. Dimensions and their evidence: docs/3d-top-cities-aeroport-montpellier.md
export const SPEC = {
  "id": "aeroport-montpellier",
  "name": "Montpellier Méditerranée Airport",
  "kind": "building",
  "ready": true,
  "origin": [
    3.959285,
    43.578873
  ],
  "height": 34.5,
  "padM": 200,
  "nearM": 900,
  "rangeM": 3000,
  "frontageBearing": 214,
  "centre": [
    0,
    0
  ],
  "axisDeg": 34,
  "tower": [
    152.2,
    106.6
  ],
  "terrainPad": {
    "rings": [
      [
        [
          3.9579063,
          43.5798501
        ],
        [
          3.9588932,
          43.5793679
        ],
        [
          3.9595624,
          43.5791709
        ],
        [
          3.9600128,
          43.5786908
        ],
        [
          3.9602009,
          43.5785555
        ],
        [
          3.9598578,
          43.578203
        ],
        [
          3.9574625,
          43.5793735
        ]
      ],
      [
        [
          3.9612467,
          43.5779154
        ],
        [
          3.9612368,
          43.5778884
        ],
        [
          3.9612095,
          43.5778687
        ],
        [
          3.9611723,
          43.5778615
        ],
        [
          3.9611351,
          43.5778687
        ],
        [
          3.9611079,
          43.5778884
        ],
        [
          3.9610979,
          43.5779154
        ],
        [
          3.9611079,
          43.5779423
        ],
        [
          3.9611351,
          43.5779621
        ],
        [
          3.9611723,
          43.5779693
        ],
        [
          3.9612095,
          43.5779621
        ],
        [
          3.9612368,
          43.5779423
        ]
      ]
    ],
    "refs": [
      [
        3.957938,
        43.5790328
      ],
      [
        3.9586576,
        43.5786811
      ],
      [
        3.9593634,
        43.5783146
      ],
      [
        3.959604,
        43.5792156
      ]
    ],
    "datum": "median",
    "featherM": 12
  }
};
export const PALETTES = {
  "light": {
    "white": "#dfe0dc",
    "blue": "#46596c",
    "glass": "#577480",
    "dark": "#38434b",
    "metal": "#b9bfc1",
    "concrete": "#d6cdb7",
    "roof": "#8b8d8e",
    "gravel": "#a4967f",
    "plant": "#75854f",
    "shrub": "#5f7348",
    "cross": "#a9593e"
  },
  "dark": {
    "white": "#696e75",
    "blue": "#212c39",
    "glass": "#b99c62",
    "dark": "#6b6350",
    "metal": "#575e66",
    "concrete": "#656461",
    "roof": "#41454b",
    "gravel": "#4d4a43",
    "plant": "#37412a",
    "shrub": "#2d3826",
    "cross": "#4f2c21"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The terminal of 1990 with its roof falling to a round pipe eave above planted terraces, the glass-walled older hall with a remnant of its concrete veil and the painted Occitan cross, the panelled second hall, the boarding fan and the control tower. Seen from the forecourt road as a driver arrives. Shrubs, window strips and roof plant follow a simple rule. No lettering, gate letters, airline or aircraft; the car parks with solar roofs and the offices are left to the base map. Cityscape: position, direction, ground contact and hidden map buildings checked in the app on 2026-12-31. Full 3D world: ground contact on the terrain checked in the app on 2026-12-31."
};
