// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Aéroport de Rennes-Bretagne, Saint-Jacques-de-la-Lande. Dimensions and their evidence: docs/3d-top-cities-aeroport-de-rennes.md
export const SPEC = {
  "id": "aeroport-de-rennes",
  "name": "Aéroport de Rennes-Bretagne",
  "kind": "building",
  "ready": true,
  "origin": [
    -1.72602,
    48.06833
  ],
  "height": 13.1,
  "padM": 75,
  "frontageBearing": 191.6,
  "terrainPad": {
    "rings": [
      [
        [
          -1.7272275,
          48.068248
        ],
        [
          -1.7271245,
          48.068613
        ],
        [
          -1.7270221,
          48.0687793
        ],
        [
          -1.726775,
          48.0688481
        ],
        [
          -1.7261408,
          48.0687679
        ],
        [
          -1.725162,
          48.0686441
        ],
        [
          -1.7249149,
          48.0685753
        ],
        [
          -1.7248125,
          48.068409
        ],
        [
          -1.7249145,
          48.068044
        ],
        [
          -1.7250169,
          48.0678777
        ],
        [
          -1.725264,
          48.0678089
        ],
        [
          -1.725323,
          48.0678029
        ],
        [
          -1.725595,
          48.0678369
        ],
        [
          -1.726878,
          48.0680129
        ],
        [
          -1.7271251,
          48.0680817
        ]
      ]
    ],
    "refs": [
      [
        -1.7254062,
        48.0679709
      ],
      [
        -1.7256362,
        48.0680027
      ],
      [
        -1.7258662,
        48.0680344
      ],
      [
        -1.7260962,
        48.0680662
      ],
      [
        -1.7263263,
        48.068098
      ],
      [
        -1.7265563,
        48.0681297
      ],
      [
        -1.7267863,
        48.0681615
      ]
    ],
    "datum": "median",
    "featherM": 40
  }
};
export const PALETTES = {
  "light": {
    "roof": "#b4b9bb",
    "white": "#eceeec",
    "glass": "#4c6f69",
    "louvre": "#a2a49b",
    "frame": "#6d7477",
    "blind": "#d5d3ca",
    "concrete": "#a19e97"
  },
  "dark": {
    "roof": "#656667",
    "white": "#848382",
    "glass": "#b98f56",
    "louvre": "#5b5a55",
    "frame": "#3d4041",
    "blind": "#77746f",
    "concrete": "#5a5753"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The passenger terminal: two square halls under broad metal roofs that bow down towards the outer corners, green glazing below and louvred clerestories above, joined by a lower white link facing the apron. The airport name, airlines, aircraft, vehicles, planting and the control tower, which stands more than 100 m away, are left out. Cityscape: verified. Full 3D world: verified."
};
