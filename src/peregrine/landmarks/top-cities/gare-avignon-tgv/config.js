// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Gare d’Avignon TGV, Avignon. Dimensions and their evidence: docs/3d-top-cities-gare-avignon-tgv.md
export const SPEC = {
  "id": "gare-avignon-tgv",
  "name": "Gare d’Avignon TGV",
  "kind": "building",
  "ready": true,
  "origin": [
    4.786064,
    43.921742
  ],
  "height": 15.2,
  "padM": 175,
  "nearM": 700,
  "frontageBearing": 204.5,
  "centre": [
    -5,
    9
  ],
  "axisDeg": 24.5,
  "terrainPad": {
    "rings": [
      [
        [
          4.7852483,
          43.9217702
        ],
        [
          4.7866153,
          43.9213314
        ],
        [
          4.7865946,
          43.9212987
        ],
        [
          4.7852276,
          43.9217375
        ]
      ]
    ],
    "datum": "median",
    "featherM": 6
  }
};
export const PALETTES = {
  "light": {
    "shell": "#cfcaba",
    "shell2": "#c6c1b0",
    "rib": "#b3ae9f",
    "glass": "#4a5a62",
    "blue": "#6f8ea2",
    "blade": "#b9c6cc",
    "trim": "#c9cdcb",
    "base": "#a9a496",
    "deck": "#94836a",
    "white": "#dcdcd6",
    "post": "#7d8483"
  },
  "dark": {
    "shell": "#616363",
    "shell2": "#5d5f5d",
    "rib": "#545554",
    "glass": "#c9a868",
    "blue": "#6d7f86",
    "blade": "#57616c",
    "trim": "#5e646c",
    "base": "#4f5050",
    "deck": "#464038",
    "white": "#676c71",
    "post": "#3b4145"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The long glass and concrete hall of the high-speed station, a pointed vault like an upturned hull: pale concrete panels and deep recesses towards the south, glass under fixed blades towards the tracks, with the low northern building across the line. Tracks, masts, car parks and lettering are left out. On the flat map the platform stands on a plain wall 4.8 m high, because the embankment of the line is not part of the map. Cityscape: position, direction, ground contact and hidden map buildings checked in the app on 2026-12-31. Full 3D world: ground contact on the terrain checked in the app on 2026-12-31."
};
