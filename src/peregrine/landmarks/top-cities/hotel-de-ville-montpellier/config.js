// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Hôtel de Ville de Montpellier, Montpellier. Dimensions and their evidence: docs/3d-top-cities-hotel-de-ville-montpellier.md
export const SPEC = {
  "id": "hotel-de-ville-montpellier",
  "name": "Hôtel de Ville de Montpellier",
  "kind": "building",
  "ready": true,
  "origin": [
    3.896774,
    43.598564
  ],
  "height": 35,
  "padM": 60,
  "nearM": 700,
  "frontageBearing": 330,
  "centre": [
    9,
    8.5
  ],
  "axisDeg": 60,
  "terrainPad": {
    "rings": [
      [
        [
          3.8968466,
          43.5989588
        ],
        [
          3.8974234,
          43.5982353
        ],
        [
          3.896897,
          43.5980152
        ],
        [
          3.8963202,
          43.5987388
        ]
      ]
    ],
    "refs": [
      [
        3.8965631,
        43.5988922
      ],
      [
        3.8964557,
        43.5988473
      ],
      [
        3.8972082,
        43.5980831
      ],
      [
        3.8971007,
        43.5980382
      ]
    ],
    "datum": "median",
    "featherM": 10
  }
};
export const PALETTES = {
  "light": {
    "dark": "#434a5a",
    "slate": "#50586a",
    "glass": "#33435a",
    "steel": "#a9adac",
    "mid": "#c4b795",
    "soffit": "#a68f66",
    "screen": "#4a5c9a",
    "purple": "#51447a",
    "louvre": "#cfd4d6",
    "frame": "#8d959b",
    "roof": "#b9b7b0",
    "deck": "#b5ada0",
    "solar": "#3b4c68",
    "plant": "#7e8488"
  },
  "dark": {
    "dark": "#1f2430",
    "slate": "#262b38",
    "glass": "#c7a865",
    "steel": "#4f555b",
    "mid": "#5c5a4f",
    "soffit": "#8b7345",
    "screen": "#33447f",
    "purple": "#4a3d78",
    "louvre": "#616871",
    "frame": "#424952",
    "roof": "#575a5d",
    "deck": "#555555",
    "solar": "#1c2537",
    "plant": "#3b4148"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "A blue-black steel and glass block 93 m long, pierced by a tall passage from the park, a wide opening over its pool and a violet loggia on the square, with slatted sun shades across the park end and a solar canopy on the roof. The building stands in a pool some 13 m below the square on its river side; the model starts at the level of the square, so the pool storeys are left out. The panel mosaic and window strips are placed by a fixed rule; the motto on the loggia and the flags are left out. Cityscape: position, direction, ground contact and hidden map buildings checked in the app on 2026-12-31. Full 3D world: ground contact on the terrain checked in the app on 2026-12-31."
};
