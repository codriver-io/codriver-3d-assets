// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// La Grande Pyramide, La Grande-Motte. Dimensions and their evidence: docs/3d-top-cities-grande-pyramide-la-grande-motte.md
export const SPEC = {
  "id": "grande-pyramide-la-grande-motte",
  "name": "La Grande Pyramide",
  "kind": "building",
  "ready": true,
  "origin": [
    4.07889,
    43.56049
  ],
  "height": 60.6,
  "padM": 90,
  "nearM": 900,
  "frontageBearing": 146,
  "centre": [
    0,
    0
  ],
  "axisDeg": 0,
  "terrainPad": {
    "rings": [
      [
        [
          4.0785181,
          43.5604451
        ],
        [
          4.0787164,
          43.5606517
        ],
        [
          4.0795098,
          43.5609931
        ],
        [
          4.0795842,
          43.5608853
        ],
        [
          4.078952,
          43.5606068
        ],
        [
          4.0787908,
          43.5604631
        ],
        [
          4.0787784,
          43.5603553
        ],
        [
          4.0791627,
          43.5601217
        ],
        [
          4.0790759,
          43.5600319
        ],
        [
          4.0787164,
          43.5602205
        ],
        [
          4.0785553,
          43.5602295
        ],
        [
          4.0783693,
          43.5599959
        ],
        [
          4.0781958,
          43.5600229
        ],
        [
          4.0782454,
          43.5601666
        ],
        [
          4.0783817,
          43.5603014
        ],
        [
          4.078295,
          43.5603912
        ]
      ]
    ],
    "refs": [[4.0793859,43.5600858],[4.0781462,43.5605798]],
    "datum": "median",
    "featherM": 10
  }
};
export const PALETTES = {
  "light": {
    "white": "#eceae4",
    "glass": "#5c6a6c",
    "roof": "#c9c4b8",
    "soffit": "#c7c5bf",
    "green": "#a9bf5e",
    "awning": "#8fb9a8"
  },
  "dark": {
    "white": "#6f7379",
    "glass": "#b79a60",
    "roof": "#5e6062",
    "soffit": "#5e6165",
    "green": "#4f5e32",
    "awning": "#435b59"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The tallest of the white pyramids of the harbour front: three wings of stepped flats, scalloped balconies and a pierced curving skyline that climbs to a curled crest. Bay widths, awning colours and the eyes of the skyline screen follow a simple rule; the ground-floor shops and the garden walls are left out. Cityscape: position, direction, ground contact and hidden map buildings checked in the app on 2026-12-31. Full 3D world: ground contact on the terrain checked in the app on 2026-12-31."
};
