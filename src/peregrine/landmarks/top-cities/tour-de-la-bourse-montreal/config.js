// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Tour de la Bourse. Dimensions and their evidence: docs/3d-top-cities-tour-de-la-bourse-montreal.md
export const SPEC = {
  "id": "tour-de-la-bourse-montreal",
  "name": "Tour de la Bourse",
  "kind": "building",
  "ready": true,
  "origin": [-73.56175, 45.50061],
  "height": 190.6,
  "padM": 85,
  "frontageBearing": 32,
  "terrainPad": {
    "rings": [[[-73.5629593,45.5002327],[-73.5628617,45.5003979],[-73.5625364,45.5007594],[-73.5621202,45.5011345],[-73.5618846,45.5012029],[-73.561649,45.5011345],[-73.5611343,45.5009068],[-73.5610367,45.5007416],[-73.5612774,45.5003097],[-73.561375,45.5001445],[-73.5617136,45.4997682],[-73.5619492,45.4996998],[-73.5621848,45.4997682],[-73.5628617,45.5000675]]],
    "refs": [[-73.5617934,45.5010141],[-73.5617197,45.5009818],[-73.5616459,45.5009495],[-73.5615722,45.5009172],[-73.5614984,45.5008849],[-73.5614247,45.5008526],[-73.561351,45.5008203]],
    "datum": "median",
    "featherM": 40
  }
};
export const PALETTES = {
  "light": {
    "column": "#cbc9c0",
    "mullion": "#34373a",
    "band": "#3d4144",
    "glass": "#454a50",
    "dark": "#25282a",
    "panel": "#625e58",
    "roof": "#8d857b",
    "metal": "#7c7f80"
  },
  "dark": {
    "column": "#6e757d",
    "mullion": "#1f242d",
    "band": "#282e38",
    "glass": "#c4a063",
    "dark": "#171c23",
    "panel": "#55575c",
    "roof": "#4d4f54",
    "metal": "#444c57"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on NRCan HRDEM LiDAR (Open Government Licence – Canada)",
  "note": "Office tower of 1964 on Square Victoria, by Luigi Moretti and the engineer Pier Luigi Nervi: four pale concrete corner columns that taper upwards, and between them slightly bowed curtain walls of dark bronze, cut into three blocks by recessed plant floors. The recesses are drawn as plain dark bands with a few diagonal members. The trading-hall block beside the tower is simplified, and its lower floor carries no shop fronts or signs. The hotel behind it is not part of the model. Cityscape: passed in the local app, reviewed independently. Full 3D world: passed in the local app, reviewed independently."
};
