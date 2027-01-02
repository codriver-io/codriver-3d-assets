// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Gare de Lyon-Saint-Exupéry TGV (Santiago Calatrava, 1994). Dimensions and their evidence: docs/3d-top-cities-gare-lyon-saint-exupery-tgv.md
export const SPEC = {
  "id": "gare-lyon-saint-exupery-tgv",
  "name": "Gare de Lyon-Saint-Exupéry TGV",
  "kind": "building",
  "ready": true,
  "origin": [
    5.0759,
    45.7211
  ],
  "height": 38.3,
  "padM": 245,
  "frontageBearing": 275.7,
  "terrainPad": {
    "rings": [
      [
        [
          5.0757868,
          45.7231331
        ],
        [
          5.0765883,
          45.7229509
        ],
        [
          5.0760311,
          45.7190536
        ],
        [
          5.0751939,
          45.7189856
        ]
      ],
      [
        [
          5.0750191,
          45.7212005
        ],
        [
          5.0755644,
          45.7213973
        ],
        [
          5.0765529,
          45.7214367
        ],
        [
          5.0767577,
          45.7212419
        ],
        [
          5.076681,
          45.7207055
        ],
        [
          5.0764251,
          45.7205429
        ],
        [
          5.0754673,
          45.7207179
        ],
        [
          5.0749884,
          45.720986
        ]
      ],
      [
        [
          5.0766463,
          45.7210641
        ],
        [
          5.0777529,
          45.7209114
        ],
        [
          5.0790653,
          45.7205341
        ],
        [
          5.0788594,
          45.7204083
        ],
        [
          5.0777014,
          45.7207227
        ],
        [
          5.0766206,
          45.7208844
        ]
      ]
    ],
    "refs": [[5.075128,45.7197525],[5.0764147,45.7197525]],
    "datum": "median",
    "featherM": 20
  }
};
export const PALETTES = {
  "light": {
    "skin": "#b6c0c6",
    "seam": "#a3aeb5",
    "steel": "#2f353a",
    "rib": "#2f353a",
    "concrete": "#d9d4c8",
    "shell": "#e2e1db",
    "glass": "#43525c",
    "skylight": "#5a676f",
    "soffit": "#b4bfc4",
    "entry": "#56656c",
    "void": "#3a4044"
  },
  "dark": {
    "skin": "#66707a",
    "seam": "#565f69",
    "steel": "#1b2025",
    "rib": "#1b2025",
    "concrete": "#7d7a72",
    "shell": "#74767a",
    "glass": "#3c4d55",
    "skylight": "#8f7a52",
    "soffit": "#4c5a5a",
    "entry": "#c79a58",
    "void": "#6a5a40"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The airport's high-speed station of 1994, a great steel and glass bird that lands on one concrete point at the west and lifts two wings towards the terminals. The model shows both wings with their black combs, the glazed ridge, the fanned glass, the finned block behind, the 440 m train hall with its glazed lozenges and the whole raised gallery to the terminals. The tracks lie in a cutting about 8.7 m deep that is not modelled: the train hall stands on street level at its true roof height, its low sides shown as a parapet with slots and its two ends as dark mouths. The two access roads pass under the vault through real openings, but the columns there are simplified. The seat of each strut, the pier positions of the gallery (placed clear of the roads), the arch line and the number of fins and mullions are estimated. The small lift and stair shelters beside the hall, balustrades, forecourt furniture, the branch gallery to the car park and all lettering are left out. The interior is not modelled; glass is opaque. Seen in the app on 2026-12-31. Cityscape: near, street and far by day, near at night. Full 3D world: near by day, on a public elevation set and not production's own. Not checked: a real car, MCU2 frame rate."
};
