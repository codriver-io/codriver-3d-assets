// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Voltigeurs de Québec Armoury. Dimensions and their evidence: docs/3d-top-cities-manege-militaire-quebec.md
export const SPEC = {
  "id": "manege-militaire-quebec",
  "name": "Voltigeurs de Québec Armoury",
  "kind": "building",
  "ready": true,
  "origin": [-71.214, 46.8063],
  "height": 29.6,
  "padM": 75,
  "frontageBearing": 320,
  "terrainPad": {
    "rings": [[[-71.2150756,46.8061049],[-71.2149757,46.8062701],[-71.2136612,46.8070352],[-71.2134199,46.8071036],[-71.2131786,46.8070352],[-71.2128251,46.8067111],[-71.2127252,46.8065459],[-71.2128251,46.8063807],[-71.2129948,46.8062806],[-71.2131861,46.8061678],[-71.2140667,46.805757],[-71.214308,46.8056886],[-71.2145542,46.8057303],[-71.2147955,46.8057987],[-71.2149757,46.8059397]]],
    "refs": [[-71.2147148,46.8062201],[-71.2145259,46.8063286],[-71.2143371,46.806437],[-71.2141483,46.8065455],[-71.2139595,46.8066539],[-71.2137706,46.8067624],[-71.2135818,46.8068708]],
    "datum": "median",
    "featherM": 40
  }
};
export const PALETTES = {
  "light": {
    "stone": "#8f8d87",
    "trim": "#cbc7bc",
    "glass": "#4a5250",
    "roof": "#3a4350",
    "copper": "#4d424a",
    "flat": "#a8a7a2",
    "door": "#4a4a3e",
    "iron": "#4e4340"
  },
  "dark": {
    "stone": "#4e545b",
    "trim": "#6e737b",
    "glass": "#c4a063",
    "roof": "#222b3a",
    "copper": "#332b2d",
    "flat": "#5b626b",
    "door": "#2a2f2f",
    "iron": "#2d2b30"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on NRCan HRDEM LiDAR (Open Government Licence – Canada)",
  "note": "Drill hall of 1887 beside the Plains of Abraham, burnt in 2008 and rebuilt in 2018: a long front of dark and pale stone with white dormers, a steep dark roof with an iron cresting, and a gate between two round turrets with tall cone roofs. The mixed dark and pale stonework is one plain tone. The two outer wings are simplified from the laser survey and two building-site photographs. The new flat-roofed block at the west end is not on the map and is left out. Cityscape: passed in the local app, reviewed independently. Full 3D world: passed in the local app, reviewed independently."
};
