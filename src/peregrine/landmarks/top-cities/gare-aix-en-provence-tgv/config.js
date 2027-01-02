// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Gare d’Aix-en-Provence TGV, Aix-en-Provence. Dimensions and their evidence: docs/3d-top-cities-gare-aix-en-provence-tgv.md
export const SPEC = {
  "id": "gare-aix-en-provence-tgv",
  "name": "Gare d’Aix-en-Provence TGV",
  "kind": "building",
  "ready": true,
  "origin": [
    5.3173,
    43.4551
  ],
  "height": 18.5,
  "padM": 100,
  "nearM": 900,
  "frontageBearing": 255,
  "hall": [
    -6,
    -4.5
  ],
  "axisDeg": -15.6,
  "bow": [
    [
      -11.12,
      76.29
    ],
    [
      -12.73,
      -76.87
    ],
    [
      -19.08,
      -76.79
    ],
    [
      -21.68,
      -64.19
    ],
    [
      -22.52,
      -61.45
    ],
    [
      -22.77,
      -58.13
    ],
    [
      -24.22,
      -48.57
    ],
    [
      -25.99,
      -32.92
    ],
    [
      -26.87,
      -20.41
    ],
    [
      -27.22,
      -10.98
    ],
    [
      -27.25,
      3.02
    ],
    [
      -26.85,
      13.95
    ],
    [
      -26.23,
      23.33
    ],
    [
      -25.37,
      32.69
    ],
    [
      -23.77,
      45.2
    ],
    [
      -21.63,
      57.87
    ],
    [
      -20.48,
      63.79
    ],
    [
      -17.55,
      76.39
    ]
  ],
  "terrainPad": {
    "rings": [
      [
        [
          5.3165741,
          43.4557903
        ],
        [
          5.3171508,
          43.4543417
        ],
        [
          5.3178628,
          43.4544923
        ],
        [
          5.3172835,
          43.4559422
        ]
      ]
    ],
    "refs": [
      [
        5.3167431,
        43.4551
      ],
      [
        5.3168298,
        43.4554593
      ],
      [
        5.3169906,
        43.4548305
      ],
      [
        5.317795,
        43.4551898
      ]
    ],
    "datum": "median",
    "featherM": 12
  }
};
export const PALETTES = {
  "light": {
    "roof": "#8b908f",
    "seam": "#9a9f9d",
    "edge": "#7d8281",
    "soffit": "#c2beb4",
    "beam": "#aca89d",
    "steel": "#8b9193",
    "mullion": "#a4aaab",
    "glass": "#7e9696",
    "ribbon": "#5d6a6b",
    "panel": "#b9ab8e",
    "wood": "#8a5f41",
    "hood": "#8f9493"
  },
  "dark": {
    "roof": "#41474c",
    "seam": "#484e53",
    "edge": "#3b4044",
    "soffit": "#6f675a",
    "beam": "#515253",
    "steel": "#41474e",
    "mullion": "#4d535b",
    "glass": "#c9a96c",
    "ribbon": "#b39a68",
    "panel": "#57544b",
    "wood": "#412f22",
    "hood": "#43494e"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "A TGV station under one long metal roof that swells over the tracks, with a bowed western hall behind courses of pale louvre panels, glass towards the platforms and timber columns branching into steel struts. The trunk road and the busway run under both ends of the hall, so its foot is open there. The tracks run about 8 m below the forecourt in reality; the model stands on the forecourt level, and the open middle of the hall is left empty for the map’s railway. Platform canopies outside the roof, footbridges, access roads, the forecourt clock and all signs are left out. Cityscape: position, direction, ground contact and hidden map buildings checked in the app on 2026-12-31. Full 3D world: ground contact on the terrain checked in the app on 2026-12-31."
};
