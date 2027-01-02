// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Palais des Festivals et des Congrès, Cannes. Dimensions and their evidence: docs/3d-top-cities-palais-des-festivals-cannes.md
export const SPEC = {
  "id": "palais-des-festivals-cannes",
  "name": "Palais des Festivals et des Congrès",
  "kind": "building",
  "ready": true,
  "origin": [
    7.017,
    43.5505
  ],
  "height": 25.9,
  "padM": 75,
  "nearM": 700,
  "frontageBearing": 65,
  "terrainPad": {
    "rings": [
      [
        [
          7.0168389,
          43.551021
        ],
        [
          7.0168761,
          43.5512815
        ],
        [
          7.0171735,
          43.5512995
        ],
        [
          7.0172479,
          43.5512546
        ],
        [
          7.0175825,
          43.5512276
        ],
        [
          7.01788,
          43.5511558
        ],
        [
          7.0179916,
          43.5512276
        ],
        [
          7.018289,
          43.5511019
        ],
        [
          7.0185369,
          43.5509492
        ],
        [
          7.01876,
          43.550482
        ],
        [
          7.0185121,
          43.5503024
        ],
        [
          7.0181651,
          43.5501766
        ],
        [
          7.0176693,
          43.5501137
        ],
        [
          7.0175206,
          43.5500778
        ],
        [
          7.0171239,
          43.5500688
        ],
        [
          7.0169628,
          43.5502485
        ],
        [
          7.0169504,
          43.5505359
        ],
        [
          7.0168389,
          43.5507695
        ]
      ]
    ],
    "datum": "median",
    "featherM": 8
  }
};
export const PALETTES = {
  "light": {
    "white": "#e3e3de",
    "glass": "#37505f",
    "dark": "#30363b",
    "mullion": "#59666e",
    "roof": "#a69a8c",
    "grey": "#96958f",
    "soffit": "#cfcbc2",
    "step": "#dcdad3",
    "red": "#a3282e"
  },
  "dark": {
    "white": "#8d9094",
    "glass": "#c79a58",
    "dark": "#1c2024",
    "mullion": "#3a4248",
    "roof": "#4b4640",
    "grey": "#45474a",
    "soffit": "#b39a72",
    "step": "#8c8a85",
    "red": "#8a2026"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The festival palace of Cannes, opened in 1982 and re-clad in white in the 2010s: a white auditorium wedge with a leaning panel over the red-carpet stairs and a tall blue glass box beside them, a second leaning slab over the wide steps on the boulevard, a leaning wing at the corner, and a block of deep white decks on splayed legs over the harbour. The posters that cover the front during events, all lettering, the plants on the terraces and the roof machinery in detail are left out. The footbridge to the Rotonde Lérins and the Rotonde itself are not part of the model. The ground floor of the harbour side is simplified. Cityscape: verified. Full 3D world: verified."
};
