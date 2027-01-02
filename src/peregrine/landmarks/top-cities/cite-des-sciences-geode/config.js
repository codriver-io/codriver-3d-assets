// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Cité des sciences et de l’Industrie and La Géode, Paris. Dimensions and their evidence: docs/3d-top-cities-cite-des-sciences-geode.md
export const SPEC = {
  "id": "cite-des-sciences-geode",
  "name": "Cité des sciences et de l’Industrie and La Géode",
  "kind": "building",
  "ready": true,
  "origin": [
    2.388,
    48.8955
  ],
  "height": 50,
  "padM": 180,
  "frontageBearing": 322.5,
  "terrainPad": {
    "rings": [
      [
        [
          2.3889324,
          48.8969441
        ],
        [
          2.3900636,
          48.8959749
        ],
        [
          2.3869958,
          48.8944273
        ],
        [
          2.3858646,
          48.8953965
        ]
      ],
      [
        [
          2.3888563,
          48.8949582
        ],
        [
          2.3892805,
          48.8945947
        ],
        [
          2.3884783,
          48.89419
        ],
        [
          2.3880541,
          48.8945535
        ]
      ]
    ],
    "datum": "median",
    "featherM": 6
  }
};
export const PALETTES = {
  "light": {
    "panel": "#8d98a3",
    "joint": "#b4bcc2",
    "granite": "#a39e96",
    "truss": "#456a96",
    "glass": "#7fa1a8",
    "window": "#46545f",
    "steel": "#9babba",
    "steelHi": "#b7c5d1",
    "steelLo": "#56635f",
    "mirror": "#7299c4",
    "roof": "#7d8288",
    "concrete": "#b3aea3",
    "water": "#56717a",
    "white": "#dcdcd6"
  },
  "dark": {
    "panel": "#4d555d",
    "joint": "#646a70",
    "granite": "#59564f",
    "truss": "#35547d",
    "glass": "#8f9a80",
    "window": "#2b343d",
    "steel": "#566270",
    "steelHi": "#7b8896",
    "steelLo": "#2f3836",
    "mirror": "#465f80",
    "roof": "#44484e",
    "concrete": "#625f58",
    "water": "#2b3a41",
    "white": "#77776f"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The science museum of the Parc de la Villette, opened in 1986 by Adrien Fainsilber in the shell of an unfinished cattle hall: a 40 m grey-blue block between granite-clad piers, carried by blue steel trusses, with three glass greenhouses over the moat towards the park and the Géode, a 36 m mirror sphere of steel triangles (1985). The curtain wall is a regular grid and window pattern, the roof plant is reduced to a few boxes, the greenhouses are opaque pale glass with their steel frame, the end ramps and the Argonaute submarine are left out, and no lettering or banners are drawn. Cityscape: verified. Full 3D world: verified."
};
