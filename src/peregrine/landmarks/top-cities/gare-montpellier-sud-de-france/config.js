// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Gare de Montpellier-Sud-de-France, Montpellier. Dimensions and their evidence: docs/3d-top-cities-gare-montpellier-sud-de-france.md
export const SPEC = {
  "id": "gare-montpellier-sud-de-france",
  "name": "Gare de Montpellier-Sud-de-France",
  "kind": "building",
  "ready": true,
  "origin": [
    3.923992,
    43.595255
  ],
  "height": 20.2,
  "padM": 60,
  "nearM": 800,
  "frontageBearing": 150,
  "centre": [
    22,
    5
  ],
  "axisDeg": 59.5,
  "terrainPad": {
    "rings": [
      [
        [
          3.924276,
          43.5958247
        ],
        [
          3.9250315,
          43.5948959
        ],
        [
          3.9242726,
          43.5945722
        ],
        [
          3.9241341,
          43.5947425
        ],
        [
          3.9238819,
          43.5946349
        ],
        [
          3.923265,
          43.5953934
        ]
      ]
    ],
    "refs": [
      [
        3.9248815,
        43.5948059
      ],
      [
        3.9246804,
        43.5946992
      ],
      [
        3.9244666,
        43.594608
      ],
      [
        3.9241937,
        43.5945542
      ]
    ],
    "datum": "median",
    "featherM": 14
  }
};
export const PALETTES = {
  "light": {
    "shell": "#d2cfc7",
    "soffit": "#bab6ad",
    "slot": "#93a7ae",
    "glass": "#566a73",
    "steel": "#6c7479",
    "clad": "#d6d8d6",
    "deck": "#bdb8ae",
    "void": "#3f474c"
  },
  "dark": {
    "shell": "#7f8282",
    "soffit": "#57595c",
    "slot": "#d8b26c",
    "glass": "#c79a58",
    "steel": "#333940",
    "clad": "#656a71",
    "deck": "#595a5c",
    "void": "#1e2328"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The high-speed station in the south of Montpellier: a white roof of five shallow vaults made of narrow arched concrete palms, spread like a sunshade over a glazed hall that bridges the tracks, with a deep canopy on twin steel columns above the bus forecourt and a raised entrance square beside it. The hundreds of glazed pinholes in the roof are reduced to slots of light between the palms. Tracks, platforms, escalators, lettering and operator signs are left out. The raised square stops before the motorway, where the real one continues as a footbridge. The motorway end was only seen in a construction photograph of 2017, so its window layout is approximate. The forecourt lies about 1–2.5 m higher than the ground at the motorway end; the model stands on the forecourt level. Cityscape: position, direction, ground contact and hidden map buildings checked in the app on 2026-12-31. Full 3D world: ground contact on the terrain checked in the app on 2026-12-31."
};
