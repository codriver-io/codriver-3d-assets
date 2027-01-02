// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Pont des Arts, Paris. Dimensions and their evidence: docs/3d-top-cities-pont-des-arts.md
export const SPEC = {
  "id": "pont-des-arts",
  "name": "Pont des Arts",
  "kind": "bridge",
  "ready": true,
  "origin": [
    2.3375,
    48.85835
  ],
  "height": 11,
  "padM": 10,
  "nearM": 700,
  "frontageBearing": 288.5,
  "centre": [
    5,
    -12
  ],
  "axisDeg": -71.5,
  "belowGradeM": 3,
  "terrainPad": {
    "rings": [
      [
        [
          2.33709,
          48.8577579
        ],
        [
          2.3371307,
          48.857838
        ],
        [
          2.3373599,
          48.8577875
        ],
        [
          2.3373191,
          48.8577075
        ]
      ],
      [
        [
          2.3378173,
          48.8591229
        ],
        [
          2.337858,
          48.859203
        ],
        [
          2.3380276,
          48.8591656
        ],
        [
          2.3379869,
          48.8590856
        ]
      ]
    ],
    "refs": [
      [
        2.337213,
        48.8577592
      ],
      [
        2.3379235,
        48.8591563
      ]
    ],
    "datum": "median",
    "featherM": 4
  }
};
export const PALETTES = {
  "light": {
    "stone": "#c3bba8",
    "cap": "#cfc8b7",
    "iron": "#3f4a46",
    "rail": "#4b5752",
    "wood": "#a48d6c",
    "wood2": "#8b7555",
    "lamp": "#e6e0c8",
    "gilt": "#b99a55"
  },
  "dark": {
    "stone": "#6b6559",
    "cap": "#726c61",
    "iron": "#232825",
    "rail": "#292f2b",
    "wood": "#5a4c39",
    "wood2": "#4c3f2d",
    "lamp": "#ffd992",
    "gilt": "#66532d"
  }
};
export const MANIFEST = {
  "elevationDatum": "Local y=0 is the low quay; the Seine is about 2.6 m below and the deck 6 m above. Metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The footbridge between the Institut de France and the Louvre: seven shallow steel arches of slender ribs on long stone piers, with a plank deck, lattice railings and lanterns. Rebuilt in 1981–1984 after the first iron bridge of 1804. The glass panels that replaced the love locks are left out, and only the railing lattice is drawn. River and quay levels are set out on LiDAR; the steps at both ends come down to flat ground. Cityscape: verified. Full 3D world: verified."
};
