// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Tour Hekla, Puteaux, La Défense. Dimensions and their evidence: docs/3d-top-cities-tour-hekla.md
export const SPEC = {
  "id": "tour-hekla",
  "name": "Tour Hekla",
  "kind": "building",
  "ready": true,
  "origin": [
    2.2352,
    48.889
  ],
  "height": 220,
  "padM": 24,
  "frontageBearing": 135,
  "terrainPad": {
    "rings": [
      [
        [
          2.2344624,
          48.8893068
        ],
        [
          2.2345664,
          48.8894731
        ],
        [
          2.2348176,
          48.8895419
        ],
        [
          2.2349577,
          48.8895798
        ],
        [
          2.2352089,
          48.889511
        ],
        [
          2.2357362,
          48.8892165
        ],
        [
          2.2358402,
          48.8890502
        ],
        [
          2.2357658,
          48.8888252
        ],
        [
          2.2356618,
          48.8886589
        ],
        [
          2.2352492,
          48.8884928
        ],
        [
          2.234998,
          48.888424
        ],
        [
          2.2347468,
          48.8884928
        ],
        [
          2.2346428,
          48.8886591
        ],
        [
          2.2345425,
          48.8888829
        ]
      ]
    ],
    "refs": [
      [
        2.2354642,
        48.8887584
      ],
      [
        2.2354168,
        48.888727
      ],
      [
        2.2353694,
        48.8886956
      ],
      [
        2.235322,
        48.8886642
      ],
      [
        2.2352746,
        48.8886329
      ],
      [
        2.2352272,
        48.8886015
      ],
      [
        2.2351798,
        48.8885701
      ]
    ],
    "datum": "median",
    "featherM": 40
  }
};
export const PALETTES = {
  "light": {
    "glass": "#90a6b8",
    "glassdeep": "#6c869d",
    "fin": "#c6cfd5",
    "metal": "#4a5157",
    "copper": "#b3a48f",
    "void": "#2c3236"
  },
  "dark": {
    "glass": "#46525f",
    "glassdeep": "#38434f",
    "fin": "#7b8389",
    "metal": "#292d30",
    "copper": "#645a4f",
    "void": "#94744c"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "Jean Nouvel’s 220 m tower at La Défense, cut like a crystal: seven leaning folds that swell to a shoulder and close on an open steel crown, each facet hatched with level or upright metal fins, with loggias stacked up the western edge. Signs, neighbouring decks, footbridges and the planting inside the loggias are left out. Cityscape: verified. Full 3D world: verified."
};
