// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Cathédrale de la Résurrection, Évry-Courcouronnes. Dimensions and their evidence: docs/3d-top-cities-cathedrale-de-la-resurrection-evry.md
export const SPEC = {
  "id": "cathedrale-de-la-resurrection-evry",
  "name": "Cathédrale de la Résurrection",
  "kind": "building",
  "ready": true,
  "origin": [
    2.4285,
    48.6239
  ],
  "height": 40,
  "padM": 24,
  "frontageBearing": 321,
  "terrainPad": {
    "rings": [
      [
        [
          2.4280371,
          48.6236346
        ],
        [
          2.4280507,
          48.6237083
        ],
        [
          2.4281541,
          48.6238746
        ],
        [
          2.4282865,
          48.6239505
        ],
        [
          2.4283346,
          48.6239755
        ],
        [
          2.4285845,
          48.6240443
        ],
        [
          2.428717,
          48.6240524
        ],
        [
          2.4290886,
          48.6239701
        ],
        [
          2.4293328,
          48.6237054
        ],
        [
          2.4292192,
          48.6234055
        ],
        [
          2.4288348,
          48.6232531
        ],
        [
          2.4284451,
          48.6232851
        ],
        [
          2.4281952,
          48.6233539
        ],
        [
          2.4281492,
          48.6234266
        ],
        [
          2.4280458,
          48.6235929
        ]
      ]
    ],
    "refs": [
      [
        2.428274,
        48.6237359
      ],
      [
        2.4283329,
        48.6237676
      ],
      [
        2.4283919,
        48.6237994
      ],
      [
        2.4284509,
        48.6238312
      ],
      [
        2.4285099,
        48.623863
      ],
      [
        2.4285688,
        48.6238948
      ],
      [
        2.4286278,
        48.6239266
      ]
    ],
    "datum": "median",
    "featherM": 40
  }
};
export const PALETTES = {
  "light": {
    "brick": "#a04f39",
    "joint": "#823c29",
    "concrete": "#7d766d",
    "zinc": "#6f767b",
    "steel": "#34373a",
    "glass": "#4f626c",
    "void": "#2e2a28",
    "leaf": "#4f6b3f",
    "bark": "#5e4a3a",
    "bronze": "#8b6a3c",
    "trimwhite": "#d6d6d0"
  },
  "dark": {
    "brick": "#5a2b1f",
    "joint": "#492117",
    "concrete": "#46413c",
    "zinc": "#3e4144",
    "steel": "#1d1e20",
    "glass": "#b98f56",
    "void": "#6f5232",
    "leaf": "#2c3b26",
    "bark": "#352920",
    "bronze": "#4e3a21",
    "trimwhite": "#787672"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "Mario Botta’s cathedral at Évry: a cylinder of red brick cut by a sloping plane and crowned by twenty-four lime trees, with a black steel bell frame and cross on its high side above a great half-round doorway. The interior, the brick offices and flats that wrap the square, and the street furniture are left out. Cityscape: verified. Full 3D world: verified."
};
