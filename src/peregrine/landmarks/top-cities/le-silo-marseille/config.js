// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Le Silo, Marseille. Dimensions and their evidence: docs/3d-top-cities-le-silo-marseille.md
export const SPEC = {
  "id": "le-silo-marseille",
  "name": "Le Silo",
  "kind": "building",
  "ready": true,
  "origin": [
    5.36661,
    43.31063
  ],
  "height": 47.7,
  "padM": 85,
  "nearM": 800,
  "frontageBearing": 192,
  "centre": [
    -13,
    1
  ],
  "axisDeg": 11.75,
  "terrainPad": {
    "rings": [
      [
        [
          5.3665884,
          43.3105534
        ],
        [
          5.3667335,
          43.3110484
        ],
        [
          5.3664285,
          43.3110962
        ],
        [
          5.3662841,
          43.3105988
        ]
      ],
      [
        [
          5.3662841,
          43.3105988
        ],
        [
          5.3661627,
          43.3101944
        ],
        [
          5.3664682,
          43.3101467
        ],
        [
          5.3665884,
          43.3105534
        ]
      ]
    ],
    "refs": [[5.3660545,43.3103605],[5.3666347,43.311187]],
    "datum": "median",
    "featherM": 8
  }
};
export const PALETTES = {
  "light": {
    "wall": "#d6cfbf",
    "trim": "#e0d9ca",
    "roof": "#a49c8e",
    "glass": "#56636b",
    "steel": "#4b4f52",
    "red": "#a5482f",
    "frame": "#93432f",
    "ochre": "#b98140",
    "deck": "#8b857b"
  },
  "dark": {
    "wall": "#656565",
    "trim": "#696a6b",
    "roof": "#4d4c4b",
    "glass": "#c79d5c",
    "steel": "#23272b",
    "red": "#4e2319",
    "frame": "#452119",
    "ochre": "#573f22",
    "deck": "#414141"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "A 1924 grain silo on the port, now a concert hall and offices: two rows of faceted concrete cells on an arcaded base, two elevator towers with cornices, bay windows cut into the southern cells, red steel stairs, footbridges and sheet-metal entrance boxes. Signs and posters are left out. The entrance steelwork is reduced to its main frames and boxes; the concrete ramp beyond the south footbridge follows photograph 4, its length is estimated. Bolted fittings and downpipes are left out. Cityscape: position, direction, ground contact and hidden map buildings checked in the app on 2026-12-31. Full 3D world: ground contact on the terrain checked in the app on 2026-12-31."
};
