// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Les Horizons, Rennes. Dimensions and their evidence: docs/3d-top-cities-les-horizons-rennes.md
export const SPEC = {
  "id": "les-horizons-rennes",
  "name": "Les Horizons",
  "kind": "building",
  "ready": true,
  "origin": [
    -1.68985,
    48.11215
  ],
  "height": 95.6,
  "padM": 45,
  "frontageBearing": 270,
  "terrainPad": {
    "rings": [
      [
        [
          -1.690329,
          48.112537
        ],
        [
          -1.6900072,
          48.1126617
        ],
        [
          -1.689644,
          48.1125956
        ],
        [
          -1.6894298,
          48.1123616
        ],
        [
          -1.6892516,
          48.1120588
        ],
        [
          -1.6893428,
          48.1117791
        ],
        [
          -1.6896781,
          48.1116463
        ],
        [
          -1.6900423,
          48.1117225
        ],
        [
          -1.6902502,
          48.1119592
        ],
        [
          -1.6904265,
          48.112258
        ]
      ]
    ],
    "refs": [
      [
        -1.6902022,
        48.1121192
      ],
      [
        -1.6902022,
        48.1121681
      ],
      [
        -1.6902022,
        48.112217
      ],
      [
        -1.6902022,
        48.1122659
      ],
      [
        -1.6902022,
        48.1123148
      ],
      [
        -1.6902022,
        48.1123637
      ],
      [
        -1.6902022,
        48.1124126
      ]
    ],
    "datum": "median",
    "featherM": 40
  }
};
export const PALETTES = {
  "light": {
    "panel": "#e3dfd5",
    "glass": "#586470",
    "roof": "#b9a58a",
    "drum": "#66758b",
    "frame": "#a7afb8"
  },
  "dark": {
    "panel": "#7f7b75",
    "glass": "#b98f56",
    "roof": "#685b4c",
    "drum": "#39404c",
    "frame": "#5e6065"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The twin residential towers of 1970, joined into one figure of eight: thirty-odd floors of scalloped white precast panels with rounded window openings, and a slate-blue drum on each lobe. The circular car park, the lower slab blocks and the shops at the foot are not part of the model. No aerials. Cityscape: verified. Full 3D world: verified."
};
