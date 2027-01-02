// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Hôtel Le Concorde. Dimensions and their evidence: docs/3d-top-cities-hotel-le-concorde-quebec.md
export const SPEC = {
  "id": "hotel-le-concorde-quebec",
  "name": "Hôtel Le Concorde",
  "kind": "building",
  "ready": true,
  "origin": [-71.2171, 46.8051],
  "height": 92.2,
  "padM": 55,
  "frontageBearing": 320,
  "terrainPad": {
    "rings": [[[-71.2180622,46.8055012],[-71.2179623,46.8056664],[-71.2176156,46.8058655],[-71.2173743,46.8059339],[-71.217133,46.8058655],[-71.2165273,46.8053646],[-71.2164274,46.8051994],[-71.2165273,46.8050342],[-71.2168751,46.8048342],[-71.2171164,46.8047658],[-71.2173577,46.8048342],[-71.2179623,46.805336]]],
    "refs": [[-71.2177637,46.8055705],[-71.2177142,46.8055989],[-71.2176647,46.8056274],[-71.2176151,46.8056558],[-71.2175656,46.8056843],[-71.2175161,46.8057127],[-71.2174666,46.8057411]],
    "datum": "median",
    "featherM": 40
  }
};
export const PALETTES = {
  "light": {
    "stone": "#a8a296",
    "slab": "#8f877a",
    "rib": "#4a413c",
    "rust": "#66524a",
    "window": "#b4bfc4",
    "glass": "#5f7686",
    "flat": "#86837e",
    "pale": "#c9c9c5"
  },
  "dark": {
    "stone": "#5b5d60",
    "slab": "#4e5053",
    "rib": "#2a2a2e",
    "rust": "#432f2e",
    "window": "#c4a063",
    "glass": "#c4a063",
    "flat": "#4a4e56",
    "pale": "#6d7580"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on NRCan HRDEM LiDAR (Open Government Licence – Canada)",
  "note": "Hotel tower of 1974 on Grande Allée: a beige concrete slab with rows of paired windows whose street end slopes down like a slide, dark ribbed cores at the other end, and a round revolving restaurant with a ring of glass near the top. The rib spacing, the struts of the lower floors and the podium openings are simplified. The hotel lettering is left out. The projecting bay on the north side is placed from one photograph. Cityscape: passed in the local app, reviewed independently. Full 3D world: passed in the local app, reviewed independently."
};
