// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Roy Thomson Hall. Dimensions and their evidence: docs/3d-top-cities-roy-thomson-hall.md
export const SPEC = {
  "id": "roy-thomson-hall",
  "name": "Roy Thomson Hall",
  "kind": "building",
  "ready": true,
  "origin": [-79.3864, 43.6466],
  "height": 26.8,
  "padM": 75,
  "frontageBearing": 73,
  "terrainPad": {
    "rings": [[[-79.3872702,43.6468457],[-79.3871756,43.6470109],[-79.3869474,43.6470793],[-79.3868785,43.6470948],[-79.386082,43.6472732],[-79.3858331,43.6472094],[-79.3857385,43.6470442],[-79.3855935,43.6467055],[-79.3854678,43.6464116],[-79.3855624,43.6462464],[-79.3857906,43.646178],[-79.3862486,43.6460754],[-79.3866767,43.6459795],[-79.3869049,43.6460479],[-79.3869995,43.6462131]]],
    "refs": [[-79.3859441,43.6470207],[-79.3859059,43.6469302],[-79.3858676,43.6468397],[-79.3858294,43.6467493],[-79.3857912,43.6466588],[-79.385753,43.6465683],[-79.3857147,43.6464778]],
    "datum": "median",
    "featherM": 40
  }
};
export const PALETTES = {
  "light": {
    "pane": "#8799a8",
    "paneB": "#a0b1bd",
    "mesh": "#c9d2d8",
    "concrete": "#c7c2b8",
    "cap": "#d6d2c9",
    "roof": "#a8a59d",
    "glass": "#4d5a63",
    "dark": "#33393d"
  },
  "dark": {
    "pane": "#34424f",
    "paneB": "#3b4b5a",
    "mesh": "#5d6872",
    "concrete": "#6b7178",
    "cap": "#737a83",
    "roof": "#5b6168",
    "glass": "#c4a063",
    "dark": "#1f252f"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on NRCan HRDEM LiDAR (Open Government Licence – Canada)",
  "note": "Concert hall by Arthur Erickson, opened in 1982: a round drum under a flaring net of mirror-glass triangles, on a square concrete deck beside David Pecaut Square. The net has 11 rows of 60 panels, fewer than the real one, and the reflections are two flat tones. The sunken garden on the north side is at pavement level because the ground is not cut. Signs and the screen on the corner are left out. Cityscape: passed in the local app, reviewed independently. Full 3D world: passed in the local app, reviewed independently."
};
