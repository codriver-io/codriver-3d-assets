// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Roazhon Park, Rennes. Dimensions and their evidence: docs/3d-top-cities-roazhon-park.md
export const SPEC = {
  "id": "roazhon-park",
  "name": "Roazhon Park",
  "kind": "building",
  "ready": true,
  "origin": [
    -1.71263,
    48.10756
  ],
  "height": 36.4,
  "padM": 130,
  "frontageBearing": 339,
  "terrainPad": {
    "rings": [
      [
        [
          -1.7147783,
          48.1077736
        ],
        [
          -1.7146758,
          48.1079399
        ],
        [
          -1.7144285,
          48.1080087
        ],
        [
          -1.7120673,
          48.108618
        ],
        [
          -1.71182,
          48.1085492
        ],
        [
          -1.7115266,
          48.1082374
        ],
        [
          -1.7114241,
          48.1080711
        ],
        [
          -1.7110915,
          48.1074886
        ],
        [
          -1.7111824,
          48.1073198
        ],
        [
          -1.7112849,
          48.1071535
        ],
        [
          -1.7113623,
          48.1070366
        ],
        [
          -1.7115189,
          48.1069575
        ],
        [
          -1.7117662,
          48.1068887
        ],
        [
          -1.7133236,
          48.1064868
        ],
        [
          -1.7135187,
          48.1064752
        ],
        [
          -1.7140082,
          48.1066007
        ],
        [
          -1.7142555,
          48.1066695
        ],
        [
          -1.714358,
          48.1068358
        ],
        [
          -1.7147004,
          48.1074353
        ]
      ]
    ],
    "refs": [
      [
        -1.7142984,
        48.1078847
      ],
      [
        -1.7139611,
        48.1079717
      ],
      [
        -1.7136238,
        48.1080588
      ],
      [
        -1.7132865,
        48.1081458
      ],
      [
        -1.7129492,
        48.1082328
      ],
      [
        -1.7126118,
        48.1083199
      ],
      [
        -1.7122745,
        48.1084069
      ]
    ],
    "datum": "median",
    "featherM": 40
  }
};
export const PALETTES = {
  "light": {
    "seat": "#b5322f",
    "concrete": "#aca79b",
    "fin": "#b5b0a4",
    "panel": "#7d7f7e",
    "dark": "#33363a",
    "glass": "#8f9ba3",
    "metal": "#c4c8c8",
    "membrane": "#6a6f74",
    "steel": "#575652",
    "girder": "#6b665c",
    "truss": "#7b8083",
    "stair": "#8c8f90",
    "grass": "#5f8a45",
    "ground": "#94806a",
    "line": "#eceee9"
  },
  "dark": {
    "seat": "#651c1a",
    "concrete": "#605c55",
    "fin": "#65615a",
    "panel": "#464645",
    "dark": "#1d1e20",
    "glass": "#b98f56",
    "metal": "#6e6e6e",
    "membrane": "#3b3d40",
    "steel": "#312f2d",
    "girder": "#3c3833",
    "truss": "#454648",
    "stair": "#4e4f4f",
    "grass": "#354c26",
    "ground": "#53463a",
    "line": "#848380"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The home ground of Rennes beside the Vilaine: three tall stands under sloping metal roofs, a lower river stand with rounded corners, red seating, a dark clad storey behind concrete fins and a lattice girder along the main stand. Club badges, sponsor names, gate signs, floodlights and screens are left out. Cityscape: verified. Full 3D world: verified."
};
