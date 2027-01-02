// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Passerelle Simone-de-Beauvoir, Paris. Dimensions and their evidence: docs/3d-top-cities-passerelle-simone-de-beauvoir.md
export const SPEC = {
  "id": "passerelle-simone-de-beauvoir",
  "name": "Passerelle Simone-de-Beauvoir",
  "kind": "bridge",
  "ready": true,
  "origin": [
    2.378,
    48.8353
  ],
  "height": 10,
  "padM": 30,
  "frontageBearing": 140,
  "pedestrianCorridors": [
    {
      "wayIds": [
        593155783
      ],
      "coordinates": [
        [
          2.37963849,
          48.83610597
        ],
        [
          2.3795524,
          48.836059
        ],
        [
          2.378603,
          48.8355411
        ],
        [
          2.3775172,
          48.8349525
        ],
        [
          2.3774679,
          48.8349257
        ]
      ],
      "deckWidthM": 12,
      "halfWidthM": 6,
      "landingTrimM": 1
    },
    {
      "wayIds": [
        593157705
      ],
      "coordinates": [
        [
          2.378603,
          48.8355411
        ],
        [
          2.3785834,
          48.8355549
        ],
        [
          2.37899037,
          48.83577086
        ]
      ],
      "deckWidthM": 7,
      "halfWidthM": 3.5,
      "landingTrimM": 1
    },
    {
      "wayIds": [
        593157708
      ],
      "coordinates": [
        [
          2.37688266,
          48.83465228
        ],
        [
          2.3774285,
          48.8349539
        ],
        [
          2.3774679,
          48.8349257
        ]
      ],
      "deckWidthM": 7,
      "halfWidthM": 3.5,
      "landingTrimM": 1
    },
    {
      "wayIds": [
        699907158
      ],
      "coordinates": [
        [
          2.3774679,
          48.8349257
        ],
        [
          2.3769287,
          48.8346298
        ],
        [
          2.37645932,
          48.83438005
        ]
      ],
      "deckWidthM": 7,
      "halfWidthM": 3.5,
      "landingTrimM": 1
    }
  ],
  "terrainPad": {
    "rings": [
      [
        [
          2.376776,
          48.834635
        ],
        [
          2.377175,
          48.834853
        ],
        [
          2.377306,
          48.83475
        ],
        [
          2.376907,
          48.834531
        ],
        [
          2.376776,
          48.834635
        ]
      ],
      [
        [
          2.37875,
          48.835715
        ],
        [
          2.379349,
          48.836043
        ],
        [
          2.379479,
          48.835939
        ],
        [
          2.378881,
          48.835611
        ],
        [
          2.37875,
          48.835715
        ]
      ]
    ],
    "refs": [[2.376859,48.83447],[2.379114,48.835961]],
    "datum": "median",
    "featherM": 5
  }
};
export const PALETTES = {
  "light": {
    "wood": "#867a6b",
    "steel": "#87929a",
    "rail": "#c3cacc",
    "shade": "#6d7376",
    "stone": "#c6bfae",
    "glass": "#8fb0b0"
  },
  "dark": {
    "wood": "#5a534b",
    "steel": "#555e63",
    "rail": "#7c868a",
    "shade": "#2d3235",
    "stone": "#69645a",
    "glass": "#4f7f82"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "A footbridge over the Seine without a pier in the water, opened in 2006. A shallow arch and a hanging ribbon cross twice, so the walking paths weave through each other and leave an eye-shaped platform over the river. The cable net of the railings is drawn as three thin lines. The number and place of the inclined legs on the quays is estimated from photographs. Cityscape: verified. Full 3D world: verified."
};
